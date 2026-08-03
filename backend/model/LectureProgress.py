from datetime import datetime

from ..extensions import db


class LectureProgress(db.Model):

    __tablename__ = "lecture_progress"

    id = db.Column(db.Integer, primary_key=True)

    student_id = db.Column(db.Integer, nullable=False)

    lecture_id = db.Column(
        db.Integer,
        db.ForeignKey("lectures.id"),
        nullable=False
    )

    attendance_marked = db.Column(
        db.Boolean,
        default=False
    )

    updated_at = db.Column(
        db.DateTime,
        default=datetime.now,
        onupdate=datetime.now
    )