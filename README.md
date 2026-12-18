# ArenaPro — Frontend Starter

ArenaPro is a responsive esports tournament platform concept built with HTML, CSS and vanilla JavaScript.

## Included
- Responsive landing page
- Tournament cards and game filters
- Sample team leaderboard
- Mobile navigation
- Login / registration preview modal
- Accessible labels and basic form validation

## Run locally
1. Extract the ZIP.
2. Open `index.html` in a browser, or use the VS Code Live Server extension.
3. No build step or package installation is required.
<<<<<<< HEAD
4. Optional: with Node installed, run `npm start` to serve the site at http://localhost:3000.
=======
>>>>>>> da06ad69fc23f3a1591368aeac3b9e79612c68f2

## Important
This is Phase 1: frontend prototype only. Authentication, database persistence, tournament registration, secure match management and payments are not connected. The demo form does not send or store credentials. Sample tournaments and rankings are illustrative.

## Next development phase
1. Create a Supabase project.
2. Add database migrations for profiles, games, teams, tournaments, registrations, matches and results.
3. Configure Row Level Security for every table.
4. Implement Supabase Auth and automatic profile creation.
5. Move privileged operations and payment processing into server-side functions.
6. Replace sample data in `js/app.js` with database queries.

## Deployment
You can deploy the folder to Vercel as a static site. Add a custom domain after testing.


## Expanded game catalogue
<<<<<<< HEAD
Includes eFootball, PUBG Mobile, Free Fire, Call of Duty: Mobile, Mobile Legends: Bang Bang, Fortnite, Valorant, EA SPORTS FC, Tekken 8, Rocket League, Counter-Strike 2 and Dota 2. Each title has original decorative SVG cover artwork in `assets/games/`. The game pictures in `assets/games/*.jpg` are publisher promotional artwork. Replace them with images from each publisher's press kit before a public launch. The `.svg` files are decorative fallbacks.

## Using real game pictures

Put your own licensed images in `assets/games/`, named after the game slug (for example `valorant.jpg`, `fortnite.webp`, `dota-2.png`). The site picks `.jpg`, then `.webp`, then `.png`, and falls back to the built-in `.svg` artwork. Use images you have the right to use, such as official press kits or your own screenshots. Recommended size: 1280x720 (16:9).
=======
Includes eFootball, PUBG Mobile, Free Fire, Call of Duty: Mobile, Mobile Legends: Bang Bang, Fortnite, Valorant, EA SPORTS FC, Tekken 8, Rocket League, Counter-Strike 2 and Dota 2. Each title has original decorative SVG cover artwork in `assets/games/`. These are not official publisher logos or game screenshots.
>>>>>>> da06ad69fc23f3a1591368aeac3b9e79612c68f2
