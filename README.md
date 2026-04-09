# 🥗 NutriAI - AI Fitness Platform & Diet Tracker

Welcome to **NutriAI**, a comprehensive, AI-powered fitness and diet tracking platform. Built with a modern tech stack encompassing a sleek React frontend and a robust Flask backend, this application offers specialized diet configurations, workout management, gamification of health tracking, and custom daily tasks to help users reach their health goals effectively.

---

## 🚀 Features

- **Personalized Diet Plans**: Select from tailored diet profiles (Maintenance, Weight Gain, Weight Loss).
- **Core Fitness Tracking**: Log meals, daily tasks, and completed workouts with interactive tracking.
- **AI-Powered Recommendations**: Utilize AI configurations to get tailored suggestions for health and nutrition routines.
- **Gamified Progress**: Keep users engaged with daily progress bars, achievements, and dynamic health status dashboards.
- **Secure Authentication**: Robust role-based user management, hashed passwords (Bcrypt), and JWT-based session security.

---

## 🛠️ Tech Stack & Library Explanations

This project makes use of several modern libraries and tools to provide a seamless full-stack experience. Below is an explanation of what each tool does in the context of this project.

### Frontend Libraries (`/client`)

The frontend is a Single Page Application (SPA) built to deliver a highly interactive user interface.

- **[React (v19)](https://react.dev/)**: The core UI library used for building interactive, component-based user interfaces.
- **[Vite](https://vitejs.dev/)**: The build tool and development server. It provides incredibly fast Hot Module Replacement (HMR) during development.
- **[Tailwind CSS (v4)](https://tailwindcss.com/)**: A utility-first CSS framework. It allows us to rapidly style the app directly within our React components without writing custom CSS files.
- **[React Router DOM (v7)](https://reactrouter.com/)**: Manages navigation routing in the application, allowing seamless transitions between the Dashboard, Workouts, Meals, and Auth pages without reloading the browser.
- **[Axios](https://axios-http.com/)**: A promise-based HTTP client used to make API requests (GET, POST, PUT, DELETE) from the frontend to our Flask backend.
- **[Recharts](https://recharts.org/)**: A composable charting library built on React components. We use this to generate visual graphs showing the user's progress, calorie intake, and workout frequencies.
- **[Lucide React](https://lucide.dev/)**: A beautifully consistent icon library used for buttons, navigation menus, and indicators throughout the user interface.
- **[Date-fns](https://date-fns.org/)**: A modern JavaScript date utility library, parsing and formatting dates across workout logs and meal tracking.

### Backend Libraries (`/server`)

The backend is built in Python to handle data effectively, provide robust routing, and securely manage users.

- **[Flask (v3.0)](https://flask.palletsprojects.com/)**: A lightweight WSGI web application framework for Python. It dynamically serves REST API routes to process requests from our React frontend.
- **[PyMongo](https://pymongo.readthedocs.io/)**: The official Python distribution for working with MongoDB. We use it to read and write user data, workouts, and meals to our NoSQL database.
- **[Flask-CORS](https://flask-cors.readthedocs.io/)**: Handles Cross-Origin Resource Sharing (CORS), securely allowing our frontend app (running on a different port) to communicate with the Flask API perfectly.
- **[Flask-JWT-Extended](https://flask-jwt-extended.readthedocs.io/)**: Provides JSON Web Token (JWT) management. When users log in, they receive a secure JWT that authenticates their future requests to protected routes.
- **[Flask-Bcrypt](https://flask-bcrypt.readthedocs.io/)**: An encryption library that hashes user passwords before saving them in the database, ensuring we never store plain-text passwords.
- **[Python-dotenv](https://saurabh-kumar.com/python-dotenv/)**: Reads our environment variables correctly from our `.env` configuration file to easily manage database URIs and JWT secrets.

---

## 📁 Project Architecture & Explanations

Here is a breakdown to help you understand the flow of the application structure:

```text
e:\health/
├── client/                 # 🌐 The React Frontend Application
│   ├── src/                # All React code lives here (Components, Views, Utils)
│   ├── package.json        # Lists all NPM packages/libraries mentioned above
│   └── vite.config.js      # Configuration for Vite bundler
│
├── server/                 # ⚙️ The Python Flask Backend API 
│   ├── routes/             # API Controllers (Divided by features)
│   │   ├── auth_routes.py  # (Login/Signup system)
│   │   ├── meal_routes.py  # (Adding/Removing food entries)
│   │   └── ...             # (Progress, User, Workouts, AI, etc.)
│   ├── db.py               # Establishes the PyMongo connection to the Database
│   ├── config.py           # Loads environment configurations safely
│   ├── app.py              # Main Entry Point: Registers all routes & starts the Flask server
│   └── requirements.txt    # Lists all Python Pip packages/libraries
│
└── README.md               # 📖 The file you are currently reading!
```

---

## ⚙️ How to Run & Setup the Project

Follow these exact steps to run all components of the system in your local environment.

### Prerequisites (What you need installed)
1. **Node.js** & **NPM**: Required to run the React App. [Download here](https://nodejs.org/)
2. **Python 3**: Required to run the Flask API Server. [Download here](https://www.python.org/downloads/)
3. **MongoDB**: You need a MongoDB instance to save data (either MongoDB Community Server locally or MongoDB Atlas). [Download here](https://www.mongodb.com/try/download/community)

---

### Step 1: Starting the Backend API (Server)

The backend must be running to process data.

1. **Open a terminal** and navigate into the `server` folder:
   ```bash
   cd server
   ```
2. **Create a Virtual Environment** (This isolates the Python libraries so they don't interfere with your system):
   ```bash
   python -m venv venv
   ```
3. **Activate the Virtual Environment**:
   - On **Windows**:
     ```bash
     venv\Scripts\activate
     ```
   - On **Mac/Linux**:
     ```bash
     source venv/bin/activate
     ```
4. **Install all required libraries**:
   ```bash
   pip install -r requirements.txt
   ```
5. **Configure Environment Variables**:
   Create a new file directly in the `server/` folder and name it EXACTLY `.env`. Add the following two lines of code into that file:
   ```env
   # mongodb url pointing to your database instance
   MONGO_URI=mongodb://localhost:27017/nutriai
   # a secure random string used to sign sessions
   JWT_SECRET_KEY=this_is_a_very_secret_key_change_in_production
   ```
6. **Run the Flask server**:
   ```bash
   python app.py
   ```
   > ✅ **Success Indicator**: You should see output in your terminal saying the server is running on `http://127.0.0.1:5000`. Leave this terminal tab open!

---

### Step 2: Starting the Frontend UI (Client)

Now we will start the user interface.

1. **Open a NEW terminal window/tab** (Keep the server terminal running from Step 1!).
2. **Navigate into the `client` folder**:
   ```bash
   cd client
   ```
3. **Download Node Packages / Libraries**:
   ```bash
   npm install
   ```
4. **Start up the Vite Development Server**:
   ```bash
   npm run dev
   ```
   > ✅ **Success Indicator**: You should see text in your terminal indicating Vite is ready and the project is accessible at `http://localhost:5173`. 

---

### Step 3: Access the Application

1. Open your web browser (Chrome, Edge, Firefox, etc.).
2. Go to **`http://localhost:5173`**.
3. You can now interact with the UI, create an account, log in, and all requests will be seamlessly handled by the local backend running on port 5000.

---

## 📜 License

This project is open-source and available under the [MIT License](LICENSE).
