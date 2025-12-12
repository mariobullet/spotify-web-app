
const BASE_URL = "https://api.spotify.com/v1";

export async function fetchProfile(token) {
    const result = await fetch(`${BASE_URL}/me`, {
        method: "GET", headers: { Authorization: `Bearer ${token}` }
    });
    return await result.json();
}

export async function fetchTopArtists(token) {
    const result = await fetch(`${BASE_URL}/me/top/artists?limit=10&time_range=long_term`, {
        method: "GET", headers: { Authorization: `Bearer ${token}` }
    });
    return await result.json();
}

export async function fetchTopTracks(token) {
    const result = await fetch(`${BASE_URL}/me/top/tracks?limit=10&time_range=long_term`, {
        method: "GET", headers: { Authorization: `Bearer ${token}` }
    });
    return await result.json();
}

export async function fetchMyPlaylists(token) {
    const result = await fetch(`${BASE_URL}/me/playlists?limit=10`, {
        method: "GET", headers: { Authorization: `Bearer ${token}` }
    });
    return await result.json();
}

export async function searchSpotify(token, query) {
    const result = await fetch(`${BASE_URL}/search?q=${encodeURIComponent(query)}&type=track,artist&limit=6`, {
        method: "GET", headers: { Authorization: `Bearer ${token}` }
    });
    return await result.json();
}