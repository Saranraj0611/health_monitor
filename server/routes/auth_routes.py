from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from db import db
from app import bcrypt
import datetime
from bson import ObjectId

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    name = data.get('name')
    email = data.get('email')
    password = data.get('password')
    age = data.get('age', 25)
    weight = data.get('weight', 70)
    height = data.get('height', 170)
    goal = data.get('goal', 'Maintain')

    if db.users.find_one({"email": email}):
        return jsonify({"message": "User already exists"}), 400

    hashed_pw = bcrypt.generate_password_hash(password).decode('utf-8')
    
    user = {
        "name": name,
        "email": email,
        "password": hashed_pw,
        "age": age,
        "weight": weight,
        "height": height,
        "goal": goal,
        "daily_calorie_target": 2000 # Default, normally calculated
    }
    
    result = db.users.insert_one(user)
    return jsonify({"message": "User registered successfully", "id": str(result.inserted_id)}), 201

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')

    user = db.users.find_one({"email": email})
    if not user or not bcrypt.check_password_hash(user['password'], password):
        return jsonify({"message": "Invalid email or password"}), 401
    
    token = create_access_token(identity=str(user['_id']), expires_delta=datetime.timedelta(days=7))
    
    return jsonify({
        "token": token,
        "user": {
            "id": str(user['_id']),
            "name": user['name'],
            "email": user['email'],
            "goal": user['goal'],
            "daily_calorie_target": user.get('daily_calorie_target', 2000)
        }
    }), 200

@auth_bp.route('/me', methods=['GET'])
@jwt_required()
def get_me():
    user_id = get_jwt_identity()
    user = db.users.find_one({"_id": ObjectId(user_id)})
    if not user:
        return jsonify({"message": "User not found"}), 404
        
    return jsonify({
        "id": str(user['_id']),
        "name": user['name'],
        "email": user['email'],
        "age": user.get('age'),
        "weight": user.get('weight'),
        "height": user.get('height'),
        "goal": user.get('goal'),
        "daily_calorie_target": user.get('daily_calorie_target', 2000)
    }), 200
