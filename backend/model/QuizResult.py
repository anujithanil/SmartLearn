from ..extensions import db


class QuizResult(db.Model):
    __tablename__ = "quiz_results"
    __table_args__ = (db.UniqueConstraint("student_id","quiz_id",name="uq_student_quiz"),)

    id = db.Column(db.Integer, primary_key=True)
    student_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False)
    quiz_id = db.Column(db.Integer, db.ForeignKey("quizzes.id"), nullable=False)
    score = db.Column(db.Float, nullable=False)
    total_questions = db.Column(db.Integer, nullable=False)
    percentage = db.Column(db.Float, nullable=False)
    submitted_at = db.Column(db.DateTime, nullable=False)
