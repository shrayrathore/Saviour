# Saviour Recipe Finder

Find recipes by entering ingredients. Save your favorites and view them in the dashboard.

## Tech Stack
- Server: Express (Node.js)
- Client: React (Vite)

## Setup

### 1) Server
```
cd server
npm install
npm run dev
```
The API will be available at `http://localhost:4000`.

### 2) Client
```
cd client
npm install
npm run dev
```
The web app will be available at `http://localhost:5173`.

Vite is configured to proxy API calls to the server, so no extra config is needed while developing.

## Usage
- Go to the home page and enter ingredients like `tomato, garlic, basil`, then press Search.
- Click Save on any recipe to add it to your saved list (demo user id `demo`).
- Open the Dashboard to view your saved recipes.

## API
- `GET /api/recipes?ingredients=a,b,c` — returns recipe recommendations sorted by match count.
- `POST /api/saved` — body `{ userId, recipeId }` — saves a recipe for a user.
- `GET /api/saved?userId=...` — returns saved recipes for the user.

Saved recipes are stored in a simple JSON file at `server/data/saved.json`.
