# 🎵 Spotify Profile Visualizer

A modern, responsive Single Page Application (SPA) that interacts with the **Spotify Web API** to visualize user data. The application allows users to log in securely using the latest standards, view their top artists and tracks, browse their playlists, and search for new music.

## Features

- **Secure Authentication:** Implements **OAuth 2.0 with PKCE** (Proof Key for Code Exchange) for enhanced security, eliminating the need for client secrets on the frontend.
- **User Dashboard:** Displays profile information, follower count, and country with a time-sensitive greeting.
- **Top Stats:** Visualizes the user's "All Time" top artists and tracks.
- **Playlist Integration:** Fetches and displays the user's public playlists.
- **Search Functionality:** Real-time search for artists and tracks with debounce optimization.
- **Deep Linking:** Clicking on any artist, track, or playlist redirects directly to the official Spotify App or Web Player.
- **Premium UI:** Features a "Dark Mode" aesthetic with gradients, glass-morphism effects, hover animations, and responsive design.

## Tech Stack

- **Frontend:** HTML5, CSS3 (CSS Variables, Flexbox, Grid, Custom Scrollbars).
- **Logic:** JavaScript (ES6+ Modules, Async/Await).
- **API:** Spotify Web API.
- **Architecture:** SPA (Single Page Application) - Serverless frontend.

## Project Structure

The project follows a modular architecture to separate concerns and improve maintainability:

```text
├── index.html      # Main entry point (Login & Dashboard views)
├── style.css       # Global styles, dark theme variables, and responsive design
└── src/
    ├── app.js      # Main controller: handles initialization and global state
    ├── auth.js     # Security module: Handles OAuth 2.0, PKCE generation (SHA-256), and Token exchange
    ├── api.js      # API Service: Contains all fetch requests to Spotify endpoints
    ├── ui.js       # UI Service: Renders HTML components dynamically based on JSON data
    └── utils.js    # Helper functions (time formatting, greetings)
 Configuration & Setup
To run this project locally, follow these steps:

Clone the repository:

Bash

git clone [https://github.com/your-username/spotify-clone.git](https://github.com/your-username/spotify-clone.git)
Spotify Developer Dashboard:

Go to Spotify for Developers.

Create a new app.

In the app settings, add http://127.0.0.1:5500/index.html (or your local server URL) to the Redirect URIs.

Configure the App:

Open src/auth.js.

Replace the CLIENT_ID variable with your actual Client ID from the Spotify Dashboard.

Ensure the REDIRECT_URI matches exactly what you set in the dashboard.

JavaScript

// src/auth.js
const CLIENT_ID = "YOUR_SPOTIFY_CLIENT_ID_HERE";
const REDIRECT_URI = "[http://127.0.0.1:5500/index.html](http://127.0.0.1:5500/index.html)";
Run the App:

Since this project uses ES6 Modules, you must serve it via a local server (opening index.html directly won't work due to CORS policies).

VS Code: Right-click index.html and select "Open with Live Server".

Terminal: Use npx serve or python -m http.server.

 Security Explanation (PKCE Flow)
This application uses the Authorization Code Flow with PKCE (Proof Key for Code Exchange), which is the recommended standard for client-side applications to prevent authorization code interception attacks.

Code Verifier: A random high-entropy cryptographic string is generated locally in auth.js.

Code Challenge: The verifier is hashed using SHA-256 and sent to Spotify's authorization server during the login request.

Token Exchange: Upon user approval, Spotify returns a code. The app sends this code back along with the original verifier to prove its identity and obtain the Access Token.

This ensures that even if the authorization code is intercepted in the URL, it cannot be used by an attacker without the original verifier stored in the user's browser localStorage.

 Usage
Click "Login with Spotify".

Authorize the app in the popup window.

Browse your top stats and playlists.

Use the search bar to find new music.

Click on any card to listen on Spotify (Deep Linking enabled).

Created for educational purposes.
```
