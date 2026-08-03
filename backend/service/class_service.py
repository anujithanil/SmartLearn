from ..model import Classroom,ClassroomMember
from ..extensions import db
import random
from datetime import datetime
class ClassService:

    @staticmethod
    def create_class(user_id, name):
        class_code = ''.join(random.choices('ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', k=6))

        while Classroom.query.filter_by(class_code=class_code).first():
            class_code = ''.join(random.choices('ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', k=6))

        classroom = Classroom(
            name=name,
            created_by=user_id,
            class_code=class_code,
            created_at=datetime.now()
        )

        db.session.add(classroom)

        # Insert classroom and generate its ID
        db.session.flush()

        classroommember = ClassroomMember(
            classroom_id=classroom.id,
            user_id=user_id,
            role="Teacher",
            joined_at=datetime.now()
        )

        db.session.add(classroommember)
        db.session.commit()

        return {"message": "Class created successfully"}
    
    @staticmethod
    def join_class(user_id,code):
        classroom=Classroom.query.filter_by(class_code=code).first()
        if classroom is None:
            return {"message":"No Class"}
        classroommember=ClassroomMember(classroom_id=classroom.id,user_id=user_id,role="Student",joined_at=datetime.now())
        db.session.add(classroommember)
        db.session.commit()
        return {"message":"Class joined"}
    


    