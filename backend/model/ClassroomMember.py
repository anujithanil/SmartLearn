from ..extensions import db


class ClassroomMember(db.Model):
    __tablename__ = "classroom_members"

    id = db.Column(db.Integer, primary_key=True)
    classroom_id = db.Column(db.Integer, db.ForeignKey("classrooms.id"), nullable=False)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False)
    role = db.Column(db.String(50), nullable=False)
    joined_at = db.Column(db.DateTime, nullable=False)
