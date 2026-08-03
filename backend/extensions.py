from flask_sqlalchemy import SQLAlchemy
from flask_jwt_extended import JWTManager
from flask_bcrypt import Bcrypt

from flask_cors import CORS

db = SQLAlchemy()
jwt = JWTManager()
bcrypt = Bcrypt()
cors = CORS()

# Compatibility shim for Flask-SQLAlchemy 3.x / SQLAlchemy 2.x.
# Older code uses Model.query.filter_by(...), which is no longer available
# by default on models in newer versions.
try:
    if not hasattr(db.Model, "query"):
        db.Model.query = db.session.query_property()
except RuntimeError:
    # This can happen before an application context is active during import.
    # The property will be installed once the app is initialized.
    pass
  
