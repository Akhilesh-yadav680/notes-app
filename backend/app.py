from flask import Flask, jsonify, request
from flask_cors import CORS
import uuid

app = Flask(__name__)
CORS(app)

notes = []

@app.route('/notes', methods=['GET'])
def get_notes():
    return jsonify(notes)

@app.route('/notes', methods=['POST'])
def create_note():
    data = request.json
    note = {
        'id': str(uuid.uuid4()),
        'title': data.get('title', ''),
        'body': data.get('body', '')
    }
    notes.append(note)
    return jsonify(note), 201

@app.route('/notes/<id>', methods=['PUT'])
def update_note(id):
    data = request.json
    for note in notes:
        if note['id'] == id:
            note['title'] = data.get('title', note['title'])
            note['body'] = data.get('body', note['body'])
            return jsonify(note)
    return jsonify({'error': 'Note not found'}), 404

@app.route('/notes/<id>', methods=['DELETE'])
def delete_note(id):
    global notes
    notes = [note for note in notes if note['id'] != id]
    return jsonify({'message': 'Deleted'})

@app.route('/notes/search', methods=['GET'])
def search_notes():
    keyword = request.args.get('q', '').lower()
    results = [
        note for note in notes
        if keyword in note['title'].lower() or keyword in note['body'].lower()
    ]
    return jsonify(results)

if __name__ == '__main__':
    app.run(debug=True, port=5000)