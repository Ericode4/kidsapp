import os

import click
from flask import Flask, abort, render_template
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy import UniqueConstraint
from sqlalchemy.pool import NullPool

db = SQLAlchemy()


class LearningItem(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    category = db.Column(db.String(20), nullable=False)
    position = db.Column(db.Integer, nullable=False)
    title = db.Column(db.String(120), nullable=False)
    prompt = db.Column(db.String(240), nullable=False)
    body = db.Column(db.Text, nullable=False, default="")
    __table_args__ = (UniqueConstraint("category", "position"),)


CATEGORIES = {
    "alphabet": {"name": "Alphabet", "description": "Explore letters and words.", "icon": "Aa"},
    "numbers": {"name": "Numbers", "description": "Practice counting from 1 to 10.", "icon": "123"},
    "stories": {"name": "Short stories", "description": "Read a little adventure.", "icon": "★"},
}


def create_app():
    app = Flask(__name__, static_folder="../public/static", static_url_path="/static")
    database_url = os.environ.get("DATABASE_URL")
    if not database_url:
        if os.environ.get("VERCEL"):
            raise RuntimeError("Set DATABASE_URL in the Vercel project settings.")
        database_url = "postgresql+psycopg://kidsapp:kidsapp@localhost:5432/kidsapp"
    if database_url.startswith("postgres://"):
        database_url = "postgresql://" + database_url[len("postgres://"):]
    if database_url.startswith("postgresql://"):
        database_url = "postgresql+psycopg://" + database_url[len("postgresql://"):]
    app.config["SQLALCHEMY_DATABASE_URI"] = database_url
    if os.environ.get("VERCEL"):
        app.config["SQLALCHEMY_ENGINE_OPTIONS"] = {"poolclass": NullPool}
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
    db.init_app(app)

    @app.get("/")
    def home():
        return render_template("home.html", categories=CATEGORIES)

    @app.get("/learn/<category>")
    def category_page(category):
        if category not in CATEGORIES:
            abort(404)
        items = db.session.scalars(
            db.select(LearningItem).where(LearningItem.category == category).order_by(LearningItem.position)
        ).all()
        return render_template("category.html", category=category, info=CATEGORIES[category], items=items)

    @app.get("/learn/<category>/<int:position>")
    def lesson(category, position):
        if category not in CATEGORIES:
            abort(404)
        item = db.first_or_404(db.select(LearningItem).where(
            LearningItem.category == category, LearningItem.position == position
        ))
        next_item = db.session.scalar(db.select(LearningItem).where(
            LearningItem.category == category, LearningItem.position > position
        ).order_by(LearningItem.position).limit(1))
        return render_template("lesson.html", category=category, info=CATEGORIES[category],
                               item=item, next_item=next_item)

    @app.cli.command("init-content")
    def init_content():
        from .seed import seed_items

        db.create_all()
        for category, position, title, prompt, body in seed_items():
            existing = db.session.scalar(db.select(LearningItem).where(
                LearningItem.category == category, LearningItem.position == position
            ))
            if existing is None:
                db.session.add(LearningItem(category=category, position=position,
                                           title=title, prompt=prompt, body=body))
        db.session.commit()
        click.echo("Learning content is ready.")

    return app
