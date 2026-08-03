from datetime import datetime
from ..extensions import db
from ..model.Quiz import Quiz
from ..model.Lecture import Lecture
from ..model.Question import Question
from ..model.QuizResult import QuizResult
from ..model.StudentAnswer import StudentAnswer
from ..service.gemini_service import GeminiService

class QuizService:

    @staticmethod
    def create_quiz(lecture_id, questions):

        quiz = Quiz(lecture_id=lecture_id,total_questions=len(questions),created_at=datetime.now())

        db.session.add(quiz)
        db.session.flush()  

        for q in questions:

            question = Question(

                quiz_id=quiz.id,

                question=q["question"],

                option_a=q["option_a"],

                option_b=q["option_b"],

                option_c=q["option_c"],

                option_d=q["option_d"],

                correct_option=q["correct_option"]

            )

            db.session.add(question)

        db.session.commit()

    @staticmethod
    def get_quiz(lecture_id):
        quiz = Quiz.query.filter_by(lecture_id=lecture_id).first()
        title=Lecture.query.filter_by(id=lecture_id).first().title
        if quiz is None:
            return None
    
        questions = Question.query.filter_by(quiz_id=quiz.id).all()
    
        return {
    
                "quiz_id": quiz.id,
    
                "lecture_title": title,
    
                "questions": [
    
                    {
                        "id": q.id,
                        "question": q.question,
                        "option_a": q.option_a,
                        "option_b": q.option_b,
                        "option_c": q.option_c,
                        "option_d": q.option_d
    
                    }
    
                    for q in questions
    
                ]
    
            }
    
    @staticmethod
    def submit_quiz(student_id, quiz_id, answers):

        existing = QuizResult.query.filter_by(
            student_id=student_id,
            quiz_id=quiz_id
        ).first()

        if existing:
            return {"message": "Quiz already submitted."}, 409

        questions = Question.query.filter_by(quiz_id=quiz_id).all()

        answer_map = {
            answer["question_id"]: answer["selected_option"]
            for answer in answers
        }

        score = 0

        # Store StudentAnswer objects temporarily
        student_answers = []

        for question in questions:

            selected = answer_map.get(question.id)

            is_correct = selected == question.correct_option

            if is_correct:
                score += 1

            student_answers.append(StudentAnswer(student_id=student_id,question_id=question.id,

                    selected_option=selected if selected else "",

                    is_correct=is_correct

                )

            )

        total = len(questions)

        percentage = round(
            (score / total) * 100,
            2
        ) if total else 0

        result = QuizResult(

            student_id=student_id,

            quiz_id=quiz_id,

            score=score,

            total_questions=total,

            percentage=percentage,

            submitted_at=datetime.now()

        )

        db.session.add(result)

        # Add all student answers
        db.session.add_all(student_answers)

        db.session.commit()

        return {

            "score": score,

            "total": total,

            "percentage": percentage

        }
    
    @staticmethod
    def get_review_quiz(lecture_id, student_id):

        quiz = Quiz.query.filter_by(
            lecture_id=lecture_id
        ).first()

        if quiz is None:
            return None

        quiz_result = QuizResult.query.filter_by(
            quiz_id=quiz.id,
            student_id=student_id
        ).first()

        if quiz_result is None:
            return None

        questions = Question.query.filter_by(
            quiz_id=quiz.id
        ).all()

        student_answers = StudentAnswer.query.filter(StudentAnswer.student_id == student_id,StudentAnswer.question_id.in_([q.id for q in questions])).all()

        answer_lookup = {
            answer.question_id: answer
            for answer in student_answers
        }

        review_questions = []

        for question in questions:

            answer = answer_lookup.get(question.id)

            review_questions.append({

                "id": question.id,

                "question": question.question,

                "option_a": question.option_a,

                "option_b": question.option_b,

                "option_c": question.option_c,

                "option_d": question.option_d,

                "student_answer":
                    answer.selected_option if answer else None,

                "correct_answer":
                    question.correct_option,

                "is_correct":
                    answer.is_correct if answer else False

            })

        return {

            "score": quiz_result.score,

            "total": quiz_result.total_questions,

            "percentage": quiz_result.percentage,

            "questions": review_questions

        }
    @staticmethod
    def get_manage_quiz(lecture_id):

        quiz = Quiz.query.filter_by(lecture_id=lecture_id).first()

        if quiz is None:
            lecture = Lecture.query.get(lecture_id)
            if lecture is None:
                return {"success": False, "message": "Lecture not found"}

            quiz = Quiz(
                lecture_id=lecture_id,
                total_questions=0,
                created_at=datetime.utcnow()
            )
            db.session.add(quiz)
            db.session.commit()

        locked = (
            QuizResult.query.filter_by(
                quiz_id=quiz.id
            ).first()
            is not None
        )

        questions = Question.query.filter_by(quiz_id=quiz.id).all()

        return {

            "success": True,

            "quiz": {

                "id": quiz.id,

                "lecture_id": lecture_id,

                "locked": locked,

                "questions": [

                    {

                        "id": q.id,

                        "question": q.question,

                        "option_a": q.option_a,

                        "option_b": q.option_b,

                        "option_c": q.option_c,

                        "option_d": q.option_d,

                        "correct_option": q.correct_option

                    }

                    for q in questions

                ]

            }

        }

    @staticmethod
    def generate_quiz(lecture_id):

        lecture = db.session.get(Lecture, lecture_id)

        if lecture is None:
            return {
                "success": False,
                "message": "Lecture not found"
            }

        # Generate questions using Gemini
        questions = GeminiService.generate_quiz(
            lecture.transcript
        )

        # Find existing quiz
        quiz = Quiz.query.filter_by(
            lecture_id=lecture_id
        ).first()

        # Create only if it doesn't exist
        if quiz is None:

            quiz = Quiz(
                lecture_id=lecture_id,
                total_questions=0,
                created_at=datetime.utcnow()
            )

            db.session.add(quiz)
            db.session.commit()

        # Remove old questions (if regenerating)
        Question.query.filter_by(
            quiz_id=quiz.id
        ).delete()

        # Insert new questions
        for q in questions:

            question = Question(

                quiz_id=quiz.id,

                question=q["question"],

                option_a=q["option_a"],

                option_b=q["option_b"],

                option_c=q["option_c"],

                option_d=q["option_d"],

                correct_option=q["correct_option"]

            )

            db.session.add(question)

        quiz.total_questions = quiz.total_questions+len(questions)

        db.session.commit()

        return {
            "success": True,
            "quiz_id": quiz.id
        }
        
    @staticmethod
    def update_question(question_id, data):

                question = Question.query.get(question_id)

                if question is None:

                    return {
                        "success": False,
                        "message": "Question not found"
                    }

                locked = (
                    QuizResult.query.filter_by(
                        quiz_id=question.quiz_id
                    ).first()
                    is not None
                )

                if locked:

                    return {
                        "success": False,
                        "message": "Quiz is locked."
                    }

                question.question = data["question"]
                question.option_a = data["option_a"]
                question.option_b = data["option_b"]
                question.option_c = data["option_c"]
                question.option_d = data["option_d"]
                question.correct_option = data["correct_option"]

                db.session.commit()

                return {
                    "success": True,
                    "message": "Question updated successfully."
                }

    @staticmethod
    def add_question(quiz_id, data):

                locked = (
                    QuizResult.query.filter_by(
                        quiz_id=quiz_id
                    ).first()
                    is not None
                )

                if locked:

                    return {
                        "success": False,
                        "message": "Quiz is locked."
                    }

                question = Question(

                    quiz_id=quiz_id,

                    question=data["question"],

                    option_a=data["option_a"],

                    option_b=data["option_b"],

                    option_c=data["option_c"],

                    option_d=data["option_d"],

                    correct_option=data["correct_option"]

                )

                db.session.add(question)
                quiz = db.session.get(Quiz, quiz_id)
                quiz.total_questions += 1   


                db.session.commit()

                return {

                    "success": True,

                    "message": "Question added successfully."

                }
        


    @staticmethod
    def delete_question(question_id):

        question = Question.query.get(question_id)

        if question is None:

            return {
                "success": False,
                "message": "Question not found"
            }

        locked = (QuizResult.query.filter_by(quiz_id=question.quiz_id).first()
            is not None
        )

        if locked:

            return {
                "success": False,
                "message": "Quiz is locked."
            }

        db.session.delete(question)

        db.session.commit()

        return {"success": True,"message": "Question deleted successfully."}
    
    @staticmethod
    def delete_quiz(quiz_id):

        quiz = Quiz.query.get(quiz_id)

        if quiz is None:

            return {
                "success": False,
                "message": "Quiz not found"
            }

        locked = (
            QuizResult.query.filter_by(
                quiz_id=quiz.id
            ).first()
            is not None
        )

        if locked:
            return {"success": False,"message": "Quiz is locked."}

        questions = Question.query.filter_by(quiz_id=quiz.id).all()
        for question in questions:
            db.session.delete(question)
        db.session.delete(quiz)
        db.session.commit()

        return {"success": True,"message": "Quiz deleted successfully."}
        