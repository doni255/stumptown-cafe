# Stumptown Cafe Backend

FastAPI backend for the Stumptown Cafe application.

## Setup

1. Create and activate virtual environment:
```bash
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

## Running the server

```bash
source venv/bin/activate  # Activate virtual environment
python main.py
```

The API will be available at `http://localhost:8000`

- API docs: `http://localhost:8000/docs` (Swagger UI)
- Alternative docs: `http://localhost:8000/redoc` (ReDoc)

## Project Structure

```
backend/
├── main.py              # FastAPI application entry point
├── config.py            # Configuration and settings
├── requirements.txt     # Python dependencies
├── .env.example         # Example environment variables
├── venv/                # Virtual environment (do not commit)
└── README.md            # This file
```

## Development

- The API automatically reloads on code changes
- CORS is enabled for local frontend development
- Check `/health` endpoint for API status
