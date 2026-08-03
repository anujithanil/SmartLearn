from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity

from ..service.lecture_service import LectureService
import os,uuid

lecture_bp = Blueprint(
    "lectures",
    __name__,
    url_prefix="/api/lectures"
)

@lecture_bp.route("/upload", methods=["POST"])
@jwt_required()
def upload_lecture():

    user_id = get_jwt_identity()

    title = request.form.get("title")
    course_id = request.form.get("course_id")
    video = request.files.get("video")

    if not title:
        return jsonify({"message": "Title is required"}), 400

    if not course_id:
        return jsonify({"message": "Course ID is required"}), 400

    if not video:
        return jsonify({"message": "Video is required"}), 400
    
    UPLOAD_FOLDER = "uploads/videos"
    os.makedirs(UPLOAD_FOLDER, exist_ok=True)

    filename = f"{uuid.uuid4()}_{video.filename}"

    filepath = os.path.join(
        UPLOAD_FOLDER,
        filename
    )

    video.save(filepath)

    result = LectureService.upload_lecture(
        user_id,
        int(course_id),
        title,
        filepath
    )

    return jsonify(result)
# routes/lecture_routes.py

@lecture_bp.route("/attendance/<int:lecture_id>", methods=["POST"])
@jwt_required()
def mark_attendance(lecture_id):

    student_id = get_jwt_identity()

    return jsonify(
        LectureService.mark_attendance(
            lecture_id,
            student_id
        )
    )
