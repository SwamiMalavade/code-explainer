import React, { useState } from "react";
import {
  TextField,
  ThemeProvider,
  createTheme,
  CssBaseline,
  Button,
  CircularProgress,
  Alert,
  Chip,
} from "@mui/material";
import { PROMPT_TEMPLATE, SUPPORTED_LANGUAGES } from "./constants";
import config from "./config";
import "./App.css";

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#00d9ff" },
    background: { default: "#0a0a0f", paper: "#12121a" },
  },
  typography: {
    fontFamily: '"JetBrains Mono", "Fira Code", monospace',
  },
});

const COHERE_API_KEY = config.COHERE_API_KEY;

async function explainCode(code) {
  if (!COHERE_API_KEY) {
    throw new Error("Cohere API key not found.");
  }

  const prompt = PROMPT_TEMPLATE.replace("{{CODE}}", code);

  const response = await fetch("https://api.cohere.com/v2/chat", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${COHERE_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "command-a-03-2025",
      messages: [{ role: "user", content: prompt }],
    }),
  });

  if (!response.ok) {
    if (response.status === 429) {
      throw new Error(
        "Rate limit exceeded. Please wait a minute and try again."
      );
    }
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData.message || "Failed to get response from Cohere API"
    );
  }

  const data = await response.json();
  const responseText = data.message?.content?.[0]?.text || "";

  const errorMatch = responseText.match(/\{[\s\S]*"error"[\s\S]*\}/);
  if (errorMatch) {
    const errorObj = JSON.parse(errorMatch[0]);
    if (errorObj.error === "unsupported_language") {
      throw new Error(
        `Unsupported language: "${
          errorObj.detected || "Unknown"
        }". Supported languages are: ${SUPPORTED_LANGUAGES.join(", ")}.`
      );
    }
    if (errorObj.error === "invalid_code") {
      throw new Error(
        "Invalid input. Please paste valid code in one of the supported languages."
      );
    }
  }

  const jsonMatch = responseText.match(/\[[\s\S]*\]/);
  if (jsonMatch) {
    return JSON.parse(jsonMatch[0]);
  }

  throw new Error("Failed to parse AI response. Please try again.");
}

function App() {
  const [code, setCode] = useState("");
  const [explanations, setExplanations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleExplain = async () => {
    if (!code.trim()) {
      setError("Please enter some code to explain");
      return;
    }

    setLoading(true);
    setError(null);
    setExplanations([]);

    try {
      const result = await explainCode(code);
      setExplanations(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <div className="app-container">
        <Header />
        <div className="main-content">
          <CodeInputPanel
            code={code}
            setCode={setCode}
            loading={loading}
            error={error}
            onExplain={handleExplain}
          />
          <ExplanationPanel loading={loading} explanations={explanations} />
        </div>
      </div>
    </ThemeProvider>
  );
}

function Header() {
  return (
    <div className="header">
      <div className="header-content">
        <div className="header-icon">⚡</div>
        <div>
          <h1 className="header-title">Code Explainer</h1>
          <p className="header-subtitle">
            AI-powered line-by-line explanations
          </p>
        </div>
      </div>
    </div>
  );
}

function CodeInputPanel({ code, setCode, loading, error, onExplain }) {
  return (
    <div className="code-input-panel">
      <div className="panel-header">
        <h2 className="panel-title">📝 Your Code</h2>
        <Button
          variant="contained"
          onClick={onExplain}
          disabled={loading || !code.trim()}
          className="explain-button"
        >
          {loading ? (
            <CircularProgress size={20} className="loading-spinner" />
          ) : (
            "Explain Code ✨"
          )}
        </Button>
      </div>

      <div className="language-chips">
        <span className="language-label">Supported:</span>
        {SUPPORTED_LANGUAGES.map((lang) => (
          <Chip
            key={lang}
            label={lang}
            size="small"
            className="language-chip"
          />
        ))}
      </div>

      {error && (
        <Alert severity="error" className="error-alert">
          {error}
        </Alert>
      )}

      <div className="code-input-wrapper">
        <TextField
          multiline
          fullWidth
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Paste your code here..."
          className="code-input"
          InputProps={{
            style: { height: "100%", alignItems: "flex-start" },
          }}
        />
      </div>
    </div>
  );
}

function ExplanationPanel({ loading, explanations }) {
  return (
    <div className="explanation-panel">
      <h2 className="explanation-title">💡 Line-by-Line Explanation</h2>

      <div className="explanation-content">
        {loading && <LoadingState />}
        {!loading && explanations.length === 0 && <EmptyState />}
        {!loading &&
          explanations.map((item, index) => (
            <ExplanationCard key={index} item={item} />
          ))}
      </div>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="loading-state">
      <CircularProgress className="loading-spinner-explanation" />
      <p className="loading-text">Analyzing your code...</p>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">🔍</div>
      <p className="empty-state-text">
        Paste your code on the left and click
        <br />
        <strong className="empty-state-highlight">"Explain Code"</strong> to get
        started
      </p>
    </div>
  );
}

function ExplanationCard({ item }) {
  return (
    <div className="explanation-card">
      <div className="card-header">
        <div className="line-number-badge">Line {item.lineNumber}</div>
      </div>

      <div className="code-snippet">{item.code}</div>

      <p className="explanation-text">{item.explanation}</p>
    </div>
  );
}

export default App;
