from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from db import db
import datetime

progress_bp = Blueprint('progress', __name__)

@progress_bp.route('/', methods=['POST'])
@jwt_required()
def log_progress():
    user_id = get_jwt_identity()
    data = request.get_json()
    
    date_str = data.get('date', datetime.datetime.utcnow().strftime('%Y-%m-%d'))
    weight = data.get('weight')
    water_intake = data.get('waterIntake')
    
    log = {
        "userId": user_id,
        "date": date_str,
        "weight": weight,
        "waterIntake": water_intake
    }
    
    # Remove nulls
    log = {k: v for k, v in log.items() if v is not None}
    
    db.progress.update_one(
        {"userId": user_id, "date": date_str},
        {"$set": log},
        upsert=True
    )
    return jsonify({"message": "Progress logged successfully"}), 200

@progress_bp.route('/', methods=['GET'])
@jwt_required()
def get_progress():
    user_id = get_jwt_identity()
    logs = list(db.progress.find({"userId": user_id}).sort("date", 1))
    
    for log in logs:
        log['_id'] = str(log['_id'])
        
    return jsonify(logs), 200
