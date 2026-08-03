from flask_jwt_extended import create_access_token
from ..model.User import User
from ..extensions import db, bcrypt

class AuthService:

    @staticmethod
    def register(username, password):

        existing_user = User.query.filter_by(username=username).first()

        if existing_user:
            return {"success": False,"message": "Username already exists"}

        hashed_password = bcrypt.generate_password_hash(password).decode("utf-8")

        user = User(username=username,hashed_password=hashed_password)

        db.session.add(user)
        db.session.commit()
    
        return {"success": True,"message": "Registration successful"}

    @staticmethod
    def login(username, password):

        user = User.query.filter_by(username=username).first()

        if not user:
            return {"success": False,"message": "Invalid credentials"}
        

        if not bcrypt.check_password_hash(user.hashed_password,password):
            return {"success": False,"message": "Invalid credentials"}

        
        
        
        token = create_access_token(identity=str(user.id))
        
        return {"success": True,"token": token,"user_id": user.id}