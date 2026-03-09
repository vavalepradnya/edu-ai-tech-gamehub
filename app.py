from flask import Flask, send_from_directory
import os

app = Flask(__name__)

# Serve the static files from the root directory
@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/<path:path>')
def static_files(path):
    return send_from_directory('.', path)

if __name__ == '__main__':
    print("EduAiTechGameHub is running at http://127.0.0.1:5000")
    app.run(debug=True)
