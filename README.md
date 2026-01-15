# ⚡ Code Explainer

An AI-powered web application that provides line-by-line explanations of your code using Cohere's advanced language models.

## 📋 Overview

Code Explainer is a modern React application that helps developers understand code by providing detailed, beginner-friendly explanations for each line or block of code. Simply paste your code, click "Explain Code," and get instant AI-generated insights.

## ✨ Features

- **🤖 AI-Powered Analysis**: Utilizes Cohere's command-a-03-2025 model for accurate code explanations
- **📝 Line-by-Line Breakdown**: Get detailed explanations for each line or meaningful block of code
- **🌈 Multi-Language Support**: Works with JavaScript, React, TypeScript, Node.js, Python, HTML, and CSS
- **🎨 Modern UI**: Beautiful dark-themed interface with gradient accents
- **⚡ Real-Time Processing**: Instant explanations with loading states and error handling
- **📱 Split-View Layout**: Side-by-side code input and explanation panels
- **🔍 Smart Detection**: Automatically detects unsupported languages and invalid code

## 🛠️ Technologies Used

- **Frontend Framework**: React 19.2.3
- **UI Library**: Material-UI (MUI) 7.3.6
- **AI Integration**: Cohere AI API
- **Styling**: Emotion (CSS-in-JS)
- **Build Tool**: Create React App
- **Testing**: React Testing Library & Jest

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher)
- **npm** (v6 or higher)
- **Cohere API Key** (Sign up at [cohere.com](https://cohere.com) to get your free API key)

## 🚀 Installation

1. **Clone the repository**

   ```bash
   git clone <your-repository-url>
   cd code-explainer
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   Create a `.env` file in the project root:

   ```bash
   REACT_APP_COHERE_API_KEY=your_api_key_here
   ```

   Replace `your_api_key_here` with your actual Cohere API key.

4. **Start the development server**

   ```bash
   npm start
   ```

5. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 Usage

1. **Paste Your Code**: Enter or paste your code into the left panel
2. **Click Explain Code**: Press the "Explain Code ✨" button
3. **View Explanations**: See line-by-line explanations appear in the right panel
4. **Hover for Effects**: Hover over explanation cards for interactive effects

### Supported Languages

- JavaScript
- React
- TypeScript
- Node.js
- Python
- HTML
- CSS

## 📁 Project Structure

```
code-explainer/
├── public/
│   ├── index.html
│   ├── favicon.ico
│   └── manifest.json
├── src/
│   ├── App.js              # Main application component
│   ├── App.css             # Application styles
│   ├── config.js           # Configuration (API key)
│   ├── constants.js        # Constants and prompt template
│   ├── index.js            # Application entry point
│   └── index.css           # Global styles
├── .env                    # Environment variables (create this)
├── package.json            # Project dependencies
└── README.md              # Project documentation
```

## 🎨 Key Components

### Main App Component

- **CodeInputPanel**: Text area for code input with language chips
- **ExplanationPanel**: Displays AI-generated explanations
- **Header**: Application title and branding
- **ExplanationCard**: Individual explanation card with hover effects

### Core Functions

- **explainCode()**: Handles API communication with Cohere
- Error handling for rate limits, unsupported languages, and invalid code
- JSON parsing for structured explanations

## 📜 Available Scripts

### `npm start`

Runs the app in development mode at [http://localhost:3000](http://localhost:3000)

### `npm test`

Launches the test runner in interactive watch mode

### `npm run build`

Builds the app for production to the `build` folder

### `npm run eject`

**Note**: This is a one-way operation. Use only if you need full control over the build configuration.

## ⚙️ Configuration

The application requires a Cohere API key to function. You can obtain one by:

1. Visiting [cohere.com](https://cohere.com)
2. Creating a free account
3. Generating an API key from your dashboard
4. Adding it to your `.env` file as `REACT_APP_COHERE_API_KEY`

## 🔒 Environment Variables

| Variable                   | Description         | Required |
| -------------------------- | ------------------- | -------- |
| `REACT_APP_COHERE_API_KEY` | Your Cohere API key | Yes      |

## 🎨 Theme & Styling

The application features a modern dark theme with:

- **Primary Color**: Cyan (#00d9ff)
- **Secondary Color**: Green (#00ff88)
- **Background**: Dark gradient (#0a0a0f to #1a1a2e)
- **Font**: JetBrains Mono (monospace)

## 🐛 Error Handling

The app handles various error scenarios:

- **Rate Limit Exceeded**: Displays a friendly message to retry later
- **Unsupported Language**: Lists detected language and supported alternatives
- **Invalid Code**: Prompts user to enter valid code
- **API Errors**: Shows descriptive error messages

## 🤝 Contributing

Contributions are welcome! Feel free to:

- Report bugs
- Suggest new features
- Submit pull requests

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Built with [Create React App](https://create-react-app.dev/)
- Powered by [Cohere AI](https://cohere.com)
- UI components from [Material-UI](https://mui.com)

## 📞 Support

If you encounter any issues or have questions:

1. Check the console for error messages
2. Ensure your API key is correctly configured
3. Verify you have an active internet connection
4. Check Cohere API status

---

Made with ⚡ by developers, for developers
