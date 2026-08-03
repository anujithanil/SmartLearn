from flask import jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity

from ..extensions import db
from ..model.Classroom import Classroom
from ..model.ClassroomMember import ClassroomMember

from ..model.User import User
from ..model.Lecture import Lecture
from ..model.LectureProgress import LectureProgress
from ..model.QuizResult import QuizResult



@classroom_bp.route("/<int:classroom_id>/report", methods=["GET"])
@jwt_required()
def class_report(classroom_id):

    teacher_id = get_jwt_identity()

    # Check classroom exists
    classroom = Classroom.query.get_or_404(classroom_id)

    # Verify requester is the teacher
    teacher = ClassroomMember.query.filter_by(
        classroom_id=classroom_id,
        user_id=teacher_id,
        role="teacher"
    ).first()

    if not teacher:
        return jsonify({"message": "Unauthorized"}), 403

    # Get all students
    students = (
        db.session.query(User)
        .join(
            ClassroomMember,
            ClassroomMember.user_id == User.id
        )
        .filter(
            ClassroomMember.classroom_id == classroom_id,
            ClassroomMember.role == "student"
        )
        .all()
    )

    report = []

    for student in students:

        # ---------------- Attendance ----------------

        attendance = (
            db.session.query(Lecture.title)
            .join(
                LectureProgress,
                LectureProgress.lecture_id == Lecture.id
            )
            .filter(
                Lecture.course_id == classroom_id,
                LectureProgress.student_id == student.id,
                LectureProgress.attendance_marked == True
            )
            .all()
        )

        attendance_list = [
            {
                "title": lecture.title
            }
            for lecture in attendance
        ]

        # ---------------- Quiz Results ----------------

        quiz_results = (
            db.session.query(
                Lecture.title,
                QuizResult.score,
                QuizResult.total_questions,
                QuizResult.percentage
            )
            .join(
                Quiz,
                Quiz.id == QuizResult.quiz_id
            )
            .join(
                Lecture,
                Lecture.id == Quiz.lecture_id
            )
            .filter(
                Lecture.course_id == classroom_id,
                QuizResult.student_id == student.id
            )
            .all()
        )

        quiz_list = [
            {
                "title": quiz.title,
                "score": quiz.score,
                "total": quiz.total_questions,
                "percentage": quiz.percentage
            }
            for quiz in quiz_results
        ]

        report.append({
            "id": student.id,
            "name": student.username,
            "attendance": attendance_list,
            "quizzes": quiz_list
        })

    return jsonify(report), 200