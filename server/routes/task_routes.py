from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from db import db
import datetime
from bson import ObjectId

task_bp = Blueprint('tasks', __name__)

@task_bp.route('/', methods=['POST'])
@jwt_required()
def add_task():
    user_id = get_jwt_identity()
    data = request.get_json()
    
    task = {
        "userId": user_id,
        "date": data.get('date', datetime.datetime.utcnow().strftime('%Y-%m-%d')),
        "title": data.get('title'),
        "completed": False,
        "type": data.get('type', 'general')
    }
    
    result = db.tasks.insert_one(task)
    return jsonify({"message": "Task added", "id": str(result.inserted_id)}), 201

@task_bp.route('/<date>', methods=['GET'])
@jwt_required()
def get_tasks_by_date(date):
    user_id = get_jwt_identity()
    tasks = list(db.tasks.find({"userId": user_id, "date": date}))
    for t in tasks: t['_id'] = str(t['_id'])
    return jsonify(tasks), 200

@task_bp.route('/<task_id>', methods=['PUT', 'DELETE'])
@jwt_required()
def manage_task(task_id):
    if request.method == 'DELETE':
        db.tasks.delete_one({"_id": ObjectId(task_id)})
        return jsonify({"message": "Deleted"}), 200
        
    data = request.get_json()
    db.tasks.update_one({"_id": ObjectId(task_id)}, {"$set": {"completed": data.get("completed", False)}})
    return jsonify({"message": "Updated"}), 200
