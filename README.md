# SDA Metadata Portal

Prototype full-stack application for the State Data Authority, Uttar Pradesh. It demonstrates two core interfaces for the metadata registry platform:

1. A public dataset discovery portal for searching and filtering registered datasets.
2. A department registration form for submitting new dataset entries for review.

## Tech Stack

- Frontend: React, React Router, Vite
- Styling: Tailwind CSS
- Backend: Express
- Data store: `data/seed_datasets.json` loaded into memory at runtime

## Project Structure

```text
sda-metadata-portal/
├── backend/
│   ├── server.js
│   ├── package.json
│   └── ...
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── components/
│   │   └── ...
│   ├── package.json
│   └── ...
├── data/
│   └── seed_datasets.json
└── README.md
```

## Prerequisites

- Node.js 18 or newer
- npm 9 or newer

## Run Locally

From a fresh clone, run the backend and frontend in separate terminals.

### 1. Install backend dependencies

```bash
cd backend
npm install
```

### 2. Start the backend API

```bash
cd backend
npm run dev
```

The API runs at `http://localhost:8000` by default.

### 3. Install frontend dependencies

```bash
cd frontend
npm install
```

### 4. Start the frontend app

```bash
cd frontend
npm run dev
```

The app runs at `http://localhost:5173` by default.

### 5. Optional: point the frontend at another API URL

If the backend runs on a different port or host, set `VITE_API_BASE_URL` before starting the frontend.

```bash
VITE_API_BASE_URL=http://localhost:8000 npm run dev
```

## Backend API

The backend uses the seed JSON file as an in-memory store. New datasets added through `POST /api/datasets` are immediately available to `GET` requests for the lifetime of the server process.

### `GET /api/datasets`

Returns all datasets.

Query params:

- `sector` - exact match on sector
- `classification` - `Public`, `Restricted`, or `Confidential`
- `status` - `Registered` or `Pending Review`
- `search` - text match on title and description

Example response:

```json
{
  "count": 1,
  "datasets": [
    {
      "id": "UP-REV-001",
      "title": "Land Records – Bhulekh UP",
      "department": "Revenue Department",
      "sector": "Land & Revenue",
      "formats": ["CSV", "JSON"],
      "update_frequency": "Monthly",
      "last_updated": "2024-11-01",
      "record_count": 158000000,
      "coverage": "State",
      "description": "District-wise land ownership and mutation records for all 75 districts of Uttar Pradesh.",
      "tags": ["land", "revenue", "bhulekh", "mutation"],
      "classification": "Public",
      "status": "Registered"
    }
  ]
}
```

### `GET /api/datasets/:id`

Returns one dataset by ID.

Example response:

```json
{
  "id": "UP-REV-001",
  "title": "Land Records – Bhulekh UP",
  "department": "Revenue Department",
  "sector": "Land & Revenue"
}
```

If the dataset does not exist, the API returns `404` with:

```json
{ "message": "Dataset not found" }
```

### `POST /api/datasets`

Creates a new dataset registration entry.

Required fields validated by the API:

- `title`
- `department`
- `sector`
- `formats`
- `update_frequency`
- `coverage`
- `description`
- `classification`

Supported values for key fields:

- `formats`: `CSV`, `XLSX`, `JSON`, `API`, `PDF`, `GeoJSON`
- `update_frequency`: `Daily`, `Monthly`, `Quarterly`, `Annual`, `Seasonal`, `One-time`
- `coverage`: `Village`, `Block`, `District`, `City`, `Division`, `State`
- `classification`: `Public`, `Restricted`, `Confidential`

Example request:

```json
{
  "title": "Example Dataset",
  "department": "Example Department",
  "sector": "Example Sector",
  "formats": ["CSV"],
  "update_frequency": "Monthly",
  "coverage": "District",
  "description": "Sample description.",
  "classification": "Public",
  "tags": ["example"]
}
```

Successful response:

```json
{
  "id": "UP-EXA-001",
  "title": "Example Dataset",
  "department": "Example Department",
  "sector": "Example Sector",
  "formats": ["CSV"],
  "update_frequency": "Monthly",
  "coverage": "District",
  "description": "Sample description.",
  "classification": "Public",
  "status": "Pending Review",
  "tags": ["example"]
}
```

If validation fails, the API returns `422` with a human-readable message.

### `GET /api/sectors`

Returns a list of distinct sectors.

### `GET /api/departments`

Returns a list of distinct departments.

### `GET /health`

Simple health check endpoint used by the backend script.

## Frontend Views

### Dataset Discovery Portal

- Search datasets by title or description.
- Filter by sector and classification.
- View dataset cards with title, department, sector, formats, last updated, classification, and status.
- Open a detail page for the full metadata record.
- See the total count of datasets that match the current filters.

### Dataset Registration Form

- Register a new dataset with plain-language field labels.
- Load sectors from the API.
- Validate required fields before submission.
- Show a success message after a successful submission.
- Show API error messages directly when submission fails.

## Design Decisions

- Express was used to keep the backend lightweight and easy to run without database setup.
- The seed dataset is kept in memory so the prototype behaves like a simple registry without additional infrastructure.
- The frontend uses straightforward cards, filters, and form controls to keep the experience clear for non-technical government staff.
- Client-side routing is used for a small, fast two-view application.

## Trade-offs

- Data is not persisted across backend restarts.
- There is no authentication, audit trail, or approval workflow.
- The dataset list is intentionally simple and does not include pagination.
- Validation focuses on the assignment requirements rather than exhaustive business rules.

## What I Would Improve Next

- Persist datasets in a database with version history.
- Add authentication and role-based access for departmental users.
- Add a review queue for pending registrations.
- Expand validation and form-level guidance for richer metadata.
- Add pagination and server-side sorting for larger data volumes.
