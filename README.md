# Wayfarer's Ledger

Wayfarer's Ledger is a small fantasy bounty board. Users can browse bounty notices, post new contracts, and withdraw notices. The React frontend sends requests to an Express API, which stores bounty records in MongoDB.

## Requirements

- Node.js and npm
- A MongoDB database that the backend can access

## Run Locally

Install the JavaScript dependencies from the project root:

```bash
npm install
```

Start the backend in one terminal:

```bash
node BackEnd/server.cjs
```

Start the Vite frontend in another terminal:

```bash
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`. The frontend expects the API at `http://localhost:4000`, so start the backend before using the bounty board.

The MongoDB connection is configured in `BackEnd/server.cjs` and uses the `BountiesDB` database. Supply a valid connection string and ensure the database user has access. Avoid committing real database credentials to source control.

## Using the App

- `/` and `/bounties` display the bounty list.
- `/create` displays the contract form.
- Each bounty record has five fields: `target`, `realm`, `reward`, `description`, and `image`.
- The `image` value is a URL used as the wanted-poster image.
- Selecting **Delete** removes that bounty from MongoDB, then reloads the list.

The create form submits the record to the backend. On success, the server saves it and returns the created record; the current form logs the response and does not automatically clear or redirect.

## How the Code Works

### Frontend Startup and Navigation

`index.html` provides the HTML document and the `root` element where React mounts. `src/main.jsx` loads Bootstrap, the global stylesheet, and `App`, then renders the app inside React strict mode.

`src/App.jsx` defines the site navigation and client-side routes with React Router. The `/` and `/bounties` routes render `Read`; `/create` renders `Create`. The navigation links are React Router links, so moving between pages does not require a full page reload.

### Browsing and Deleting Bounties

`src/components/Read.jsx` owns the bounty list state. When it mounts, its `Reload` function requests `GET /api/bounties` and stores the returned array. It passes the data and reload function to `Bounties`.

`src/components/Bounties.jsx` maps each record to a `BountyItem`, using MongoDB's `_id` as the React key.

`src/components/BountyItem.jsx` displays one bounty in a React Bootstrap card. Its delete handler sends `DELETE /api/bounties/:id`. When the request succeeds, it calls the reload function supplied by `Read` so the removed card disappears from the list.

### Creating a Bounty

`src/components/Create.jsx` stores each form value in React state. When the form is submitted, it creates an object with the five bounty fields and sends it as JSON to `POST /api/bounties` using Axios.

### Backend and Database

`BackEnd/server.cjs` creates the Express server on port `4000`, enables CORS and JSON request parsing, connects to MongoDB, and defines the Mongoose model. The API routes are:

| Method | Route | Purpose |
| --- | --- | --- |
| `POST` | `/api/bounties` | Save a bounty and return it |
| `GET` | `/api/bounties` | Return all bounties |
| `GET` | `/api/bounty/:id` | Return one bounty by MongoDB ID |
| `DELETE` | `/api/bounties/:id` | Delete a bounty by MongoDB ID |

The frontend currently uses the list, create, and delete routes. The single-record `GET` route is available in the backend but is not currently called by the UI.

## Project Files

| File | Role |
| --- | --- |
| `index.html` | Browser document and React mount point |
| `src/main.jsx` | Loads Bootstrap, global CSS, and the React app |
| `src/App.jsx` | Navigation and frontend routes |
| `src/index.css` | Global typography, fantasy theme, layout, cards, and form styling |
| `src/App.css` | Starter styles; it is not imported by the current app |
| `src/components/Read.jsx` | Fetches and refreshes the bounty list |
| `src/components/Bounties.jsx` | Renders the list of bounty cards |
| `src/components/BountyItem.jsx` | Displays and deletes one bounty |
| `src/components/Create.jsx` | Form for submitting a bounty |
| `BackEnd/server.cjs` | Express API and MongoDB model/routes |
| `vite.config.js` | Vite React plugin configuration |
| `eslint.config.js` | ESLint configuration |

`Header.jsx`, `Footer.jsx`, `NavigationBar.jsx`, and `content.jsx` are present as earlier standalone components, but `App.jsx` does not currently import them.

## Project Commands

```bash
npm run dev      # Start the Vite development server
npm run build    # Create a production build in dist/
npm run preview  # Serve the production build locally
npm run lint     # Run ESLint
```
"# Project-Data-Rep" 
