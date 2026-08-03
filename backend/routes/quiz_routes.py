from flask import Blueprint, jsonify, request
from flask_jwt_extended import (jwt_required,get_jwt_identity)
from ..service.quiz_service import QuizService

quiz_bp = Blueprint("quiz",__name__,url_prefix="/api/quizzes")

@quiz_bp.route("/<int:lecture_id>", methods=["GET"])
@jwt_required()
def get_quiz(lecture_id):
    quiz = QuizService.get_quiz(lecture_id)
    if quiz is None:
        return jsonify({"message": "Quiz not found"}), 404
    return jsonify(quiz)

@quiz_bp.route("/submit", methods=["POST"])
@jwt_required()
def submit_quiz():

    student_id = get_jwt_identity()

    data = request.get_json() or {}
    quiz_id = data.get("quiz_id")
    answers = data.get("answers")

    if quiz_id is None or answers is None:
        return jsonify({"message": "quiz_id and answers are required."}), 400

    result = QuizService.submit_quiz(student_id, quiz_id, answers)

    if isinstance(result, tuple):
        body, status = result
        return jsonify(body), status

    return jsonify(result)

@quiz_bp.route("/<int:lecture_id>/review", methods=["GET"])
@jwt_required()
def review_quiz(lecture_id):

    student_id = get_jwt_identity()

    result = QuizService.get_review_quiz(
        lecture_id,
        student_id
    )

    if result is None:
        return jsonify({
            "message": "Quiz has not been attempted."
        }), 404

    return jsonify(result)


@quiz_bp.route("/<int:lecture_id>/manage", methods=["GET"])
@jwt_required()
def get_manage_quiz(lecture_id):
    result = QuizService.get_manage_quiz(lecture_id)
    status_code = 200 if result.get("success") else 404
    return jsonify(result), status_code

@quiz_bp.route("/<int:lecture_id>/generate/questions", methods=["POST"])
@jwt_required()
def generate_quiz(lecture_id):
    result = QuizService.generate_quiz(lecture_id)
    status_code = 200 if result.get("success") else 404
    return jsonify(result), status_code

@quiz_bp.route("/question/<int:question_id>", methods=["PUT"])
@jwt_required()
def update_question(question_id):
    data = request.get_json() or {}
    result = QuizService.update_question(question_id, data)
    status_code = 200 if result.get("success") else 404
    if result.get("message") == "Quiz is locked.":
        status_code = 409
    return jsonify(result), status_code


@quiz_bp.route("/<int:quiz_id>/questions", methods=["POST"])
@jwt_required()
def add_question(quiz_id):
    data = request.get_json() or {}
    result = QuizService.add_question(quiz_id, data)
    status_code = 200 if result.get("success") else 409
    return jsonify(result), status_code

@quiz_bp.route("/question/<int:question_id>", methods=["DELETE"])
@jwt_required()
def delete_question(question_id):
    result = QuizService.delete_question(question_id)
    status_code = 200 if result.get("success") else 404
    if result.get("message") == "Quiz is locked.":
        status_code = 409
    return jsonify(result), status_code


@quiz_bp.route("/quiz/<int:quiz_id>", methods=["DELETE"])
@jwt_required()
def delete_quiz(quiz_id):
    result = QuizService.delete_quiz(quiz_id)
    status_code = 200 if result.get("success") else 404
    if result.get("message") == "Quiz is locked.":
        status_code = 409
    return jsonify(result), status_code