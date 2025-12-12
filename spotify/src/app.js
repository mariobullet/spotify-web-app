// src/app.js
import { redirectToAuthCodeFlow, getAccessToken } from './auth.js';
import { fetchProfile, fetchTopArtists, fetchTopTracks, fetchMyPlaylists, searchSpotify } from './api.js';
import { renderProfile, renderTopArtists, renderTopTracks, renderPlaylists, renderSearchResults } from './ui.js';

const params = new URLSearchParams(window.location.search);
const code = params.get("code");

if (!code) {
    document.getElementById('login-section').classList.remove('hidden');
    document.getElementById('dashboard-section').classList.add('hidden');
    
    const loginBtn = document.getElementById('login-btn');
    if(loginBtn) loginBtn.addEventListener('click', redirectToAuthCodeFlow);
} else {
    handleTokenExchange(code);
}

async function handleTokenExchange(code) {
    try {
        const token = await getAccessToken(code);
        
        // UI Updates
        document.getElementById('login-section').classList.add('hidden');
        document.getElementById('dashboard-section').classList.remove('hidden');
        window.history.pushState({}, null, "/");

        console.log("Loading all data...");
        
        const profile = await fetchProfile(token);
        renderProfile(profile);

        const artists = await fetchTopArtists(token);
        renderTopArtists(artists);

        const tracks = await fetchTopTracks(token);
        renderTopTracks(tracks);

        const playlists = await fetchMyPlaylists(token);
        renderPlaylists(playlists);

        setupSearch(token);

    } catch (error) {
        console.error("Critical Error:", error);
    }
}

function setupSearch(token) {
    const searchInput = document.getElementById('search-input');
    let timeout = null;

    searchInput.addEventListener('input', (e) => {
        clearTimeout(timeout);
        timeout = setTimeout(async () => {
            const query = e.target.value;
            if (query.length > 2) {
                const results = await searchSpotify(token, query);
                renderSearchResults(results);
            }
        }, 500);
    });
}