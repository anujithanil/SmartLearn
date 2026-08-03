from flask import Blueprint,request,jsonify
from ..service.auth_service import AuthService

auth_bp = Blueprint(
    "auth",
    __name__,
    url_prefix="/api/auth"
)
@auth_bp.route("/register", methods=["POST"])
def register():

    data = request.get_json()

    username = data.get("username")
    password = data.get("password")

    result = AuthService.register(username,password)

    return jsonify(result)


@auth_bp.route("/login", methods=["POST"])
def login():

    data = request.get_json()

    username = data.get("username")
    password = data.get("password")

    result = AuthService.login(
        username,
        password
    )

    return jsonify(result)