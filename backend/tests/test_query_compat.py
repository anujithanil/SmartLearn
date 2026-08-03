import os
import tempfile
import unittest
from datetime import datetime

from backend import create_app
from backend.extensions import db
from backend.model import Lecture, LectureProgress, Quiz
from backend.service.quiz_service import QuizService


class QueryCompatTestCase(unittest.TestCase):
    def setUp(self):
        self.temp_dir = tempfile.TemporaryDirectory()
        self.sqlite_path = os.path.join(self.temp_dir.name, "test.sqlite")
        os.environ["DATABASE_URL"] = f"sqlite:///{self.sqlite_path}"

    def tearDown(self):
        self.temp_dir.cleanup()

    def test_models_expose_query_property(self):
        app = create_app()
        with app.app_context():
            self.assertTrue(hasattr(LectureProgress, "query"))

    def test_manage_quiz_creates_empty_quiz_for_new_lecture(self):
        app = create_app()
        with app.app_context():
            db.drop_all()
            db.create_all()

            lecture = Lecture(
                course_id=1,
                title="Sample Lecture",
                video_url="https://example.com/video.mp4",
                duration=10.5,
                transcript="",
                summary="",
                uploaded_at=datetime.utcnow(),
                status="processed"
            )
            db.session.add(lecture)
            db.session.commit()

            result = QuizService.get_manage_quiz(lecture.id)

            self.assertTrue(result["success"])
            self.assertEqual(result["quiz"]["lecture_id"], lecture.id)
            self.assertEqual(result["quiz"]["questions"], [])
            self.assertIsNotNone(Quiz.query.filter_by(lecture_id=lecture.id).first())


if __name__ == "__main__":
    unittest.main()
