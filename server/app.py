from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from flask_bcrypt import Bcrypt
from config import Config

bcrypt = Bcrypt()
jwt = JWTManager()

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    CORS(app)
    bcrypt.init_app(app)
    jwt.init_app(app)

    # Register blueprints
    from routes.auth_routes import auth_bp
    from routes.meal_routes import meal_bp
    from routes.progress_routes import progress_bp
    from routes.ai_routes import ai_bp
    from routes.user_routes import user_bp
    from routes.workout_routes import workout_bp
    from routes.task_routes import task_bp

    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(meal_bp, url_prefix='/api/meals')
    app.register_blueprint(progress_bp, url_prefix='/api/progress')
    app.register_blueprint(ai_bp, url_prefix='/api/ai')
    app.register_blueprint(user_bp, url_prefix='/api/user')
    app.register_blueprint(workout_bp, url_prefix='/api/workouts')
    app.register_blueprint(task_bp, url_prefix='/api/tasks')

    @app.route("/")
    def home():
        return {"message": "Diet Tracker API is running."}

    return app

if __name__ == "__main__":
    app = create_app()
    app.run(debug=True, port=5000)
