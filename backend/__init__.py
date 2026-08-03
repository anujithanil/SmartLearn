from flask import Flask
from flask_migrate import Migrate
from .extensions import db, bcrypt, cors, jwt

from .routes.auth_routes import auth_bp
from .routes.dashboard_routes import dashboard_bp
from .routes.class_routes import class_bp
from .routes.classview_routes import classview_bp
from .routes.lecture_routes import lecture_bp
from .routes.lecture_player_routes import lecture_player_bp
from .routes.quiz_routes import quiz_bp

from .config import Config
from datetime import timedelta
import cloudinary,os


def create_app():

    app = Flask(__name__)
    app.config.from_object(Config)
    app.config["JWT_ACCESS_TOKEN_EXPIRES"] = timedelta(days=1)
   
    cloudinary.config(
        cloud_name=app.config["MY_CLOUD_NAME"],
        api_key=app.config["MY_API_KEY"],
        api_secret=app.config["MY_API_SECRET"],
        secure=True
    )

    db.init_app(app)
    try:
        if not hasattr(db.Model, "query"):
            db.Model.query = db.session.query_property()
    except RuntimeError:
        pass
    Migrate(app, db)
    bcrypt.init_app(app)
    cors.init_app(app, resources={r"/api/*": {"origins": "http://localhost:5173"}})
    jwt.init_app(app)

    app.register_blueprint(auth_bp)
    app.register_blueprint(dashboard_bp)
    app.register_blueprint(class_bp)
    app.register_blueprint(classview_bp)
    app.register_blueprint(lecture_bp)
    app.register_blueprint(lecture_player_bp)
    app.register_blueprint(quiz_bp)


    
    with app.app_context():
        try:
            db.create_all()
        except Exception as exc:
            app.logger.warning("Skipping database initialization during app startup: %s", exc)

    @jwt.unauthorized_loader
    def unauthorized_callback(msg):
        print("JWT UNAUTHORIZED:", msg)
        return {"msg": msg}, 401

    @jwt.invalid_token_loader
    def invalid_token_callback(msg):
        print("JWT INVALID:", msg)
        return {"msg": msg}, 401

    @jwt.expired_token_loader
    def expired_token_callback(jwt_header, jwt_payload):
        print("JWT EXPIRED")
        return {"msg": "Token expired"}, 401
    
    return app

