# KidsApp

A learning web app for children. Explore letters, count from 1 to 10, and read short stories. Flask renders the pages in Python using Jinja templates and CSS. PostgreSQL stores the learning content.

## Activities

- Explore A–Z letters and matching words.
- Count stars in number lessons.
- Read three short stories and answer a question about each.
- Use Read aloud when browser speech is available.
- Finish lessons to collect stars. Progress is saved in the current browser.

## Deploy on Vercel

1. Push the project to GitHub and import the repository into Vercel. Use the repository root and the Flask framework preset. Vercel detects `wsgi.py` and installs `requirements.txt`.
2. Create or connect a PostgreSQL database through a provider such as one available in the Vercel Marketplace. Use its pooled connection URL if available.
3. Add that URL as `DATABASE_URL` in the Vercel project environment variables for the environments you deploy. Keep the URL out of Git.
4. Initialize the hosted database once from your local project with `DATABASE_URL` set to the same hosted URL, then run:

~~~sh
flask --app wsgi:app init-content
~~~

5. Deploy or redeploy in Vercel after setting the variable. Open the deployment and select a lesson.

The initializer creates tables and inserts missing starter lessons. It runs only when invoked. Use a separate database for previews if you want to keep preview content separate from production.

## Start with Docker

Install Docker with Compose, then run:

~~~sh
docker compose up --build
~~~

Open http://localhost:5000. The web service initializes the database and adds the starter lessons on startup. Content is stored in the `postgres_data` volume.

## Run with Python

Use Python 3.12 and a running PostgreSQL instance. Create a database named `kidsapp` and set `DATABASE_URL` to its SQLAlchemy connection URL. For example, with the local Compose database:

~~~sh
docker compose up -d db
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
export DATABASE_URL='postgresql+psycopg://kidsapp:kidsapp@localhost:5432/kidsapp'
flask --app wsgi:app init-content
flask --app wsgi:app run
~~~

Open http://localhost:5000. The connection details above are for local development.

## Project layout

- `kidsapp/__init__.py` defines the Flask app, database model, pages and initializer.
- `kidsapp/seed.py` contains the starter lessons.
- `kidsapp/templates/` contains the page templates.
- `public/static/style.css` contains the responsive styles.
- `public/static/app.js` handles challenges, read aloud and browser progress.
- `public/static/images/` contains the teddy illustration and its attribution.
- `wsgi.py` exposes the application.

## Add content

Edit `kidsapp/seed.py` to add lessons with a unique position within each category. Run `flask --app wsgi:app init-content` to insert missing lessons. Existing lessons are preserved. The initializer creates tables for this starter; use database migrations when the schema evolves.

Story questions are currently defined in `public/static/app.js`. Update them there when adding stories that need a challenge.

The app currently serves learning content without child accounts or personal profiles. The included Flask server and Compose settings are intended for local development.

## Push to GitHub

From the connected project folder, review your changes and push them when ready:

~~~sh
git status
git add .
git commit -m "Add KidsApp starter"
git push -u origin main
~~~

The existing clone already has its GitHub remote configured.
