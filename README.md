# To-do starter: React + Node.js

A small full-stack app you can fork, run, and deploy yourself.

- **Frontend:** React (built with Vite), in `client/`
- **Backend:** Node.js with Express, in `server/`
- **Data:** stored in memory on the server (no database yet)

> Heads up: because the data lives in memory, your to-dos reset whenever the server restarts or redeploys. That's expected. Adding a real database is a great next step.

## Start here: the full path

Follow these in order. Each step links to the details further down.

**1. Make your own copy**
- On this repo's GitHub page, click the green **Use this template** button, then **Create a new repository**.
- Choose your account as the owner, give it a name (e.g. `my-todo-app`), keep it **Public**, and click **Create repository**.
- You now have your own repo. Everything below happens in *your* copy, not the original.

**2. Get it onto your computer**
- On your new repo, click the green **Code** button and copy the HTTPS link.
- In a terminal:
  ```bash
  git clone PASTE-THE-LINK-HERE
  cd my-todo-app
  ```

**3. Run it locally**
See [Run it on your computer](#run-it-on-your-computer). Check you can add, tick, edit and delete a to-do.

**4. Make a change and push it**
Try something small first, like changing the heading in `client/src/App.jsx`. Then:
```bash
git add .
git commit -m "Change the heading"
git push
```
Refresh your repo on GitHub to see the change there.

**5. Deploy it**
- Pick a hosting platform and sign up **with your GitHub account** (this makes connecting easier).
- Create a new web service (the button is usually called "New", "New project" or "New web service").
- When it asks for a repository, choose **your** repo. If it isn't in the list, give the platform permission to see it.
- Fill in the settings from [Deploy it](#deploy-it). If you're not sure which option to pick, use **Option A**.
- Click deploy and wait for the build to finish. You can watch the logs while it runs.

**6. Check it works live**
- Open the URL your platform gives you.
- Visit `/api/health` on that URL. You should see `{"status":"ok"}`.
- Add a to-do on the live site.
- If something fails, check [Something not working?](#something-not-working).

**7. Share it**
Send your mentor two links: your GitHub repo and your live site.

From now on, every time you `git push`, most platforms redeploy your app automatically.

## How it fits together

```
Browser (React)  --fetch("/api/todos")-->  Express server  -->  todos array in memory
```

| Method | Route             | What it does        |
|--------|-------------------|---------------------|
| GET    | `/api/todos`      | Get all to-dos      |
| GET    | `/api/todos/:id`  | Get one to-do       |
| POST   | `/api/todos`      | Create a to-do      |
| PUT    | `/api/todos/:id`  | Update a to-do      |
| DELETE | `/api/todos/:id`  | Delete a to-do      |
| GET    | `/api/health`     | Check the server is up |

Where to look first:
- `server/routes/todos.js`: all the CRUD routes
- `client/src/api.js`: every call the frontend makes to the backend
- `client/src/App.jsx`: the page and its state
- `client/src/TodoItem.jsx`: a single to-do row

## Run it on your computer

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm run install:all   # installs everything (root, server, client)
npm run dev           # starts the server and the frontend together
```

Open http://localhost:5173. The API runs on http://localhost:3001.

## Deploy it

You can use any platform you like. There are two common ways to set it up.

### Option A: one service (simplest)

The Node server builds the React app and serves it, so you only deploy one thing.
This works on Render, Railway, Fly.io, Heroku, Koyeb, and similar platforms.

| Setting        | Value           |
|----------------|-----------------|
| Root directory | *(leave empty)* |
| Build command  | `npm run build` |
| Start command  | `npm start`     |

No environment variables needed. The platform sets `PORT` for you.

### Option B: frontend and backend separately

For example, the frontend on Vercel or Netlify and the backend on Render or Railway.

**1. Deploy the backend first**

| Setting        | Value         |
|----------------|---------------|
| Root directory | `server`      |
| Build command  | `npm install` |
| Start command  | `npm start`   |

Check it works by visiting `https://YOUR-BACKEND-URL/api/todos`.

**2. Deploy the frontend**

| Setting              | Value                       |
|----------------------|-----------------------------|
| Root directory       | `client`                    |
| Build command        | `npm run build`             |
| Output directory     | `dist`                      |
| Environment variable | `VITE_API_URL` = your backend URL, no slash at the end |

**3. Connect them**

Back on the backend, add the environment variable `CLIENT_URL` = your frontend URL, then redeploy.
This tells the server to accept requests from your frontend (CORS).

## Something not working?

- **"Couldn't load to-dos" locally:** is the server running? `npm run dev` starts both.
- **Works locally, fails once deployed (Option B):** check `VITE_API_URL` has no trailing slash, and that you redeployed the frontend after setting it. Vite bakes it in at build time.
- **CORS error in the browser console:** set `CLIENT_URL` on the backend to your exact frontend URL.
- **Free-tier servers sleep:** the first request after a while can take 30–60 seconds. Give it a moment.
- **My to-dos disappeared:** the server restarted. See the heads up at the top.
- **Build failed on the platform:** open the build logs and read the first red error. Check the build and start commands match the tables above exactly.
- **`git push` asks for a password:** GitHub no longer accepts your account password here. Sign in with the GitHub CLI (`gh auth login`) or GitHub Desktop, or use a personal access token.

## Ideas to take it further

- Add a "due date" field to each to-do
- Add a filter: all / active / completed
- Swap the in-memory array for a real database
