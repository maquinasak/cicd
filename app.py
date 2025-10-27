from flask import Flask, request, jsonify, render_template

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/greet', methods=['GET'])
def greet():
    name = request.args.get('name', 'World')
    greeting = f'Hello, {name}!'
    return jsonify({'greeting': greeting})

if __name__ == '__main__':
    app.run(debug=True)