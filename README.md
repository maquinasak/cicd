# Flask Greeting App

This project is a simple Flask application that provides an API to return a greeting message based on a name passed as a GET parameter. It also includes an HTML front-end that allows users to input their name and see the greeting.

## Project Structure

```
flask-greeting-app
├── static
│   └── script.js
├── templates
│   └── index.html
├── app.py
├── requirements.txt
└── README.md
```

## Setup Instructions

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd flask-greeting-app
   ```

2. **Create a virtual environment** (optional but recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows use `venv\Scripts\activate`
   ```

3. **Install the required packages**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Run the application**:
   ```bash
   python app.py
   ```

5. **Access the application**:
   Open your web browser and go to `http://127.0.0.1:5000`.

## API Endpoint

- **GET /greet?name=<name>**: Returns a greeting message for the provided name.

## License

This project is licensed under the MIT License.