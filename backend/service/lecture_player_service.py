from ..extensions import db
from ..model.Lecture import Lecture
from ..model.LectureProgress import LectureProgress
class LecturePlayerService:

    @staticmethod
    def get_lecture(lecture_id, student_id):
        lecture = db.session.get(Lecture, lecture_id)
        if not lecture:
            return None  # Or handle missing lecture appropriately

        
        progress = LectureProgress.query.filter_by(
            lecture_id=lecture_id,
            student_id=student_id
        ).first()

        # 2. Create and save new entry if it doesn't exist
        if progress is None:
            progress = LectureProgress(
                lecture_id=lecture_id,
                student_id=student_id,
                attendance_marked=False  # Set to True only if initial access counts as attended
            )
            db.session.add(progress)
            db.session.commit()

        
        return {
            "id": lecture.id,
            "title": lecture.title,
            "video_url": lecture.video_url,
            "duration": lecture.duration,
            "summary": lecture.summary,
            "attendance_marked": progress.attendance_marked
        }
        