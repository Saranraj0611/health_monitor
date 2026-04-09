from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from db import db
from bson import ObjectId
import datetime

user_bp = Blueprint('user', __name__)

def calculate_xp_and_level(user_id):
    meal_count = db.meals.count_documents({"userId": user_id})
    workout_count = db.workouts.count_documents({"userId": user_id})
    
    total_xp = (meal_count * 50) + (workout_count * 100)
    level = (total_xp // 500) + 1
    xp_in_current_level = total_xp % 500
    
    return {"level": level, "total_xp": total_xp, "xp_progress": xp_in_current_level, "xp_next_level": 500}

@user_bp.route('/profile', methods=['PUT'])
@jwt_required()
def update_profile():
    user_id = get_jwt_identity()
    data = request.get_json()
    
    update_data = {}
    if 'age' in data: update_data['age'] = data['age']
    if 'weight' in data: update_data['weight'] = data['weight']
    if 'height' in data: update_data['height'] = data['height']
    if 'goal' in data: update_data['goal'] = data['goal']
    
    if 'goal' in data or 'weight' in data:
        base = 2000
        goal = data.get('goal', 'Maintain')
        if goal == 'Weight Loss': base -= 500
        elif goal == 'Weight Gain': base += 500
        update_data['daily_calorie_target'] = base
        
    db.users.update_one({"_id": ObjectId(user_id)}, {"$set": update_data})
    
    return jsonify({"message": "Profile updated successfully", "updatedTarget": update_data.get('daily_calorie_target')}), 200

@user_bp.route('/level', methods=['GET'])
@jwt_required()
def get_user_level():
    user_id = get_jwt_identity()
    stats = calculate_xp_and_level(user_id)
    return jsonify(stats), 200

@user_bp.route('/status', methods=['GET'])
@jwt_required()
def get_health_status():
    user_id = get_jwt_identity()
    today = datetime.datetime.utcnow().strftime('%Y-%m-%d')
    
    # Calculate health status based on meals and water of today
    user = db.users.find_one({"_id": ObjectId(user_id)})
    daily_target = user.get('daily_calorie_target', 2000)
    
    meals_today = list(db.meals.find({"userId": user_id, "date": today}))
    consumed_cals = sum(m.get('totalCalories', 0) for m in meals_today)
    
    progress = db.progress.find_one({"userId": user_id, "date": today})
    water_drunk = progress.get('waterIntake', 0) if progress else 0
    
    status = "Low"
    score = 0
    
    # Score logic
    if consumed_cals >= daily_target * 0.75: score += 1
    if consumed_cals > daily_target * 1.1: score -= 1 # Overeating
    if water_drunk >= 6: score += 2
    elif water_drunk >= 4: score += 1
    
    if score >= 3: status = "Good"
    elif score >= 1: status = "Medium"
    else: status = "Low"
        
    return jsonify({
        "status": status,
        "score": score,
        "calories": consumed_cals,
        "water": water_drunk
    }), 200
