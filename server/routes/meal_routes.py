from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from db import db
import datetime
from bson import ObjectId

meal_bp = Blueprint('meals', __name__)

@meal_bp.route('/', methods=['POST'])
@jwt_required()
def add_meal():
    user_id = get_jwt_identity()
    data = request.get_json()
    
    date_str = data.get('date', datetime.datetime.utcnow().strftime('%Y-%m-%d'))
    meal_type = data.get('mealType')
    food_items = data.get('foodItems', [])
    
    total_calories = sum(item.get('calories', 0) for item in food_items)
    
    meal = {
        "userId": user_id,
        "date": date_str,
        "mealType": meal_type,
        "foodItems": food_items,
        "totalCalories": total_calories
    }
    
    db.meals.insert_one(meal)
    return jsonify({"message": "Meal added", "totalCalories": total_calories}), 201

@meal_bp.route('/<date>', methods=['GET'])
@jwt_required()
def get_meals_by_date(date):
    user_id = get_jwt_identity()
    meals = list(db.meals.find({"userId": user_id, "date": date}))
    for meal in meals:
        meal['_id'] = str(meal['_id'])
    return jsonify(meals), 200

@meal_bp.route('/<meal_id>', methods=['DELETE'])
@jwt_required()
def delete_meal(meal_id):
    db.meals.delete_one({"_id": ObjectId(meal_id)})
    return jsonify({"message": "Meal deleted"}), 200

