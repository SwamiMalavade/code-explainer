import React, { useState } from "react";
import {
  Box,
  TextField,
  Paper,
  Typography,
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
debugger;
const COHERE_API_KEY = config.COHERE_API_KEY;
console.log("API Key:", process.env.REACT_APP_COHERE_API_KEY);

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

  // Check for error object response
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

  // Check for valid array response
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
      <Box
        sx={{
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          background: "linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 100%)",
        }}
      >
        <Header />
        <Box sx={{ flex: 1, display: "flex", overflow: "hidden" }}>
          <CodeInputPanel
            code={code}
            setCode={setCode}
            loading={loading}
            error={error}
            onExplain={handleExplain}
          />
          <ExplanationPanel loading={loading} explanations={explanations} />
        </Box>
      </Box>
    </ThemeProvider>
  );
}

function Header() {
  return (
    <Box
      sx={{
        py: 2,
        px: 4,
        borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
        background: "rgba(0, 0, 0, 0.3)",
        backdropFilter: "blur(10px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <Box
          sx={{
            width: 45,
            height: 45,
            borderRadius: "12px",
            background: "linear-gradient(135deg, #00d9ff, #00ff88)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "24px",
            boxShadow: "0 4px 20px rgba(0, 217, 255, 0.3)",
          }}
        >
          ⚡
        </Box>
        <Box>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 800,
              background: "linear-gradient(90deg, #00d9ff, #00ff88)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "-0.02em",
              lineHeight: 1,
            }}
          >
            Code Explainer
          </Typography>
          <Typography
            variant="caption"
            sx={{ color: "rgba(255, 255, 255, 0.5)", letterSpacing: "0.05em" }}
          >
            AI-powered line-by-line explanations
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

function CodeInputPanel({ code, setCode, loading, error, onExplain }) {
  return (
    <Box
      sx={{
        width: "50%",
        height: "100%",
        p: 3,
        display: "flex",
        flexDirection: "column",
        borderRight: "1px solid rgba(255, 255, 255, 0.1)",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Typography
          variant="h6"
          sx={{
            color: "#00d9ff",
            fontWeight: 600,
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          📝 Your Code
        </Typography>
        <Button
          variant="contained"
          onClick={onExplain}
          disabled={loading || !code.trim()}
          sx={{
            background: "linear-gradient(135deg, #00d9ff, #00ff88)",
            color: "#0a0a0f",
            fontWeight: 700,
            px: 3,
            "&:hover": {
              background: "linear-gradient(135deg, #00ff88, #00d9ff)",
            },
            "&:disabled": {
              background: "rgba(255,255,255,0.1)",
              color: "rgba(255,255,255,0.3)",
            },
          }}
        >
          {loading ? (
            <CircularProgress size={20} sx={{ color: "#0a0a0f" }} />
          ) : (
            "Explain Code ✨"
          )}
        </Button>
      </Box>

      <Box
        sx={{
          mb: 2,
          display: "flex",
          flexWrap: "wrap",
          gap: 0.5,
          alignItems: "center",
        }}
      >
        <Typography
          variant="caption"
          sx={{ color: "rgba(255,255,255,0.4)", mr: 1 }}
        >
          Supported:
        </Typography>
        {SUPPORTED_LANGUAGES.map((lang) => (
          <Chip
            key={lang}
            label={lang}
            size="small"
            sx={{
              height: 20,
              fontSize: "10px",
              backgroundColor: "rgba(0, 217, 255, 0.1)",
              color: "#00d9ff",
              border: "1px solid rgba(0, 217, 255, 0.2)",
            }}
          />
        ))}
      </Box>

      {error && (
        <Alert
          severity="error"
          sx={{
            mb: 2,
            backgroundColor: "rgba(211, 47, 47, 0.1)",
            border: "1px solid rgba(211, 47, 47, 0.3)",
          }}
        >
          {error}
        </Alert>
      )}

      <TextField
        multiline
        fullWidth
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder="Paste your code here..."
        sx={{
          flex: 1,
          overflow: "hidden",
          "& .MuiOutlinedInput-root": {
            height: "100%",
            alignItems: "flex-start",
            fontFamily: '"JetBrains Mono", "Fira Code", monospace',
            fontSize: "13px",
            backgroundColor: "rgba(0, 0, 0, 0.3)",
            borderRadius: 2,
            overflow: "hidden",
            "& fieldset": { borderColor: "rgba(0, 217, 255, 0.3)" },
            "&:hover fieldset": { borderColor: "rgba(0, 217, 255, 0.5)" },
            "&.Mui-focused fieldset": { borderColor: "#00d9ff" },
          },
          "& .MuiInputBase-input": {
            color: "#e0e0e0",
            lineHeight: 1.7,
            overflow: "auto !important",
            height: "100% !important",
          },
        }}
      />
    </Box>
  );
}

function ExplanationPanel({ loading, explanations }) {
  return (
    <Box
      sx={{
        width: "50%",
        height: "100%",
        p: 3,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      <Typography
        variant="h6"
        sx={{
          mb: 2,
          color: "#00ff88",
          fontWeight: 600,
          display: "flex",
          alignItems: "center",
          gap: 1,
        }}
      >
        💡 Line-by-Line Explanation
      </Typography>

      <Box
        sx={{
          flex: 1,
          overflow: "auto",
          display: "flex",
          flexDirection: "column",
          gap: 2,
          pr: 1,
        }}
      >
        {loading && <LoadingState />}
        {!loading && explanations.length === 0 && <EmptyState />}
        {!loading &&
          explanations.map((item, index) => (
            <ExplanationCard key={index} item={item} />
          ))}
      </Box>
    </Box>
  );
}

function LoadingState() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        gap: 2,
      }}
    >
      <CircularProgress sx={{ color: "#00ff88" }} />
      <Typography sx={{ color: "rgba(255,255,255,0.5)" }}>
        Analyzing your code...
      </Typography>
    </Box>
  );
}

function EmptyState() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        gap: 2,
        color: "rgba(255,255,255,0.3)",
      }}
    >
      <Box sx={{ fontSize: "48px" }}>🔍</Box>
      <Typography variant="body1" sx={{ textAlign: "center" }}>
        Paste your code on the left and click
        <br />
        <strong style={{ color: "#00ff88" }}>"Explain Code"</strong> to get
        started
      </Typography>
    </Box>
  );
}

function ExplanationCard({ item }) {
  return (
    <Paper
      sx={{
        p: 2,
        background:
          "linear-gradient(135deg, rgba(0, 255, 136, 0.05) 0%, rgba(0, 217, 255, 0.05) 100%)",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        borderRadius: 2,
        transition: "all 0.3s ease",
        flexShrink: 0,
        "&:hover": {
          border: "1px solid rgba(0, 255, 136, 0.3)",
          transform: "translateX(5px)",
        },
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
        <Box
          sx={{
            px: 1.5,
            py: 0.5,
            borderRadius: "6px",
            background: "linear-gradient(135deg, #00d9ff, #00ff88)",
            fontSize: "11px",
            fontWeight: 700,
            color: "#0a0a0f",
          }}
        >
          Line {item.lineNumber}
        </Box>
      </Box>

      <Box
        sx={{
          backgroundColor: "rgba(0, 0, 0, 0.4)",
          borderRadius: 1,
          p: 1.5,
          mb: 1.5,
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: "12px",
          color: "#00d9ff",
          overflowX: "auto",
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
        }}
      >
        {item.code}
      </Box>

      <Typography variant="body2" sx={{ color: "#b0b0b0", lineHeight: 1.7 }}>
        {item.explanation}
      </Typography>
    </Paper>
  );
}

export default App;
