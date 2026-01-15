const config = {
  COHERE_API_KEY: process.env.REACT_APP_COHERE_API_KEY,
};

if (!config.COHERE_API_KEY) {
  console.error(
    "Missing Cohere API key"
  );
}

export default config;
