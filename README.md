# VectorShift Frontend Pipeline Editor

This repository contains the frontend implementation for the VectorShift technical assessment. It is a React-based visual pipeline editor for creating node-based workflows and connecting data/input/output nodes interactively.

## Features

- Drag-and-drop node components to create pipelines.
- Configurable input, output, LLM, text, and custom nodes using a shared abstraction.
- Auto-resizing text nodes with dynamic variable detection and handles.
- Visual connection of nodes with reactflow library.
- Styled UI with a clean and user-friendly design.
- Submit pipeline data to a FastAPI backend for parsing and DAG detection.

## Project Structure

- `frontend/` – React application source code.
  - `src/nodes/` – Contains node components including generic abstraction and custom nodes.
  - `src/` – Contains UI, toolbar, submit button, and state management with Zustand.
- `backend/` – FastAPI backend for pipeline validation.

## Installation & Running

### Frontend

cd frontend
npm install
npm start

text

### Backend

cd backend
pip install -r requirements.txt
uvicorn main:app --reload

text

## Usage

1. Run both frontend and backend services.
2. Drag nodes from the toolbar onto the canvas.
3. Connect nodes by dragging handles to create a workflow graph.
4. Configure node parameters in the node UI.
5. Click "Submit" to validate the pipeline via backend and see results.

## Technologies

- React 18 with reactflow for graph visualization.
- Zustand for centralized state management.
- FastAPI backend for pipeline processing.
- JavaScript ES6+, modern styling with CSS.

## Future Improvements

- Add pipeline saving & loading functionality.
- Improve node input validation.
- Add authentication & user management.
- Enhance UI responsiveness and accessibility.

## Author

Aman Kumar  
[GitHub profile](https://github.com/AmanKumar1710)

---