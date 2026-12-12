
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  CircleHelp,
  ClipboardList,
  Copy,
  FileText,
  Layers3,
  LoaderCircle,
  Menu,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
  Target,
  WandSparkles,
  X
} from "lucide-react";
import "./App.css";

const API_URL =
  import.meta.env.VITE_API_URL ||
  "http://127.0.0.1:8000/api/analyze";

const SAMPLE_REQUEST = `Build a modern e-commerce website for my clothing brand. It should have product listings, user login and payment options. I need it quickly.`;

function App() {
  const [request, setRequest] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [brief, setBrief] = useState("");
  const [checkedItems, setCheckedItems] = useState([]);
  const [copied, setCopied] = useState("");

  async function analyseRequest() {
    if (request.trim().length < 15) {
      setError("Please enter a project request containing at least 15 characters.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);
    setCheckedItems([]);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          project_request: request.trim()
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Unable to analyse this request. Please try again."
        );
      }

      setResult(data);
      setBrief(data.analysis.project_brief || "");
    } catch (err) {
      setError(
        err.message.includes("fetch")
          ? "Cannot connect to ScopeSignal. Make sure your FastAPI backend is running on port 8000."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
      setTimeout(() => setCopied(""), 1800);
    } catch {
      setError("Unable to copy. Please select and copy the text manually.");
    }
  }

  function toggleChecklist(index) {
    setCheckedItems((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index]
    );
  }

  const analysis = result?.analysis;

  const allRequirements = [
    ...(analysis?.confirmed || []),
    ...(analysis?.unclear || []),
    ...(analysis?.missing || [])
  ];

  function copyFullAnalysis() {
    if (!analysis) return;

    const content = [
      "SCOPESIGNAL — PROJECT ANALYSIS",
      "",
      "ORIGINAL REQUEST",
      result.original_request,
      "",
      "CONFIRMED REQUIREMENTS",
      ...analysis.confirmed.map(
        (item) => `- ${item.requirement}\n  Evidence: ${item.evidence}\n  Reason: ${item.reason}`
      ),
      "",
      "UNCLEAR REQUIREMENTS",
      ...analysis.unclear.map(
        (item) => `- ${item.requirement}\n  Evidence: ${item.evidence}\n  Reason: ${item.reason}`
      ),
      "",
      "MISSING INFORMATION",
      ...analysis.missing.map(
        (item) => `- ${item.requirement}\n  Reason: ${item.reason}`
      ),
      "",
      "DELIVERABLES",
      ...analysis.deliverables.map((item) => `- ${item}`),
      "",
      "CLIENT QUESTIONS",
      ...analysis.questions.map((item, i) => `${i + 1}. ${item}`),
      "",
      "PROJECT BRIEF",
      brief
    ].join("\n");

    copyText(content, "full");
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a href="#" className="brand">
          <div className="brand-icon">
            <Layers3 size={21} />
          </div>
          <span>scope<span className="brand-accent">signal</span></span>
          <span className="version">BETA</span>
        </a>

        <nav className="nav-links">
          <a href="#workspace">Workspace</a>
          <a href="#how-it-works">How it works</a>
        </nav>

        <div className="topbar-right">
          <span className="status-indicator">
            <span className="status-dot" />
            AI workspace
          </span>
        </div>
      </header>

      <main>
        <section className="hero" id="workspace">
          <div className="hero-eyebrow">
            <Sparkles size={14} />
            <span>AI-POWERED REQUIREMENTS ANALYSIS</span>
          </div>

          <h1>
            Build what was
            <br />
            <span>actually requested.</span>
          </h1>

          <p className="hero-description">
            Turn vague project requests into clear requirements.
            Identify what's confirmed, what's uncertain and what
            still needs an answer.
          </p>

          <div className="hero-features">
            <span><ShieldCheck size={15} /> Evidence-linked analysis</span>
            <span><Target size={15} /> Scope clarity</span>
            <span><WandSparkles size={15} /> AI-assisted briefs</span>
          </div>
        </section>

        <section className="workspace">
          <div className="section-heading">
            <div>
              <span className="section-kicker">01 / INPUT</span>
              <h2>Start with the original request</h2>
              <p>Paste the message exactly as it was received from the client.</p>
            </div>
            <span className="privacy-label">
              <ShieldCheck size={14} /> Your input
            </span>
          </div>

          <div className="input-card">
            <div className="input-card-header">
              <span><FileText size={16} /> Project request</span>
              <button
                className="text-button"
                onClick={() => {
                  setRequest(SAMPLE_REQUEST);
                  setError("");
                }}
              >
                Try sample request <ArrowUpRight size={14} />
              </button>
            </div>

            <textarea
              value={request}
              onChange={(e) => setRequest(e.target.value)}
              placeholder="Example: I need a modern website for my business. It should be simple, professional and ready as soon as possible..."
              maxLength={12000}
            />

            <div className="input-footer">
              <span>{request.length.toLocaleString()} / 12,000 characters</span>
              <button
                className="analyse-button"
                onClick={analyseRequest}
                disabled={loading || request.trim().length < 15}
              >
                {loading ? (
                  <>
                    <LoaderCircle className="spin" size={17} />
                    Analysing...
                  </>
                ) : (
                  <>
                    Analyse request <ArrowRight size={17} />
                  </>
                )}
              </button>
            </div>
          </div>

          {error && (
            <div className="error-message">
              <CircleHelp size={17} />
              {error}
              <button onClick={() => setError("")}><X size={16} /></button>
            </div>
          )}

          {loading && (
            <div className="loading-panel">
              <LoaderCircle className="spin" size={28} />
              <h3>Examining your project request</h3>
              <p>Extracting requirements, identifying ambiguity and preparing your brief.</p>
            </div>
          )}
        </section>

        {analysis && (
          <section className="results-section" id="results">
            <div className="results-heading">
              <div>
                <span className="section-kicker">02 / ANALYSIS</span>
                <h2>Your requirement breakdown</h2>
                <p>Review each finding against the original client request.</p>
              </div>
              <button
                className="secondary-button"
                onClick={copyFullAnalysis}
              >
                {copied === "full" ? <Check size={16} /> : <Copy size={16} />}
                {copied === "full" ? "Copied" : "Copy full analysis"}
              </button>
            </div>

            <div className="summary-grid">
              <div className="summary-card confirmed-summary">
                <span>CONFIRMED</span>
                <strong>{analysis.confirmed.length}</strong>
                <small>Explicitly stated</small>
              </div>
              <div className="summary-card unclear-summary">
                <span>UNCLEAR</span>
                <strong>{analysis.unclear.length}</strong>
                <small>Needs clarification</small>
              </div>
              <div className="summary-card missing-summary">
                <span>MISSING</span>
                <strong>{analysis.missing.length}</strong>
                <small>Not provided</small>
              </div>
            </div>

            <div className="analysis-grid">
              <div className="analysis-main">
                <div className="panel">
                  <div className="panel-heading">
                    <div>
                      <span className="category-label confirmed-label">
                        <CheckCircle2 size={15} /> CONFIRMED
                      </span>
                      <h3>What the client explicitly requested</h3>
                    </div>
                    <span className="count">{analysis.confirmed.length}</span>
                  </div>

                  {analysis.confirmed.map((item, index) => (
                    <RequirementItem
                      key={`confirmed-${index}`}
                      item={item}
                      type="confirmed"
                    />
                  ))}
                  {analysis.confirmed.length === 0 && (
                    <p className="empty-state">No confirmed requirements identified.</p>
                  )}
                </div>

                <div className="panel">
                  <div className="panel-heading">
                    <div>
                      <span className="category-label unclear-label">
                        <CircleHelp size={15} /> UNCLEAR
                      </span>
                      <h3>What needs further clarification</h3>
                    </div>
                    <span className="count">{analysis.unclear.length}</span>
                  </div>

                  {analysis.unclear.map((item, index) => (
                    <RequirementItem
                      key={`unclear-${index}`}
                      item={item}
                      type="unclear"
                    />
                  ))}
                  {analysis.unclear.length === 0 && (
                    <p className="empty-state">No unclear requirements identified.</p>
                  )}
                </div>

                <div className="panel">
                  <div className="panel-heading">
                    <div>
                      <span className="category-label missing-label">
                        <CircleHelp size={15} /> MISSING
                      </span>
                      <h3>Information not yet provided</h3>
                    </div>
                    <span className="count">{analysis.missing.length}</span>
                  </div>

                  {analysis.missing.map((item, index) => (
                    <div className="requirement-item missing-item" key={index}>
                      <h4>{item.requirement}</h4>
                      <p>{item.reason}</p>
                    </div>
                  ))}
                  {analysis.missing.length === 0 && (
                    <p className="empty-state">No missing information identified.</p>
                  )}
                </div>
              </div>

              <aside className="analysis-sidebar">
                <div className="side-panel">
                  <div className="side-title">
                    <ClipboardList size={17} />
                    <h3>Deliverables</h3>
                  </div>
                  <p className="side-description">
                    Review the expected outputs identified in the request.
                  </p>

                  <div className="checklist">
                    {analysis.deliverables.map((item, index) => (
                      <label className="checklist-item" key={index}>
                        <input
                          type="checkbox"
                          checked={checkedItems.includes(index)}
                          onChange={() => toggleChecklist(index)}
                        />
                        <span className="custom-checkbox">
                          {checkedItems.includes(index) && <Check size={12} />}
                        </span>
                        <span className={checkedItems.includes(index) ? "completed-text" : ""}>
                          {item}
                        </span>
                      </label>
                    ))}
                  </div>
                  <div className="checklist-progress">
                    <span>{checkedItems.length} of {analysis.deliverables.length} reviewed</span>
                    <span>
                      {analysis.deliverables.length
                        ? Math.round(checkedItems.length / analysis.deliverables.length * 100)
                        : 0}%
                    </span>
                  </div>
                </div>

                <div className="side-panel questions-panel">
                  <div className="side-title">
                    <MessageSquareText size={17} />
                    <h3>Ask the client</h3>
                  </div>
                  <p className="side-description">
                    Questions to resolve before development begins.
                  </p>

                  <ol className="questions-list">
                    {analysis.questions.map((question, index) => (
                      <li key={index}>{question}</li>
                    ))}
                  </ol>

                  <button
                    className="copy-questions"
                    onClick={() =>
                      copyText(
                        analysis.questions.map((q, i) => `${i + 1}. ${q}`).join("\n"),
                        "questions"
                      )
                    }
                  >
                    {copied === "questions" ? <Check size={15} /> : <Copy size={15} />}
                    {copied === "questions" ? "Copied" : "Copy questions"}
                  </button>
                </div>
              </aside>
            </div>

            <div className="brief-panel">
              <div className="brief-heading">
                <div>
                  <span className="section-kicker">03 / PROJECT BRIEF</span>
                  <h2>Your editable project brief</h2>
                  <p>Review and refine the generated draft before sharing it.</p>
                </div>
                <button
                  className="secondary-button"
                  onClick={() => copyText(brief, "brief")}
                >
                  {copied === "brief" ? <Check size={16} /> : <Copy size={16} />}
                  {copied === "brief" ? "Copied" : "Copy brief"}
                </button>
              </div>

              <textarea
                className="brief-editor"
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                aria-label="Editable project brief"
              />

              <div className="brief-footer">
                <span><ShieldCheck size={14} /> AI-generated draft · Human review recommended</span>
                <button
                  className="analyse-button"
                  onClick={() => copyText(brief, "brief")}
                >
                  Copy final brief <ArrowUpRight size={16} />
                </button>
              </div>
            </div>

            <div className="original-panel">
              <div className="side-title">
                <FileText size={17} />
                <h3>Original client request</h3>
              </div>
              <blockquote>{result.original_request}</blockquote>
            </div>
          </section>
        )}

        <section className="how-section" id="how-it-works">
          <span className="section-kicker">THE APPROACH</span>
          <h2>Clarity before commitment.</h2>
          <div className="how-grid">
            <div>
              <span>01</span>
              <h3>Extract</h3>
              <p>Identify the requirements explicitly stated by the client.</p>
            </div>
            <div>
              <span>02</span>
              <h3>Examine</h3>
              <p>Highlight ambiguity and information that remains unanswered.</p>
            </div>
            <div>
              <span>03</span>
              <h3>Clarify</h3>
              <p>Prepare a brief and questions for a better project agreement.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#" className="brand footer-brand">
          <div className="brand-icon"><Layers3 size={17} /></div>
          <span>scope<span className="brand-accent">signal</span></span>
        </a>
        <span>Built to make project requirements clearer.</span>
        <span>ScopeSignal · 2026</span>
      </footer>
    </div>
  );
}

function RequirementItem({ item, type }) {
  return (
    <div className={`requirement-item ${type}-item`}>
      <h4>{item.requirement}</h4>
      <div className="evidence">
        <span>ORIGINAL EVIDENCE</span>
        <blockquote>“{item.evidence}”</blockquote>
      </div>
      <p>{item.reason}</p>
    </div>
  );
}

export default App;
