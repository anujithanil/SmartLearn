from ..model import Classroom, ClassroomMember, Lecture,LectureProgress


class DashboardService:

    @staticmethod
    def get_dashboard_stats(user_id):
        total_students = (
            ClassroomMember.query.join(Classroom, ClassroomMember.classroom_id == Classroom.id)
            .filter(Classroom.created_by == user_id, ClassroomMember.role == "student")
            .count()
        )

        total_classes = Classroom.query.filter_by(created_by=user_id).count()

        joined_classes = (
            ClassroomMember.query.filter_by(user_id=user_id, role="student").count()
        )

        videos_uploaded = (
            Lecture.query.join(Classroom, Lecture.course_id == Classroom.id)
            .filter(Classroom.created_by == user_id)
            .count()
        )

        videos_watched = (
            LectureProgress.query.join(Lecture, LectureProgress.lecture_id == Lecture.id)
            .join(Classroom, Lecture.course_id == Classroom.id)
            .filter(Classroom.created_by == user_id)
            .count()
        )
        return {
            "totalStudents": total_students,
            "classesTaken": total_classes,
            "joinedClasses": joined_classes,
            "videosUploaded": videos_uploaded,
            "videosWatched": videos_watched,
        }

    @staticmethod
    def get_my_classes(user_id):
        my_classes = Classroom.query.filter_by(created_by=user_id).all()

        for c in my_classes:
            c.students_count = (
                ClassroomMember.query.filter_by(classroom_id=c.id, role="student").count()
            )
            c.videos_count = Lecture.query.filter_by(course_id=c.id).count()
            print(c)

        return [
            {
                "id": c.id,
                "name": c.name,
                "totalStudents": c.students_count,
                "totalVideos": c.videos_count,
                "code": c.class_code,
            }
            for c in my_classes
        ]

    @staticmethod
    def get_joined_classes(user_id):
        joined_classes = (
            Classroom.query.join(ClassroomMember, Classroom.id == ClassroomMember.classroom_id)
            .filter(ClassroomMember.user_id == user_id, ClassroomMember.role == "student")
            .all()
        )

        for c in joined_classes:
            c.videos_count = Lecture.query.filter_by(course_id=c.id).count()
            c.videos_watched = (
                LectureProgress.query.join(Lecture, LectureProgress.lecture_id == Lecture.id)
                .filter(LectureProgress.student_id == user_id, Lecture.course_id == c.id)
                .count()
            )
            print(c)
        return [
            {
            "id": c.id,
            "name": c.name,
            "totalVideos": c.videos_count,
            "videosWatched": c.videos_watched,
            }
            for c in joined_classes
        ]