# AI-Based Text Summarization Platform

A full-stack web application designed to automatically summarize long textual content and PDF files using the powerful Google Gemini AI model.

## Features
- **Text Summarization:** Paste long texts and get concise, meaningful insights.
- **PDF Summarization:** Upload PDF documents and extract summaries automatically.
- **Modern UI:** Vibrant, dynamic, and responsive interface using Next.js and Tailwind CSS.
- **Fast Backend:** Python FastAPI for robust and performant file processing.

## Technology Stack
- **Frontend:** Next.js (React), Tailwind CSS
- **Backend:** Python FastAPI, Uvicorn
- **AI Integration:** Google GenAI (`gemini-2.5-flash`)
- **PDF Extraction:** `pypdf`

## Setup Instructions

### 1. Backend Setup

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment and activate it:
   ```bash
   python -m venv venv
   # On Windows:
   .\venv\Scripts\activate
   # On macOS/Linux:
   source venv/bin/activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Add your API Key:
   Open `backend/.env` and replace `your_gemini_api_key_here` with your actual Google Gemini API key.

5. Run the backend server:
   ```bash
   uvicorn main:app --reload
   ```
   The backend will run on `http://localhost:8000`.

### 2. Frontend Setup

1. Open a new terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```

2. Install dependencies (if not already installed):
   ```bash
   npm install
   ```

3. Start the Next.js development server:
   ```bash
   npm run dev
   ```
   The frontend will run on `http://localhost:3000`.

## Usage
- Open `http://localhost:3000` in your browser.
- Select either "Text Input" to paste text or "PDF Upload" to choose a PDF file.
- Click "Generate Summary" and wait for the AI to process your request.
