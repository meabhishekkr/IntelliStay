from flask import Flask, request, jsonify
from pymongo import MongoClient
from bson import ObjectId, errors as bson_errors
from collections import Counter
from dotenv import load_dotenv
import os
from flask_cors import CORS
import jwt  # PyJWT for decoding the JWT token
from flask_jwt_extended import JWTManager, jwt_required, get_jwt_identity

# Load environment variables
load_dotenv()

# Configuration
MONGO_URI = os.getenv('MONGO_URI')
JWT_SECRET_KEY = os.getenv('JWT_SECRET_KEY')  # Your secret key for JWT
app = Flask(__name__)
client = MongoClient(MONGO_URI)
db = client.get_database('IntelliStay')  # Adjust if your DB name is different

# Set up Flask-JWT-Extended
# app.config['JWT_SECRET_KEY'] = os.getenv('JWT_SECRET_KEY')  # Secret key for signing the JWT
# jwt_manager = JWTManager(app)

# Enable CORS
CORS(app, resources={r"/recommend": {"origins": "*"}}, supports_credentials=True)

# Protected route
@app.route('/recommend', methods=['POST'])
# @jwt_required()  # This decorator ensures the user is authenticated before accessing the endpoint
def recommend():
    try:
        # Get the userId from the JWT
        # current_user = get_jwt_identity()  # This extracts the 'id' or 'userId' from the JWT token
        # user_id = current_user['id']
        user_id = request.json.get("userId")
        print("Received userId:", user_id)

        # Validate ObjectId
        try:
            # user_obj_id = ObjectId(user_id)
            user_obj_id = ObjectId(user_id);
        except bson_errors.InvalidId:
            print("Invalid ObjectId:", user_id)
            return jsonify({"recommendations": []}), 400

        # Fetch user bookings
        bookings = list(db.bookings.find({"userId": user_obj_id}))
        hotels = {str(h['_id']): h for h in db.hotels.find()}

        

        if not bookings:
            print("No bookings found for user.")
            return jsonify({"recommendations": []})

        # Filter bookings with valid hotel references
        filtered_bookings = [b for b in bookings if str(b["hotelId"]) in hotels]
        if not filtered_bookings:
            print("No valid hotel bookings found.")
            return jsonify({"recommendations": []})

        # Determine user preferences
        city_counter = Counter([hotels[str(b["hotelId"])]["location"] for b in filtered_bookings])
        preferred_city = city_counter.most_common(1)[0][0]

        avg_spend = sum(b["totalAmount"] for b in filtered_bookings) / len(filtered_bookings)
        price_range = (avg_spend - 1000, avg_spend + 1000)

        type_counter = Counter([hotels[str(b["hotelId"])]["type"] for b in filtered_bookings])
        preferred_type = type_counter.most_common(1)[0][0]

        # Build recommendations
        recommendations = []
        for h in hotels.values():
            if (h["location"] == preferred_city and
                h["type"] == preferred_type and
                price_range[0] <= h["price"] <= price_range[1]):
                recommendations.append(str(h["_id"]))

        print(f"Recommendations for user {user_id}: {recommendations}")
        return jsonify({"recommendations": recommendations})

    except Exception as e:
        print("Unexpected error:", str(e))
        return jsonify({"message": "Internal server error"}), 500

if __name__ == '__main__':
    app.run(port=5001)





# from flask import Flask, request, jsonify
# from pymongo import MongoClient
# from bson import ObjectId
# import pandas as pd
# from sklearn.decomposition import TruncatedSVD
# from flask_cors import CORS
# from collections import defaultdict
# import os
# from dotenv import load_dotenv

# load_dotenv()
# app = Flask(__name__)
# CORS(app)

# client = MongoClient(os.getenv("MONGO_URI"))
# db = client["IntelliStay"]

# @app.route('/recommend', methods=['POST'])
# def recommend():
#     try:
#         user_id = request.json.get("userId")
#         user_obj_id = ObjectId(user_id)

#         bookings = list(db.bookings.find({"userId": user_obj_id, "cancelled": {"$ne": True}}))
#         if not bookings:
#             return jsonify({"recommendations": []})

#         # Step 1: Collect all bookings
#         all_bookings = list(db.bookings.find({"cancelled": {"$ne": True}}))
#         if not all_bookings:
#             return jsonify({"recommendations": []})

#         # Step 2: Build user-item matrix
#         data = []
#         for b in all_bookings:
#             uid = str(b["userId"])
#             hid = str(b["hotelId"])
#             amt = b.get("totalAmount", 1)
#             data.append((uid, hid, amt))

#         df = pd.DataFrame(data, columns=["user", "hotel", "amount"])
#         user_hotel_matrix = df.pivot_table(index="user", columns="hotel", values="amount", fill_value=0)

#         # Step 3: Fit Truncated SVD
#         if user_hotel_matrix.shape[1] < 2:
#             return jsonify({"recommendations": []})

#         n_components = min(5, user_hotel_matrix.shape[1] - 1)
#         svd = TruncatedSVD(n_components=n_components)
#         latent_matrix = svd.fit_transform(user_hotel_matrix)

#         # Step 4: Get predicted ratings
#         predicted_ratings = latent_matrix @ svd.components_

#         # Step 5: Recommend hotels
#         user_idx = user_hotel_matrix.index.tolist().index(str(user_obj_id))
#         hotel_ids = user_hotel_matrix.columns.tolist()
#         user_ratings = list(enumerate(predicted_ratings[user_idx]))
#         user_ratings.sort(key=lambda x: x[1], reverse=True)

#         already_booked = set(df[df['user'] == str(user_obj_id)]['hotel'])

#         recommendations = []
#         for idx, _ in user_ratings:
#             hid = hotel_ids[idx]
#             if hid not in already_booked:
#                 recommendations.append(hid)
#             if len(recommendations) >= 5:
#                 break

#         return jsonify({"recommendations": recommendations})
    
#     except Exception as e:
#         print("Recommendation error:", e)
#         return jsonify({"message": "Internal server error"}), 500

# if __name__ == '__main__':
#     app.run(port=5001)

