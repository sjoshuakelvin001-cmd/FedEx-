# Track24 — complete starter platform

This project includes a public shipment lookup, protected administrator login, shipment creation/edit/delete, event history, and persistent SQLite storage. The design is an original courier-inspired layout; it does not copy FedEx code, logos, or assets and is not affiliated with FedEx.

## Run it on a computer
1. Install Node.js 20 or newer.
2. Extract this ZIP and open a terminal in `track24_complete`.
3. Run `npm install`.
4. Copy `.env.example` to `.env`.
5. Edit `.env`. Set a long random `SESSION_SECRET` (32+ characters), your admin email, and a strong unique password.
6. Run `npm start`.
7. Visit `http://localhost:3000`.

Do not publish the example password or session secret.

## Admin
Select Admin login on the website. Sign in with `ADMIN_EMAIL` and `ADMIN_PASSWORD` from your `.env` file. Add shipments, set their status/location/estimated delivery, edit records, and delete records. Customers can track using the tracking number you assign.

## Going online
You need to register the domain separately and choose a Node.js host with persistent storage. Upload the project, set environment variables in the host dashboard, run `npm install`, and start with `npm start`. Configure DNS and HTTPS. Set `NODE_ENV=production`, use a new strong session secret and password, and back up the `data/` folder. SQLite needs persistent disk storage; do not deploy this to an ephemeral serverless host.

## Important
This is a working starter application, not an already-hosted website. It does not connect automatically to FedEx, DHL, UPS, customs, or any courier network. Admin-entered updates are displayed to customers. Actual carrier scans require authorized carrier API access and a separate integration. This package does not provide payments, label purchasing, dispatch, customs filing, or proof-of-delivery uploads. Have a developer review operational security, backups, monitoring, and CSRF protections before handling real customer data at scale.

## Files
`server.js` application entry; `src/db.js` database; `src/middleware/auth.js` access control; `src/routes/auth.js` login/logout; `src/routes/shipments.js` tracking and management API; `public/index.html` interface; `public/css/styles.css` styling; `public/js/app.js` browser logic; `.env.example` settings; `package.json` dependencies.
