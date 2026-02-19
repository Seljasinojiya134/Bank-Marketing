from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import numpy as np
import pandas as pd

app = Flask(__name__)
CORS(app)

# Load model and scaler
model = pickle.load(open("model.pkl", "rb"))
scaler = pickle.load(open("scaler.pkl", "rb"))

# Define feature names to match training
FEATURE_NAMES = ["age", "balance", "duration", "campaign", "pdays", "previous"]

@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "Flask API is running 🚀",
        "endpoint": "/loan (POST)",
        "features": FEATURE_NAMES
    })

@app.route("/loan", methods=["POST"])
def predict():
    if not request.is_json:
        return jsonify({"error": "Request must be JSON"}), 400

    data = request.get_json()

    try:
        # Extract and validate features
        features = []
        for feature in FEATURE_NAMES:
            if feature not in data:
                return jsonify({"error": f"Missing feature: {feature}"}), 400
            features.append(float(data[feature]))

        # Handle pdays special case (-1 -> 999)
        if features[4] == -1:  # pdays is at index 4
            features[4] = 999

        # Create DataFrame with proper feature names
        features_df = pd.DataFrame([features], columns=FEATURE_NAMES)
        
        # Scale features
        features_scaled = scaler.transform(features_df)

        # Make prediction
        prediction = model.predict(features_scaled)[0]
        probability = model.predict_proba(features_scaled)[0][1]

        result = "YES (Will Subscribe)" if prediction == 1 else "NO (Will Not Subscribe)"

        return jsonify({
            "prediction": result,
            "confidence": round(probability * 100, 2),
            "probability": round(probability, 4)
        })

    except ValueError as e:
        return jsonify({"error": f"Invalid input values: {str(e)}"}), 400
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/data-ranges", methods=["GET"])
def data_ranges():
    """Return data ranges for validation"""
    return jsonify({
        "age": {"min": 18, "max": 95, "description": "Customer age"},
        "balance": {"min": -8019, "max": 102127, "description": "Average yearly balance in euros"},
        "duration": {"min": 0, "max": 4918, "description": "Last contact duration in seconds"},
        "campaign": {"min": 1, "max": 63, "description": "Number of contacts in this campaign"},
        "pdays": {"min": -1, "max": 871, "description": "Days since last contact (-1 = never contacted)"},
        "previous": {"min": 0, "max": 58, "description": "Number of contacts before this campaign"}
    })

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True, use_reloader=False)
