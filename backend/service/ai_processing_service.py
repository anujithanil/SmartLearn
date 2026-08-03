import os
from ..extensions import db
from ..model.Lecture import Lecture
from ..service.cloudinary_service import CloudinaryService
from ..service.whisper_service import WhisperService
from ..utils.video_utils import VideoUtils
from ..service.gemini_service import GeminiService
from ..service.quiz_service import QuizService

class AIProcessingService:

    @staticmethod
    def process(app, lecture_id, filepath):

        audio_path = None

        with app.app_context():

            lecture = None

            try:

                # Fetch lecture
                lecture = db.session.get(Lecture, lecture_id)

                if lecture is None:
                    app.logger.error(f"Lecture {lecture_id} not found.")
                    return

                # ----------------------------
                # Upload video to Cloudinary
                # ----------------------------
                app.logger.info("Uploading video to Cloudinary...")

                upload = CloudinaryService.upload_video(filepath)

                lecture.video_url = upload["url"]
                lecture.duration = upload["duration"]

                db.session.commit()

                app.logger.info("Cloudinary upload completed.")

                # ----------------------------
                # Extract audio
                # ----------------------------
                app.logger.info("Extracting audio...")
                

                audio_path = VideoUtils.extract_audio(filepath)

                print("audio extracted")
                app.logger.info("Audio extracted successfully.")

                # ----------------------------
                # Generate transcript
                # ----------------------------
                app.logger.info("Generating transcript...")

                transcript = WhisperService.transcribe(audio_path)

                lecture.transcript = transcript

                db.session.commit()

                print("transcription updated")
                app.logger.info("Transcript generated successfully.")

                app.logger.info("Generating summary...")

                summary = GeminiService.generate_summary(transcript)

                lecture.summary = summary

                db.session.commit()

                app.logger.info("Summary generated successfully.")

                lecture.status = "READY"

                db.session.commit()

                app.logger.info(f"Lecture {lecture.id} processed successfully.")

            except Exception:

                app.logger.exception("Error while processing lecture.")

                if lecture:
                    lecture.status = "FAILED"
                    db.session.commit()

            finally:

                # Delete temporary video
                if os.path.exists(filepath):
                    os.remove(filepath)

                # Delete temporary audio
                if audio_path and os.path.exists(audio_path):
                    os.remove(audio_path)