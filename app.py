from flask import Flask, Response, request, jsonify, session
from flask_mysqldb import MySQL
from flask_cors import CORS  # Darouriya l-React
import MySQLdb.cursors
import pandas as pd
import numpy as np
import pickle
import os
import csv
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score


app = Flask(__name__)
CORS(app, resources={
    r"/api/*": {
        "origins": ["http://localhost:5173"],  # React origin ديالك
        "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        "allow_headers": ["Content-Type", "Authorization"]
    }
})

app.secret_key = 'your secret key'

# Configuration DB
app.config['MYSQL_HOST'] = '127.0.0.1'
app.config['MYSQL_USER'] = 'root'
app.config['MYSQL_PASSWORD'] = ''
app.config['MYSQL_DB'] = 'register'
app.config['MYSQL_PORT'] = 3307

mysql = MySQL(app)

# Chargement dyal l-model (khass l-fichiyat ykouno kynin)
try:
    loaded_model = pickle.load(open("modele.pkl", 'rb'))
except:
    loaded_model = None

# --- API ROUTES ---

@app.route('/api/register', methods=['POST'])
def register():
    data = request.json
    nom = data.get('nom')
    prenom = data.get('prenom')
    email = data.get('email')
    password = data.get('password')

    cur = mysql.connection.cursor(MySQLdb.cursors.DictCursor)
    cur.execute('SELECT * FROM tab WHERE email = % s', (email, ))
    account = cur.fetchone()

    if account:
        return jsonify({"error": "Email existe déjà!"}), 400
    else:
        cur.execute("INSERT INTO tab(nom,prenom,email,password) VALUES(%s,%s,%s,%s)",(nom,prenom,email,password))
        mysql.connection.commit()
        return jsonify({"message": "Compte créé avec succès!"}), 201

@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    email = data.get('email')
    password = data.get('password')

    cur = mysql.connection.cursor(MySQLdb.cursors.DictCursor)
    cur.execute('SELECT * FROM tab WHERE email = % s AND password = % s', (email, password, ))
    record = cur.fetchone()

    if record:
        session['loggedin'] = True
        return jsonify({
            "status": "success",
            "user": {"nom": record['nom'], "prenom": record['prenom'], "email": record['email']}
        }), 200
    else:
        return jsonify({"status": "error", "message": "Email ou mot de passe erroné"}), 401

@app.route('/api/predict', methods=['POST'])
def predict():
    try:
        data = request.json
        # Kan-jibo l-data mn React
        feature_list = [
            int(data['Nitrogen']),
            int(data['Phosporus']),
            int(data['Potassium']),
            float(data['Temperature']),
            float(data['Humidity']),
            float(data['pH']),
            float(data['Rainfall'])
        ]
        
        single_pred = np.array(feature_list).reshape(1, -1)
        prediction = loaded_model.predict(single_pred)[0]

        crop_dict = {1: "Rice", 2: "Maize", 3: "Jute", 4: "Cotton", 5: "Coconut", 6: "Papaya", 7: "Orange",
                     8: "Apple", 9: "Muskmelon", 10: "Watermelon", 11: "Grapes", 12: "Mango", 13: "Banana",
                     14: "Pomegranate", 15: "Lentil", 16: "Blackgram", 17: "Mungbean", 18: "Mothbeans",
                     19: "Pigeonpeas", 20: "Kidneybeans", 21: "Chickpea", 22: "Coffee"}

        crop = crop_dict.get(prediction, str(prediction).capitalize())
        return jsonify({"prediction": f"{crop} est la meilleure culture à cultiver ici"}), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 400

# ... (Koulchi l-code li l-foq khlih kima hwa)

@app.route('/api/show-csv', methods=['GET'])
def show_csv():
    # ... (code show_csv)
    pass

# --- JIBI HAD L-ROUTE HNA (QBEL APP.RUN) ---
@app.route('/api/upload', methods=['POST'])
def upload_and_train():
    global loaded_model
    if 'file' not in request.files:
        return jsonify({"message": "No file"}), 400
    
    file = request.files['file']
    file.save("user_data.csv")
    
    try:
        data = pd.read_csv("user_data.csv")
        if 'label' not in data.columns:
            return jsonify({"message": "CSV khasso ikon fih column 'label'"}), 400
            
        X = data.drop('label', axis=1)
        y = data['label']
        
        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)
        clf = RandomForestClassifier(n_estimators=100)
        clf.fit(X_train, y_train)
        
        pickle.dump(clf, open("modele.pkl", 'wb'))
        loaded_model = clf 
        
        return jsonify({"message": "Modèle créé et sauvegardé avec succès!"}),200
    except Exception as e:
        return jsonify({"message": f"Erreur: {str(e)}"}), 500

# --- HADA KHESSO Y-KOUN HOWA L-AKHIR F L-FICHIE ---
if __name__ == '__main__':
    app.run(host='localhost', port=2800, debug=True)