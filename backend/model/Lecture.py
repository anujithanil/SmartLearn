from ..extensions import db


class Lecture(db.Model):
    __tablename__ = "lectures"

    id = db.Column(db.Integer, primary_key=True)
    course_id = db.Column(db.Integer, nullable=False)
    title = db.Column(db.String(255), nullable=False)
    video_url = db.Column(db.String(255), nullable=False)
    duration = db.Column(db.Float, nullable=False)
    transcript = db.Column(db.Text, nullable=True)
    summary = db.Column(db.Text, nullable=True)
    uploaded_at = db.Column(db.DateTime, nullable=False)
    status= db.Column(db.String(255), nullable=False)
    error_message=db.Column(db.Text, nullable=True)


