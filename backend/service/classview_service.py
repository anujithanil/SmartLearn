from ..model import Classroom, ClassroomMember, Lecture, LectureProgress,User
from ..model.Quiz import Quiz
from ..model.QuizResult import QuizResult

class ClassViewService:

    @staticmethod
    def get_class(class_id, user_id):

        classroom = Classroom.query.filter_by(id=class_id).first()

        if classroom is None:
            return {"success": False, "message": "Class not found"}

        teacher_name = User.query.filter_by(
            id=classroom.created_by
        ).first().username

        member = ClassroomMember.query.filter_by(
            classroom_id=class_id,
            user_id=user_id
        ).first()

        if member is None:
            return {
                "success": False,
                "message": "You are not a member of this class"
            }

        role = member.role.lower()

        lectures = Lecture.query.filter_by(
            course_id=class_id
        ).all()

        lecture_list = []

        attendance_lookup = {}
        quiz_attempt_lookup = {}

        if role == "student":

            # Fetch attendance for all lectures
            attendances = LectureProgress.query.filter_by(
                student_id=user_id
            ).all()

            attendance_lookup = {
                attendance.lecture_id: True
                for attendance in attendances
            }

            # Fetch all quizzes for this class
            lecture_ids = [lecture.id for lecture in lectures]

            quizzes = Quiz.query.filter(
                Quiz.lecture_id.in_(lecture_ids)
            ).all()

            # lecture_id -> quiz_id
            lecture_quiz_map = {
                quiz.lecture_id: quiz.id
                for quiz in quizzes
            }

            quiz_ids = [quiz.id for quiz in quizzes]

            if quiz_ids:

                results = QuizResult.query.filter(
                    QuizResult.student_id == user_id,
                    QuizResult.quiz_id.in_(quiz_ids)
                ).all()

                attempted_quiz_ids = {
                    result.quiz_id
                    for result in results
                }

                quiz_attempt_lookup = {
                    lecture_id: (
                        quiz_id in attempted_quiz_ids
                    )
                    for lecture_id, quiz_id in lecture_quiz_map.items()
                }

        for lecture in lectures:

            lecture_list.append({

                "id": lecture.id,

                "title": lecture.title,

                "video_url": lecture.video_url,

                "created_at": lecture.uploaded_at,

                "attendanceMarked": attendance_lookup.get(
                    lecture.id,
                    False
                ),

                "quizAttempted": quiz_attempt_lookup.get(
                    lecture.id,
                    False
                ),

                "status": lecture.status

            })

        return {

            "success": True,

            "classroom": {

                "id": classroom.id,

                "name": classroom.name,

                "created_by": classroom.created_by,

                "teacher_name": teacher_name,

                "class_code": classroom.class_code,

                "created_at": classroom.created_at

            },

            "role": role,

            "lectures": lecture_list

        }