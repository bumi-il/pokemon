# Pokemon Lib

Pokemon Lib is a small Pokemon library web app built with Vue. It lets users browse Pokemon, view details, save favorites, compare stats, filter/sort the collection, and optionally chat with a Pokemon through the Flask backend.

## Features

- Browse Pokemon cards with artwork and basic stats
- Search, filter, and sort the Pokemon list
- Save favorite Pokemon in local storage
- View detailed Pokemon pages
- Compare two Pokemon by their stats
- Optional chat feature through the Flask API

## Tech Stack

- Frontend: Vue 3, Vite, Pinia, Vue Router, Chart.js
- Current backend: Flask, SQLite, SQLAlchemy
- Older backend: Express, MongoDB, Mongoose

## Project Structure

```text
frontend/       Vue 3 + Vite frontend
backend flask/  Flask + SQLite API used by the current frontend
backend/        Older Express + MongoDB API
```

The frontend is currently configured to use the Flask backend. By default it expects the API at:

```text
http://127.0.0.1:5000/
```

You can change this with `VITE_API_BASE_URL` in `frontend/.env`.

## Getting Started

### 1. Clone The Repository

```bash
git clone <repo-url>
cd "pokemon v2"
```

### 2. Create Environment Files

```bash
cp frontend/.env.example frontend/.env
cp "backend flask/.env.example" "backend flask/.env"
```

`OPENAI_SECRET_KEY` is only needed if you want to use the chat/image generation features.

### 3. Run The Flask Backend

```bash
cd "backend flask"
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python setup.py
python app.py
```

`setup.py` fetches Pokemon data from PokeAPI and fills the local SQLite database.

### 4. Run The Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Then open the local Vite URL shown in the terminal.

## Older Node Backend

The `backend/` folder contains an earlier Express + MongoDB backend. It is kept in the repository for reference, but it does not include all routes used by the current frontend.

To run it:

```bash
cd backend
npm install
cp .env.example .env
npm run setup
npm run start
```

## Useful Checks

Frontend:

```bash
cd frontend
npm exec eslint .
npm run build
npm audit --audit-level=high
```

Node backend:

```bash
cd backend
npm audit --audit-level=high
node --check src/index.js
```

Flask backend:

```bash
cd "backend flask"
python -m py_compile app.py app/config.py app/controllers.py app/db.py app/models.py app/__init__.py setup.py
```

## Status

This is a small learning/personal project, not a production application. It is shared as a portfolio/archive project and may still have rough edges.
