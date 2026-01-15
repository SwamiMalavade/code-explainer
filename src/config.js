const config = {
  COHERE_API_KEY: process.env.REACT_APP_COHERE_API_KEY,
};

// Validate required config
if (!config.COHERE_API_KEY) {
  console.error(
    "⚠️ Missing REACT_APP_COHERE_API_KEY in .env file.\n" +
      "Create a .env file in the project root with:\n" +
      "REACT_APP_COHERE_API_KEY=your_api_key_here"
  );
}

export default config;
