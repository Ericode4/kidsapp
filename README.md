# KidsApp

A starter learning web app for children. Explore letters, count from 1 to 10, and read short stories. Flask renders the pages in Python using Jinja templates and CSS. PostgreSQL stores the learning content.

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
- `kidsapp/static/style.css` contains the responsive styles.
- `wsgi.py` exposes the application.

## Add content

Edit `kidsapp/seed.py` to add lessons with a unique position within each category. Run `flask --app wsgi:app init-content` to insert missing lessons. Existing lessons are preserved. The initializer creates tables for this starter; use database migrations when the schema evolves.

The app currently serves learning content without child accounts or personal profiles. The included Flask server and Compose settings are intended for local development.
