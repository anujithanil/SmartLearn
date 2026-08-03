from flask import Blueprint,request,jsonify
from flask_jwt_extended import jwt_required,get_jwt_identity
from ..service.dashboard_service import DashboardService

dashboard_bp = Blueprint("dashboard",__name__,url_prefix="/api/dashboard")

@dashboard_bp.route("/stats", methods=["GET"])
@jwt_required()
def get_user_stats():
    user_id = get_jwt_identity()
    result = DashboardService.get_dashboard_stats(user_id)
    return jsonify(result)

@dashboard_bp.route("/my-classes", methods=["GET"])
@jwt_required()
def get_my_classes():
    user_id = get_jwt_identity()
    result = DashboardService.get_my_classes(user_id)
    return jsonify(result)

@dashboard_bp.route("/joined-classes", methods=["GET"])
@jwt_required()
def get_joined_classes():
    user_id = get_jwt_identity()
    result = DashboardService.get_joined_classes(user_id)
    return jsonify(result)