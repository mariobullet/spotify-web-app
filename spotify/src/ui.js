import { formatDuration, getGreeting } from './utils.js';

export function renderProfile(profile) {
    const container = document.getElementById("profile-container");
    const imageUrl = profile.images && profile.images.length > 0 ? profile.images[0].url : "https://via.placeholder.com/150";
    
    const greeting = getGreeting();

    container.innerHTML = `
        <img src="${imageUrl}" alt="${profile.display_name}" style="width:100px; height:100px; border-radius:50%;">
        <div>
            <h2 style="color: #1DB954;">${greeting}, ${profile.display_name}!</h2>
            <p style="color:#b3b3b3;">${profile.followers.total} Followers • ${profile.country}</p>
            <a href="${profile.external_urls.spotify}" target="_blank" class="btn-primary" style="padding: 10px 20px; font-size: 0.8rem; text-decoration:none; display:inline-block; margin-top:10px;">Vezi Profilul</a>
        </div>
    `;
}

export function renderTopArtists(data) {
    const list = document.getElementById("top-artists-list");
    list.innerHTML = ""; 

    if (!data.items || data.items.length === 0) {
        list.innerHTML = "<li>Nu ai date suficiente.</li>"; return;
    }

    data.items.forEach((artist, index) => {
        const item = document.createElement("li");
        item.className = "list-item";
        const img = artist.images[0] ? artist.images[0].url : "";
        
        item.innerHTML = `
            <a href="${artist.external_urls.spotify}" target="_blank" class="spotify-link">
                <span style="margin-right:10px; font-weight:bold; color: #1DB954;">#${index + 1}</span>
                <img src="${img}" width="40" height="40" style="border-radius:50%;">
                <span>${artist.name}</span>
            </a>
        `;
        list.appendChild(item);
    });
}

export function renderTopTracks(data) {
    const list = document.getElementById("top-tracks-list");
    list.innerHTML = ""; 

    if (!data.items || data.items.length === 0) {
        list.innerHTML = "<li>Nu ai date suficiente.</li>"; return;
    }

    data.items.forEach((track, index) => {
        const item = document.createElement("li");
        item.className = "list-item";
        const img = track.album.images[0] ? track.album.images[0].url : "";
        const duration = formatDuration(track.duration_ms);

        item.innerHTML = `
            <a href="${track.external_urls.spotify}" target="_blank" class="spotify-link">
                <span style="margin-right:10px; font-weight:bold; color: #1DB954;">#${index + 1}</span>
                <img src="${img}" width="40" height="40">
                <div style="flex: 1;">
                    <strong>${track.name}</strong><br>
                    <small style="color:#b3b3b3;">${track.artists[0].name}</small>
                </div>
                <span style="font-size: 0.8rem; color: #b3b3b3;">${duration}</span>
            </a>
        `;
        list.appendChild(item);
    });
}

export function renderPlaylists(data) {
    const list = document.getElementById("my-playlists-list");
    list.innerHTML = "";

    if (!data.items || data.items.length === 0) {
        list.innerHTML = "<li>Nu ai playlist-uri publice.</li>"; return;
    }

    data.items.forEach(playlist => {
        const item = document.createElement("li");
        item.className = "list-item";
        const img = playlist.images && playlist.images.length > 0 ? playlist.images[0].url : "https://via.placeholder.com/40";
        
        item.innerHTML = `
            <a href="${playlist.external_urls.spotify}" target="_blank" class="spotify-link">
                <img src="${img}" width="40" height="40">
                <div>
                    <strong>${playlist.name}</strong><br>
                    <small style="color:#b3b3b3;">${playlist.tracks.total} Tracks</small>
                </div>
            </a>
        `;
        list.appendChild(item);
    });
}

export function renderSearchResults(data) {
    const container = document.getElementById("search-results");
    container.innerHTML = ""; 

    if (!data.tracks || data.tracks.items.length === 0) return;

    data.tracks.items.forEach(track => {
        const card = document.createElement("div");
        card.className = "list-item";
        const img = track.album.images[0] ? track.album.images[0].url : "";
        const duration = formatDuration(track.duration_ms);

        card.innerHTML = `
            <a href="${track.external_urls.spotify}" target="_blank" class="spotify-link">
                <img src="${img}" width="40" height="40">
                <div style="flex: 1;">
                    <strong>${track.name}</strong><br>
                    <small>${track.artists[0].name}</small>
                </div>
                <span style="font-size: 0.8rem; color: #b3b3b3;">${duration}</span>
            </a>
        `;
        container.appendChild(card);
    });
}