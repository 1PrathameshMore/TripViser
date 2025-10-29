import { mockUsers } from './db.js';
import { getDiscoverFeedData } from './api.js';

// --- APPLICATION LOGIC ---

// Get DOM elements
const loginPage = document.getElementById('login-page');
const feedPage = document.getElementById('feed-page');
const loginForm = document.getElementById('login-form');
const loginError = document.getElementById('login-error');
const feedContentContainer = document.getElementById('feed-content');
const feedWelcomeName = document.getElementById('feed-welcome-name');
const logoutButton = document.getElementById('logout-button');

// Check for existing login on page load
document.addEventListener('DOMContentLoaded', () => {
  const currentUserId = localStorage.getItem('currentUserId');
  if (currentUserId) {
    showFeed(currentUserId);
  } else {
    showLogin();
  }
});

// Handle login form submission
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const username = document.getElementById('username').value.trim().toLowerCase();
  const password = document.getElementById('password').value.trim().toLowerCase();

  if (username !== password) {
    loginError.textContent = 'Username and password must match.';
    loginError.classList.remove('hidden');
    return;
  }

  const user = mockUsers.find(u => u.name.toLowerCase() === username);

  if (user) {
    localStorage.setItem('currentUserId', user.id);
    showFeed(user.id);
  } else {
    loginError.textContent = 'Invalid credentials. Please try again.';
    loginError.classList.remove('hidden');
  }
});

// Add logout event listener
logoutButton.addEventListener('click', () => {
  localStorage.removeItem('currentUserId');
  showLogin();
});

// Show the login page
function showLogin() {
  loginPage.classList.remove('hidden');
  feedPage.classList.add('hidden');
  loginError.classList.add('hidden');
  document.getElementById('username').value = '';
  document.getElementById('password').value = '';
}

// Show the feed page
function showFeed(userId) {
  const feedData = getDiscoverFeedData(userId);
  console.log('Feed Data:', feedData); // For debugging
  
  // Set welcome message
  feedWelcomeName.textContent = `Welcome, ${feedData.user ? feedData.user.name.split(' ')[0] : 'Explorer'}`;
  
  // Render the dynamic feed
  renderDiscoverFeed(feedData.reels);

  // Show the feed page and hide the login page
  loginPage.classList.add('hidden');
  feedPage.classList.remove('hidden');
}

/**
 * Renders all the carousels ("reels") for the discover feed.
 * @param {Array} reels - An array of reel objects from api.js
 */
function renderDiscoverFeed(reels) {
  // Clear existing content
  feedContentContainer.innerHTML = '';
  
  // Loop through each reel (e.g., "For You", "Trending")
  reels.forEach(reel => {
    const reelSection = document.createElement('section');
    reelSection.className = 'mb-8';
    
    // Add reel title
    const title = document.createElement('h2');
    title.className = 'text-2xl font-bold mb-4 ml-4';
    title.textContent = reel.title;
    reelSection.appendChild(title);
    
    // Create the horizontal scrolling container
    const scrollContainer = document.createElement('div');
    scrollContainer.className = 'horizontal-scroll-container scroll-snap-x';
    
    // Generate and add each trip card to the container
    reel.trips.forEach(trip => {
      // Use DOM manipulation for better performance and security
      const cardElement = document.createElement('div');
      cardElement.innerHTML = createTripCardHTML(trip);
      // We append the first child because createTripCardHTML returns a string for the outer element
      scrollContainer.appendChild(cardElement.firstElementChild);
    });
    
    reelSection.appendChild(scrollContainer);
    feedContentContainer.appendChild(reelSection);
  });
}

/**
 * Creates the HTML string for a single trip card.
 * @param {object} trip - The trip object from db.js
 * @returns {string} HTML string for the card
 */
function createTripCardHTML(trip) {
  const media = trip.media[0];
  let mediaElement;

  // Create video or image element
  if (media.type === 'video') {
    mediaElement = `
      <video class="card-media" autoplay muted loop playsinline>
        <source src="${media.url}" type="video/mp4">
      </video>
    `;
  } else {
    mediaElement = `
      <img class="card-media" src="${media.url || media.thumbnailUrl}" alt="${trip.title}">
    `;
  }
  
  // Create "Authentic" badge
  const authenticBadge = trip.isAuthentic
    ? `<div class="absolute top-2 right-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
         ✓ Authentic
       </div>`
    : `<div class="absolute top-2 right-2 bg-yellow-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
         Stock Media
       </div>`;

  return `
    <div class="horizontal-scroll-card scroll-snap-start w-72 flex-shrink-0 mx-2 bg-white shadow-lg rounded-2xl overflow-hidden">
      <!-- Media Container (Video/Image) -->
      <div class="card-media-container">
        ${mediaElement}
        ${authenticBadge}
      </div>
      
      <!-- Content Container -->
      <div class="p-4">
        <!-- Agency Info -->
        <div class="flex items-center mb-2">
          <img src="${trip.agencyLogoUrl}" alt="${trip.agencyName}" class="w-6 h-6 rounded-full mr-2">
          <span class="text-xs font-medium text-gray-600">${trip.agencyName}</span>
        </div>
        
        <!-- Trip Details -->
        <h3 class="text-lg font-bold text-gray-900 truncate">${trip.title}</h3>
        <p class="text-sm text-gray-500 mb-3">${trip.location}</p>
        
        <!-- Footer (Rating & Price) -->
        <div class="flex justify-between items-center">
          <div class="text-sm">
            <span class="font-bold text-gray-800">★ ${trip.rating}</span>
            <span class="text-gray-500">(${trip.numberOfRatings})</span>
          </div>
          <div class="text-lg font-bold text-blue-600">
            $${trip.price}
          </div>
        </div>
      </div>
    </div>
  `;
}

