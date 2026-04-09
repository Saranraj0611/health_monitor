from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from db import db
import datetime

workout_bp = Blueprint('workouts', __name__)

@workout_bp.route('/', methods=['POST'])
@jwt_required()
def log_workout():
    user_id = get_jwt_identity()
    data = request.get_json()
    
    workout = {
        "userId": user_id,
        "date": data.get('date', datetime.datetime.utcnow().strftime('%Y-%m-%d')),
        "type": data.get('type'),
        "duration": data.get('duration', 0),
        "caloriesBurned": data.get('caloriesBurned', 0)
    }
    
    db.workouts.insert_one(workout)
    return jsonify({"message": "Workout logged successfully"}), 201

@workout_bp.route('/<date>', methods=['GET'])
@jwt_required()
def get_workouts_by_date(date):
    user_id = get_jwt_identity()
    workouts = list(db.workouts.find({"userId": user_id, "date": date}))
    for w in workouts: w['_id'] = str(w['_id'])
    return jsonify(workouts), 200

@workout_bp.route('/', methods=['GET'])
@jwt_required()
def get_all_workouts():
    user_id = get_jwt_identity()
    workouts = list(db.workouts.find({"userId": user_id}).sort("date", -1))
    for w in workouts: w['_id'] = str(w['_id'])
    return jsonify(workouts), 200

@workout_bp.route('/videos', methods=['GET'])
@jwt_required()
def get_workout_videos():
    # Mocking Internet API fetch for 5-6 fitness videos
    videos = [
        {"id": "v1", "title": "15 Min Fat Burning HIIT", "category": "Weight Loss", "thumbnail": "https://img.youtube.com/vi/ml6cT4AZdqI/mqdefault.jpg", "url": "https://www.youtube.com/embed/ml6cT4AZdqI"},
        {"id": "v2", "title": "20 Min Yoga for Beginners", "category": "Yoga", "thumbnail": "https://img.youtube.com/vi/v7AYKMP6rOE/mqdefault.jpg", "url": "https://www.youtube.com/embed/v7AYKMP6rOE"},
        {"id": "v3", "title": "10 Min Daily Core Workout", "category": "Fitness", "thumbnail": "https://img.youtube.com/vi/dJlFmxiL11s/mqdefault.jpg", "url": "https://www.youtube.com/embed/dJlFmxiL11s"},
        {"id": "v4", "title": "30 Min Full Body Dumbbell Workout", "category": "Strength", "thumbnail": "https://img.youtube.com/vi/1vRtoEQmPNY/mqdefault.jpg", "url": "https://www.youtube.com/embed/1vRtoEQmPNY"},
        {"id": "v5", "title": "Yoga for Flexibility & Stamina", "category": "Yoga", "thumbnail": "https://img.youtube.com/vi/sTANio_2E0Q/mqdefault.jpg", "url": "https://www.youtube.com/embed/sTANio_2E0Q"}
    ]
    return jsonify(videos), 200
