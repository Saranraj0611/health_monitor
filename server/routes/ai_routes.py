from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
import random

ai_bp = Blueprint('ai', __name__)

@ai_bp.route('/recognize', methods=['POST'])
@jwt_required()
def recognize_food():
    # Mocking image detection
    if 'image' not in request.files:
        return jsonify({"message": "No image uploaded"}), 400
        
    mock_foods = [
        {"name": "Apple", "calories": 95, "protein": 0.5, "carbs": 25, "fats": 0.3},
        {"name": "Dosa", "calories": 133, "protein": 3.9, "carbs": 29, "fats": 3.7},
        {"name": "Idli", "calories": 39, "protein": 1.2, "carbs": 8, "fats": 0.1},
        {"name": "Pizza Slice", "calories": 285, "protein": 12, "carbs": 36, "fats": 10}
    ]
    detected = random.choice(mock_foods)
    return jsonify({"detectedFood": detected}), 200

@ai_bp.route('/analyze-text', methods=['POST'])
@jwt_required()
def analyze_custom_food():
    data = request.get_json()
    text = data.get('text', '')
    
    # Simple mock parsing based on text content
    calories = random.randint(100, 600)
    return jsonify({
        "interpreted_text": text,
        "totalCalories": calories,
        "breakdown": {
            "protein": round(calories * 0.15 / 4, 1),
            "carbs": round(calories * 0.55 / 4, 1),
            "fats": round(calories * 0.30 / 9, 1)
        }
    }), 200
