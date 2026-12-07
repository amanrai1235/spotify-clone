# Spotify Clone (React + Tailwind CSS + Vite)

A responsive Spotify-inspired web music player built with **React 19**, **React Router 7**, **Tailwind CSS 3**, and **Vite 8**. Includes full HTML5 audio playback, dynamic album views, live search and category filtering, playlist creation, liked songs, and a responsive layout for mobile, tablet, and desktop screens.

---

## Features

- **Audio Playback Engine (`PlayerContext`)**:
  - Play, pause, previous, next, and click-to-play from home cards or album tracklists.
  - Real-time seek bar with click-to-seek and formatted timestamps (`m:ss`).
  - **Shuffle** mode (randomized next track) and **Loop / Repeat** mode.
  - Interactive **Volume slider** and **Mute / Unmute** toggle.
  - Automatic advance to the next track when a song finishes.
- **Dynamic Album & Playlist Views**:
  - Client-side routing (`/album/:id`) displaying album artwork, metadata, and tracklist.
  - Dynamic CSS linear-gradient backgrounds synced to each album's theme color (`bgColor`).
  - Active-track highlighting and individual song like (`♥`) toggles.
- **Search, Filtering & Library Management**:
  - Live search bar filtering albums and tracks by title or description.
  - Category filter pills (`All`, `Music`, `Podcasts`).
  - Create custom playlists in **Your Library** and view **Liked Songs**.
- **Fully Responsive UI**:
  - **Desktop (`lg+`)**: Classic 3-column layout with persistent left sidebar, main content view, and full 3-section bottom player bar.
  - **Mobile & Tablet (`< lg`)**: Compact player bar with track info + playback controls + seek bar, dedicated bottom `MobileNav` (`Home`, `Search`, `Your Library`), and a slide-over Library drawer.
- **One-Click Windows Launcher**:
  - Double-click `run.bat` to auto-check Node.js/dependencies and launch the Vite dev server directly in your browser.

---

## Tech Stack & Dependencies

| Category | Technology / Package | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **UI Library** | `react`, `react-dom` | `^19.3.1` | Component-based UI and DOM rendering |
| **Routing** | `react-router-dom` | `^7.18.7` | Client-side navigation (`/` and `/album/:id`) |
| **Styling** | `tailwindcss` | `^3.4.19` | Utility-first responsive styling |
| **CSS Processing** | `postcss`, `autoprefixer` | `^8.5.34`, `^10.7.1` | CSS transforms and vendor prefixing |
| **Build Tool** | `vite`, `@vitejs/plugin-react` | `^8.4.0`, `^6.3.0` | Fast HMR dev server and production bundler |
| **Linting** | `oxlint` | `^1.94.0` | Fast static analysis and React hook checks |
| **Deployment** | Vercel (`vercel.json`) | — | Static hosting with SPA rewrite rules |

---

## Project Structure

```text
spotify-clone/
├── public/
│   ├── favicon.svg              # Browser tab icon
│   └── icons.svg                # Public SVG icons
├── src/
│   ├── assets/
│   │   ├── assets.js            # Exported icons, albumsData, and songsData
│   │   ├── *.png / *.jpg        # UI icons and album/track cover art
│   │   └── song1..3.mp3         # Bundled local MP3 audio files
│   ├── components/
│   │   ├── AlbumItem.jsx        # Album card with hover play badge & navigation
│   │   ├── Display.jsx          # Route container with dynamic album gradient
│   │   ├── DisplayAlbum.jsx     # Album header, play-all button, and tracklist
│   │   ├── DisplayHome.jsx      # Home charts, songs, search, and category views
│   │   ├── MobileNav.jsx        # Mobile bottom navigation (Home, Search, Library)
│   │   ├── Navbar.jsx           # Top bar (back/forward, search input, category pills)
│   │   ├── Player.jsx           # Responsive bottom audio player & volume controls
│   │   ├── Sidebar.jsx          # Desktop sidebar & mobile slide-over Library drawer
│   │   └── SongItem.jsx         # Song card with play/pause state indicator
│   ├── context/
│   │   └── PlayerContext.jsx    # Global state & HTML5 <audio> controller
│   ├── App.jsx                  # Root responsive shell & <audio> element
│   ├── index.css                # Tailwind directives & hidden scrollbar rules
│   └── main.jsx                 # React root wrapped with BrowserRouter & PlayerContext
├── index.html                   # HTML entry point
├── package.json                 # Scripts and dependencies
├── postcss.config.js            # PostCSS plugins
├── tailwind.config.js           # Tailwind content scanning paths
├── vite.config.js               # Vite + React plugin configuration
├── vercel.json                  # SPA routing fallback for Vercel
├── run.bat                      # Windows one-click launcher
└── Spotify-Clone-Project-Explanation.pdf  # Detailed project documentation PDF
```

---

## Getting Started

### Option 1: One-Click Run (Windows)
Double-click **`run.bat`** in the project root. It will:
1. Verify that Node.js / `npm` is installed.
2. Install `node_modules` automatically if missing.
3. Start the Vite dev server and open the app in your default browser.

### Option 2: Manual CLI Commands

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Run linter
npm run lint

# 4. Build for production
npm run build

# 5. Preview production build locally
npm run preview
```

---

## Deploying to Vercel

This project includes `vercel.json` to route all paths (such as `/album/0`) back to `index.html` for React Router.

1. Push the repository to GitHub (or deploy directly with the Vercel CLI):
   ```bash
   npx vercel --prod
   ```
2. Build settings (auto-detected by Vercel for Vite):
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

---

## Documentation PDF

A complete, standalone PDF guide explaining every file, hook, component, CSS layout technique, and deployment setup is included in the project root as **`Spotify-Clone-Project-Explanation.pdf`**.
