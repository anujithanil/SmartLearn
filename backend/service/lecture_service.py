from flask import current_app
from datetime import datetime
from threading import Thread
from ..extensions import db
from ..model.Lecture import Lecture
from ..model.LectureProgress import LectureProgress

from .cloudinary_service import CloudinaryService
from .ai_processing_service import AIProcessingService



class LectureService:

    @staticmethod
    def upload_lecture(user_id, course_id, title, filepath):

        upload = CloudinaryService.upload_video(filepath)

        lecture = Lecture(
            course_id=course_id,
            title=title,
            video_url=upload["url"],
            duration=upload["duration"],
            transcript=None,
            summary=None,
            uploaded_at=datetime.now(),
            status="PROCESSING"
        )

        db.session.add(lecture)
        db.session.commit()

        Thread(target=AIProcessingService.process,args=(current_app._get_current_object(),lecture.id,filepath),daemon=True).start()

        return {
            "message": "Lecture uploaded successfully.",
            "lecture":{"id":lecture.id,"status":"PROCESSING"}
        }

    @staticmethod
    def mark_attendance(lecture_id, student_id):

        progress = LectureProgress.query.filter_by(
            lecture_id=lecture_id,
            student_id=student_id
        ).first()

        if progress is None:

            progress = LectureProgress(
                lecture_id=lecture_id,
                student_id=student_id
            )

            db.session.add(progress)

        progress.attendance_marked = True
        progress.updated_at = datetime.now()

        db.session.commit()

        return {
            "success": True
        }

