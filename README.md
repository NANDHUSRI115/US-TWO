# US TWO · Rose Atelier

A private, two-player couples game. A mobile-first cream, burgundy and rose-gold design with animated cards, private choices and nine game modes. No account or installation is required for players. This is a working single-instance web application, not a Figma mockup.

## Deploy on Render from GitHub

1. Extract the downloaded ZIP. In GitHub, create an empty repository (public or private). Upload the **contents** of the extracted folder, including `package.json`, `package-lock.json`, `render.yaml`, `public/`, `server/`, `test/`, and the hidden `.github/` folder if using GitHub Actions. Do not upload the ZIP itself. Commit the files to `main`.
2. In Render, select **New → Web Service**. Connect GitHub, then select your repository and branch. Do not select Static Site: this app needs a server.
3. Use the settings below. Leave Root Directory blank if these files are at the repository root.

| Setting | Value |
| --- | --- |
| Name | `us-two-rose-atelier` (or a unique name) |
| Language / Runtime | Node |
| Branch | `main` |
| Build Command | `npm ci && npm run build` |
| Start Command | `npm start` |
| Health Check Path | `/health` |
| Instance | Free for testing, paid for better uptime |
| Environment variable (optional) | `ROOM_TTL_MINUTES=120` |

Render sets `PORT` automatically. The server listens on `0.0.0.0`. `NODE_VERSION` can be set to a supported Node 22 release; the supplied Blueprint pins 22.16.0, which was used for local tests. If using Render's Blueprint workflow instead, select **New → Blueprint**, select this repository, and review the settings from `render.yaml` before creating resources. You only need one web service; no database or extra paid service is required.

4. Click Deploy Web Service. After the service is live, open the Render URL on two separate phones or in two isolated browser sessions. Host creates a room; partner enters the six-character code. Both must be online before the host starts a game.

Official docs: https://render.com/docs/web-services and https://render.com/docs/free

## Run locally

Install Node.js 22 or later (supported range 22–24). Open a terminal in the project folder:

```sh
npm ci
npm run build
npm test
npm start
```

Open `http://localhost:3000`. Test with a normal window and an incognito window, or two separate browser profiles. To use a second device on the same local network, use the computer's LAN IP with port 3000 and allow the port in your firewall. Render provides HTTPS when deployed. The local `.env.example` is a reference only; Node does not automatically load it with `npm start`. For local customization use `node --env-file=.env server/index.js` after creating `.env`.

## Game modes

Each individual mode has five authored cards (40 total across eight decks); Surprise draws a mix of distinct modes. Choose three or five rounds; every session shuffles the cards. Prompts and multiple-choice answers are available in English, Tamil and Thanglish. Interface controls are currently English.

- Truth or Dare: alternating turns; choose truth, dare or pass. Partners acknowledge completion together.
- Know Me: one partner selects their own preference, the other guesses; roles alternate.
- Secret Choices: independent choices with a simultaneous reveal.
- Flirty Cards: gentle romantic challenges with a pass option.
- Midnight Talks: private text responses up to 280 characters, revealed only after both submit.
- Love Wheel: host triggers an animated spin and the server reveals a randomly shuffled challenge.
- Couple Battle: general knowledge questions, shuffled answer choices and correct-answer points.
- Date Quest: optional date activities, completed together or during a call.
- Surprise Us: a mix of the other eight modes.

Scoring is for entertainment only: 10 points per matching preference or correct quiz answer, 5 per completed challenge. Conversations have no points. Deep text may be skipped. Matching scores are not a relationship assessment.

## Private rooms and limitations

- A new host room gets a cryptographically random six-character code. Codes stay stable while the room is active; a new room generates a fresh code. The code is not a permanent user login. No public room directory exists.
- A room allows two players only. A 256-bit session token authorizes each player's requests, and is held in that browser tab's session storage. Reloading the same tab or transient disconnects can rejoin while the room is alive. Closing the tab can lose the token; there is no account recovery or seat replacement. Either player may close the room for both.
- The backend keeps private answers out of the other player's response until both have submitted. Host controls starting/advancing games; stale round IDs and duplicate submissions are rejected. Input validation, request limits, output escaping, a restrictive content security policy and entry rate limiting are included. This is not an externally audited security system; share your room code only with your partner.
- Synchronization uses authenticated HTTP polling approximately once per second (not WebSockets). There is no Redis, persistent database, chat, voice call, or account system. The UI uses dependency-free HTML/CSS/JavaScript with native Node HTTP APIs rather than React/Flutter. This deliberate choice simplifies Render deployment and reduces dependencies. Motion uses CSS and SVG, with reduced-motion support and optional synthesized sound effects. No recorded background music is bundled.
- Room state is in memory for **one Node instance** only. Rooms expire after 120 minutes without a game action (configurable), and all rooms disappear on restart, redeploy, or free-tier sleep. Do not scale to multiple instances without replacing the room store with shared storage. Render Free can spin down after 15 minutes without incoming traffic; a cold start can delay the first page load. Active clients' polling counts as incoming traffic. A paid instance improves uptime but does not preserve in-memory rooms on restart.
- The design targets a 9:16 portrait desktop game frame; on phones it adapts to the actual viewport and scrolls vertically when needed for accessibility. This avoids clipped controls on shorter screens. Native iOS/Safari and live Render testing have not been performed.

## Tests

`npm test` runs eleven dependency-free Node integration tests: access restrictions, two-player capacity, invalid codes, session closure, expiration, all nine modes, hidden responses, duplicate/stale answer protection and round transitions. `npm run build` checks the main server and browser scripts for syntax. GitHub Actions runs both on pushes and pull requests.

A mobile Chromium UI smoke test was performed using two independent browser contexts at 390×844 and 360×640, through an intercepted local request bridge to the running Node server because direct browser navigation was restricted in the testing environment. Create/join, invalid code, all three Secret Choices rounds, score screen, lobby return, private text reveal and room closing passed. This was not an end-to-end test of the live hosted URL, actual browser storage persistence, or cross-device networking.

## Project layout

```
public/               HTML, CSS, UI logic and SVG brand mark
server/index.js       HTTP server, room lifecycle and authoritative game logic
server/content.js     Multilingual decks
test/rooms.test.js    Server integration tests
.github/workflows/    Continuous integration
render.yaml           Optional Render Blueprint
package.json          Scripts and Node runtime range
```

## Customize

Edit CSS design tokens in `public/style.css` to change the Rose Atelier palette. Add or update questions in `server/content.js`. Add card translations in the `English|Tamil|Thanglish` format. Keep the question deck size at least as large as the maximum selectable round count. Review translations and challenge wording before publishing to a large audience.
