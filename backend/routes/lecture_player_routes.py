from flask import Blueprint
from flask import jsonify
from flask import request

from flask_jwt_extended import jwt_required
from flask_jwt_extended import get_jwt_identity

from ..service.lecture_player_service import LecturePlayerService


lecture_player_bp = Blueprint("lecture_player",__name__,url_prefix="/api")

@lecture_player_bp.route("/lectures/<int:lecture_id>",methods=["GET"])

@jwt_required()

def get_lecture(lecture_id):

    student_id = get_jwt_identity()

    return jsonify(LecturePlayerService.get_lecture(lecture_id,student_id))


