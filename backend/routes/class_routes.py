from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required,get_jwt_identity
from ..service.class_service import ClassService

class_bp=Blueprint("class",__name__,url_prefix="/api/class")

@class_bp.route("/create-class",methods=["POST"])
@jwt_required()
def create_class():
    data = request.get_json()
    user_id=get_jwt_identity()
    name = data.get("name")
    result = ClassService.create_class(user_id,name)
    return jsonify(result)

@class_bp.route("/join-class",methods=["POST"])
@jwt_required()
def join_class():
    data=request.get_json()
    code=data.get("code")
    user_id=get_jwt_identity()
    result=ClassService.join_class(user_id,code)
    return jsonify(result)