@meal_bp.route('/database', methods=['GET'])
@jwt_required()
def get_food_database():
    # 54 Base items spanning global formats + Indian formats
    foods = [
        {"id": 1, "name": "Apple", "calories": 95, "protein": 0.5, "carbs": 25, "fats": 0.3},
        {"id": 2, "name": "Dosa", "calories": 133, "protein": 3.9, "carbs": 29, "fats": 3.7},
        {"id": 3, "name": "Idli", "calories": 39, "protein": 1.2, "carbs": 8, "fats": 0.1},
        {"id": 4, "name": "Chapathi", "calories": 104, "protein": 3.1, "carbs": 22.2, "fats": 0.4},
        {"id": 5, "name": "White Rice (1 cup)", "calories": 205, "protein": 4.3, "carbs": 44.5, "fats": 0.4},
        {"id": 6, "name": "Chicken Curry", "calories": 250, "protein": 22, "carbs": 8, "fats": 14},
        {"id": 7, "name": "Paneer Tikka", "calories": 260, "protein": 18, "carbs": 12, "fats": 16},
        {"id": 8, "name": "Banana", "calories": 105, "protein": 1.3, "carbs": 27, "fats": 0.3},
        {"id": 9, "name": "Boiled Egg", "calories": 78, "protein": 6.3, "carbs": 0.6, "fats": 5.3},
        {"id": 10, "name": "Mixed Salad", "calories": 50, "protein": 2, "carbs": 10, "fats": 0.5},
        {"id": 11, "name": "Oatmeal (1 cup)", "calories": 158, "protein": 6, "carbs": 27, "fats": 3.2},
        {"id": 12, "name": "Grilled Chicken Breast (100g)", "calories": 165, "protein": 31, "carbs": 0, "fats": 3.6},
        {"id": 13, "name": "Salmon (100g)", "calories": 208, "protein": 20, "carbs": 0, "fats": 13},
        {"id": 14, "name": "Almonds (1 oz)", "calories": 164, "protein": 6, "carbs": 6, "fats": 14},
        {"id": 15, "name": "Peanut Butter (1 tbsp)", "calories": 94, "protein": 4, "carbs": 3, "fats": 8},
        {"id": 16, "name": "Whole Milk (1 cup)", "calories": 149, "protein": 8, "carbs": 12, "fats": 8},
        {"id": 17, "name": "Orange", "calories": 62, "protein": 1.2, "carbs": 15.4, "fats": 0.2},
        {"id": 18, "name": "Grapes (1 cup)", "calories": 104, "protein": 1.1, "carbs": 27.3, "fats": 0.2},
        {"id": 19, "name": "Broccoli (1 cup)", "calories": 55, "protein": 3.7, "carbs": 11.2, "fats": 0.6},
        {"id": 20, "name": "Carrot", "calories": 25, "protein": 0.6, "carbs": 6, "fats": 0.1},
        {"id": 21, "name": "Potato (Boiled)", "calories": 130, "protein": 3, "carbs": 30, "fats": 0.2},
        {"id": 22, "name": "Tomato", "calories": 22, "protein": 1.1, "carbs": 4.8, "fats": 0.2},
        {"id": 23, "name": "Onion", "calories": 44, "protein": 1.2, "carbs": 10.1, "fats": 0.1},
        {"id": 24, "name": "Avocado (Half)", "calories": 160, "protein": 2, "carbs": 8, "fats": 15},
        {"id": 25, "name": "Spinach (1 cup)", "calories": 7, "protein": 0.9, "carbs": 1.1, "fats": 0.1},
        {"id": 26, "name": "Lentils (1 cup)", "calories": 230, "protein": 18, "carbs": 40, "fats": 0.8},
        {"id": 27, "name": "Chickpeas (1 cup)", "calories": 269, "protein": 14.5, "carbs": 45, "fats": 4.2},
        {"id": 28, "name": "Tofu (100g)", "calories": 144, "protein": 15.8, "carbs": 2.8, "fats": 8.7},
        {"id": 29, "name": "Greek Yogurt (1 cup)", "calories": 100, "protein": 10, "carbs": 4, "fats": 0.4},
        {"id": 30, "name": "Cheese Slice", "calories": 113, "protein": 7, "carbs": 0.4, "fats": 9},
        {"id": 31, "name": "Butter (1 tbsp)", "calories": 102, "protein": 0.1, "carbs": 0, "fats": 11.5},
        {"id": 32, "name": "Olive Oil (1 tbsp)", "calories": 119, "protein": 0, "carbs": 0, "fats": 13.5},
        {"id": 33, "name": "Honey (1 tbsp)", "calories": 64, "protein": 0.1, "carbs": 17.3, "fats": 0},
        {"id": 34, "name": "Sugar (1 tbsp)", "calories": 48, "protein": 0, "carbs": 12.6, "fats": 0},
        {"id": 35, "name": "Brown Bread (1 slice)", "calories": 73, "protein": 3.4, "carbs": 13.7, "fats": 0.9},
        {"id": 36, "name": "White Bread (1 slice)", "calories": 66, "protein": 1.9, "carbs": 12.7, "fats": 0.8},
        {"id": 37, "name": "Pasta (1 cup cooked)", "calories": 220, "protein": 8.1, "carbs": 43, "fats": 1.3},
        {"id": 38, "name": "Noodles (1 cup cooked)", "calories": 219, "protein": 7.3, "carbs": 40.2, "fats": 3.3},
        {"id": 39, "name": "Pizza Slice (Cheese)", "calories": 285, "protein": 12, "carbs": 36, "fats": 10},
        {"id": 40, "name": "Burger (Beef)", "calories": 354, "protein": 20, "carbs": 30, "fats": 17},
        {"id": 41, "name": "French Fries (Medium)", "calories": 365, "protein": 4, "carbs": 48, "fats": 17},
        {"id": 42, "name": "Ice Cream (1 scoop)", "calories": 137, "protein": 2.3, "carbs": 15.6, "fats": 7.3},
        {"id": 43, "name": "Chocolate (1 oz)", "calories": 155, "protein": 1.4, "carbs": 17, "fats": 9},
        {"id": 44, "name": "Coffee (Black, 1 cup)", "calories": 2, "protein": 0.3, "carbs": 0, "fats": 0},
        {"id": 45, "name": "Tea (Green, 1 cup)", "calories": 2, "protein": 0.2, "carbs": 0, "fats": 0},
        {"id": 46, "name": "Soda (Cola, 1 can)", "calories": 138, "protein": 0, "carbs": 35, "fats": 0},
        {"id": 47, "name": "Orange Juice (1 cup)", "calories": 112, "protein": 1.7, "carbs": 25.8, "fats": 0.5},
        {"id": 48, "name": "Apple Juice (1 cup)", "calories": 114, "protein": 0.2, "carbs": 28, "fats": 0.3},
        {"id": 49, "name": "Beer (1 can)", "calories": 153, "protein": 1.6, "carbs": 12.6, "fats": 0},
        {"id": 50, "name": "Wine (Red, 1 glass)", "calories": 125, "protein": 0.1, "carbs": 3.8, "fats": 0},
        {"id": 51, "name": "Samosa", "calories": 262, "protein": 3.5, "carbs": 24, "fats": 17},
        {"id": 52, "name": "Paratha", "calories": 250, "protein": 5, "carbs": 35, "fats": 10},
        {"id": 53, "name": "Puri", "calories": 141, "protein": 2.5, "carbs": 16, "fats": 7},
        {"id": 54, "name": "Vada", "calories": 90, "protein": 2, "carbs": 12, "fats": 4}
    ]
    
    # Append custom foods from db
    try:
        user_id = get_jwt_identity()
        custom = list(db.custom_foods.find({"userId": user_id}))
        for c in custom:
            c['id'] = str(c['_id'])
            del c['_id']
            del c['userId']
            foods.append(c)
    except Exception:
        pass # In case not logged in context is possible
        
    return jsonify(foods), 200

@meal_bp.route('/custom', methods=['POST'])
@jwt_required()
def add_custom_food():
    user_id = get_jwt_identity()
    data = request.get_json()
    food = {
        "userId": user_id,
        "name": data.get('name'),
        "calories": data.get('calories', 0),
        "protein": data.get('protein', 0),
        "carbs": data.get('carbs', 0),
        "fats": data.get('fats', 0),
    }
    db.custom_foods.insert_one(food)
    return jsonify({"message": "Custom food added"}), 201
