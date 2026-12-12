# ScopeSignal
### From unclear requests to clear project agreements.

**ScopeSignal** is an AI-powered requirements analysis platform that transforms unstructured client project requests into structured, evidence-linked project briefs.

It helps developers and project teams understand exactly what a client has requested, identify ambiguities, discover missing information and prepare clarification questions before development begins.

**Live Application:** https://scope-signal-psi.vercel.app/  
**Backend API:** https://scopesignal-api.onrender.com/  
**API Documentation:** https://scopesignal-api.onrender.com/docs

---

## The Problem

Client project requests are often communicated through informal messages, emails or conversations. These requests may contain vague expectations, incomplete specifications and unclear deliverables.

Starting development without resolving these uncertainties can lead to scope creep, misunderstandings, delays and disagreements.

## Our Solution

ScopeSignal introduces a structured requirements analysis workflow that separates client requests into three categories:

- **Confirmed:** Requirements explicitly stated by the client, supported by evidence from the original request.
- **Unclear:** Requirements mentioned by the client that need further clarification.
- **Missing:** Important project information that has not been provided.

It then generates deliverables, client clarification questions and an editable project brief.

## Key Features

### 1. AI-powered Requirements Analysis
Convert natural-language project requests into structured requirements using an AI language model.

### 2. Evidence-linked Requirements
Each confirmed or unclear requirement is linked to the exact original text that supports its classification.

### 3. Uncertainty Identification
Separate vague requirements from information that has not been provided, helping prevent assumptions from becoming confirmed scope.

### 4. Deliverables Checklist
Review identified deliverables through an interactive checklist.

### 5. Client Clarification Questions
Generate relevant questions that help resolve uncertainties before development begins.

### 6. Editable Project Brief
Review, modify and copy the generated project brief before sharing it with stakeholders.

### 7. Copy and Export-friendly Outputs
Copy the complete analysis, clarification questions and final edited brief for further use.

---

## How It Works

1. **Input:** Paste the original client project request.
2. **Analyse:** The AI processes the request and extracts requirements.
3. **Classify:** Requirements are separated into Confirmed, Unclear and Missing.
4. **Trace:** Findings are linked to supporting text from the original request wherever applicable.
5. **Clarify:** Relevant questions and deliverables are generated.
6. **Prepare:** Review and edit the generated project brief.

---

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React |
| Build Tool | Vite |
| Styling | CSS |
| Backend | Python, FastAPI |
| AI Integration | Adaption AI API |
| AI Model | GLM-5.3-Flash |
| Data Validation | Pydantic |
| HTTP Requests | Python Requests |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |
| Version Control | Git and GitHub |

## System Architecture

```text
              USER
                |
                v
       React + Vite Frontend
             (Vercel)
                |
                | POST /api/analyze
                v
        FastAPI Backend
             (Render)
                |
                v
          Pydantic Validation
                |
                v
           Adaption AI
                |
                v
          GLM-5.3-Flash
                |
                v
       Structured JSON Response
                |
                v
        React Results Interface
```

## Project Structure

```text
ScopeSignal/
|
|-- Backend/
|   |-- app/
|   |   |-- main.py
|   |
|   |-- requirements.txt
|   |-- test_adaption.py
|   |-- test_ai.py
|
|-- Frontend/
|   |-- public/
|   |-- src/
|   |   |-- assets/
|   |   |-- App.jsx
|   |   |-- App.css
|   |   |-- index.css
|   |   |-- main.jsx
|   |
|   |-- package.json
|   |-- package-lock.json
|
|-- .gitignore
```

## Local Setup

### Prerequisites

- Python 3.10 or later
- Node.js and npm
- An Adaption AI API key

### 1. Clone the repository

```bash
git clone https://github.com/michaelongo/ScopeSignal.git
cd ScopeSignal
```

### 2. Configure the backend

Create a `.env` file in the project root:

```env
ADAPTION_API_KEY=your_api_key_here
```

Create and activate a Python virtual environment:

```bash
cd Backend
python -m venv venv
```

On Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the backend:

```bash
python -m uvicorn app.main:app --reload
```

Backend runs locally at:

http://127.0.0.1:8000

Interactive API documentation:

http://127.0.0.1:8000/docs

### 3. Configure the frontend

Open a second terminal:

```bash
cd ScopeSignal/Frontend
npm install
```

Create a `.env.local` file inside the Frontend directory:

```env
VITE_API_URL=http://127.0.0.1:8000/api/analyze
```

Start the development server:

```bash
npm run dev
```

Open:

http://localhost:5173

---

## Deployment

The project uses separate frontend and backend deployments.

- **Frontend:** Vercel
- **Backend:** Render
- **AI API credentials:** Stored as backend environment variables.

Configure `VITE_API_URL` in Vercel to point to the deployed backend analysis endpoint.

Configure `ADAPTION_API_KEY` in Render as a secret environment variable. Never expose the API key in frontend code or commit it to GitHub.

---

## Future Enhancements

The following are proposed improvements for future development:

1. **Contradiction Detection:** Identify conflicting requirements within a client's request.
2. **Acceptance Criteria Generation:** Convert requirements into measurable conditions for project completion.
3. **Brief Version History:** Track changes to project briefs and maintain previous versions.

---

## Project Status

**Round 2 MVP — Deployed and functional.**

The application supports AI-powered requirements analysis, evidence-linked classification, deliverable identification, clarification question generation and editable project briefs.

---

## Author

Developed as a project for CodeEncoders India 2026.

**Repository:** https://github.com/michaelongo/ScopeSignal

**Live Demo:** https://scope-signal-psi.vercel.app/

*ScopeSignal — Clarity before commitment.*