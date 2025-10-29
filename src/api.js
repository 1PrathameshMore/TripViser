import { trips, mockUsers, mockBookingHistory } from './db.js';

/**
 * Gets the top 5 trending trips based on a simple score (rating * num of ratings).
 * This is for all users.
 */
function getTrendingTrips() {
  // Create a copy to avoid mutating the original array
  const sortedTrips = trips.slice();
  
  // Sort by a weighted score
  sortedTrips.sort((a, b) => {
    const scoreA = a.rating * a.numberOfRatings;
    const scoreB = b.rating * b.numberOfRatings;
    return scoreB - scoreA;
  });
  
  return sortedTrips.slice(0, 5); // Return top 5
}

/**
 * Gets a generic list of popular trips for new users.
 * For this demo, we just shuffle all trips.
 */
function getPopularTrips() {
  return trips.slice().sort(() => 0.5 - Math.random());
}

/**
 * Our main "AI" recommendation function.
 * Simulates a server call to get the discover feed data for a specific user.
 * @param {string} userId The ID of the user to get recommendations for.
 * @returns {object} An object containing reels for the Discover feed.
 */
export function getDiscoverFeedData(userId) {
  const user = mockUsers.find(u => u.id === userId);
  
  // --- 1. Get data for ALL users ---
  const trending = getTrendingTrips();

  // --- 2. Handle "New Explorer" (No history or not logged in) ---
  if (!user || !user.pastBookingIds || user.pastBookingIds.length === 0) {
    return {
      user: user || null,
      reels: [
        {
          id: 'popular',
          title: 'Popular Destinations',
          trips: getPopularTrips(),
        },
        {
          id: 'trending',
          title: 'Trending Now',
          trips: trending,
        },
      ]
    };
  }

  // --- 3. Handle "Known Traveler" ---
  const userBookedTripIds = new Set();
  const userPastTrips = [];
  const userInterestKeywords = new Set();
  
  // Build interest profile from PAST BOOKINGS
  user.pastBookingIds.forEach(bookingId => {
    const booking = mockBookingHistory.find(b => b.bookingId === bookingId);
    if (booking) {
      const trip = trips.find(t => t.id === booking.tripId);
      if (trip) {
        userBookedTripIds.add(trip.id);
        userPastTrips.push(trip);
        // Add all keywords from this past trip to our user's interest profile
        trip.keywords.forEach(k => userInterestKeywords.add(k));
      }
    }
  });
  
  // Build interest profile from SAVED TRIPS
  user.savedTripIds.forEach(tripId => {
    const trip = trips.find(t => t.id === tripId);
    if (trip) {
      // Add keywords from saved trips as well
      trip.keywords.forEach(k => userInterestKeywords.add(k));
    }
  });

  // --- 4. Score all other trips ---
  const recommendations = [];
  for (const trip of trips) {
    // Don't recommend trips they've already booked
    if (userBookedTripIds.has(trip.id)) {
      continue;
    }
    
    let score = 0;
    // Check how many keywords match the user's interest profile
    for (const keyword of trip.keywords) {
      if (userInterestKeywords.has(keyword)) {
        score++;
      }
    }

    // Only recommend if there's at least one match
    if (score > 0) {
      recommendations.push({ ...trip, relevanceScore: score });
    }
  }

  // Sort recommendations by relevance score (highest first)
  recommendations.sort((a, b) => b.relevanceScore - a.relevanceScore);

  // --- 5. Return the complete feed data ---
  return {
    user: user,
    reels: [
      {
        id: 'forYou',
        title: `Recommended For You, ${user.name.split(' ')[0]}`,
        trips: recommendations,
      },
      {
        id: 'trending',
        title: 'Trending Now',
        trips: trending,
      },
      {
        id: 'pastTrips',
        title: 'Relive Your Adventures',
        trips: userPastTrips,
      },
    ]
  };
}

// const a = getDiscoverFeedData("user_101"); // For testing in isolation
// console.log(JSON.stringify(a, null, 2));