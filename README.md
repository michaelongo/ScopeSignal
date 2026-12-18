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

From the project root, create a `.env` file:

```env
ADAPTION_API_KEY=your_api_key_here
```

Keep this file private. Never commit API credentials to GitHub.

Create and activate a Python virtual environment:

```powershell
cd Backend
python -m venv venv
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```powershell
pip install -r requirements.txt
```

Start the FastAPI server:

```powershell
python -m uvicorn app.main:app --reload
```

Backend:

http://127.0.0.1:8000

Interactive API documentation:

http://127.0.0.1:8000/docs

Health check:

http://127.0.0.1:8000/health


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

## Round 3 Improvements

ScopeSignal was extended with three major capabilities:

### 1. Contradiction Detection
Identifies potentially conflicting requirements within the original client request. Each finding includes the two supporting statements, an explanation, severity classification and a suggested clarification question.

### 2. Acceptance Criteria Generation
Generates measurable, testable acceptance criteria associated with identified requirements, helping teams define how requested functionality can be verified.

### 3. Project Brief Version History
Allows users to save, view and restore previous project brief versions. Version history is stored locally in the user's browser using local storage; it is not cloud-synchronised.

## Testing

Local testing performed during Round 3 includes:

- Backend Python syntax compilation and module import validation.
- Successful HTTP 200 response from `POST /api/analyze`.
- Contradiction detection tested with conflicting offline-operation and online-payment requirements.
- Evidence statements, severity and clarification questions inspected.
- Acceptance criteria generation inspected.
- Frontend-to-backend integration tested locally.
- Full analysis copying tested, including contradictions and acceptance criteria.
- Final brief copying and deliverables checklist tested.
- Browser workspace persistence and version history tested.
- Responsive layout checked at mobile, tablet and desktop viewport sizes.
- Frontend production build completed successfully using `npm run build`.

## AI Usage Disclosure

ScopeSignal uses the Adaption AI API with the GLM-5.3-Flash model to analyse natural-language project requests and generate structured requirements, clarification questions, contradiction findings, acceptance criteria and project briefs.

The backend uses Pydantic models to validate structured AI responses. AI-generated findings are intended to support human review and should be verified before being treated as final project agreements.

## Known Limitations

- AI-generated analysis may require human verification and refinement.
- The quality of results depends on the clarity and completeness of the original request.
- Brief version history and workspace persistence are browser-local and are not synchronised across devices.
- Live analysis requires an internet connection and access to the configured AI API.


---

## Project Status

**Round 3 — Feature implementation and local validation completed.**

ScopeSignal includes AI-powered requirements analysis, evidence-linked classification, contradiction detection, acceptance criteria generation, project brief version history, deliverables tracking and editable project briefs.
---

## Author

Developed as a project for CodeEncoders India 2026.

**Repository:** https://github.com/michaelongo/ScopeSignal

**Live Demo:** https://scope-signal-psi.vercel.app/

*ScopeSignal — Clarity before commitment.*