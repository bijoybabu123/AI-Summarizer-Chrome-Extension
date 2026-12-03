# AI Summarizer Chrome Extension

An AI-powered Chrome Extension that transforms lengthy webpages into clear, easy-to-understand summaries using Google's Gemini API.

## Overview

AI Summarizer helps users save time while browsing by extracting webpage content and generating concise summaries in different formats.

Users can choose their preferred summary style and copy the generated results instantly.

## Features

- **Brief Summary:** Condenses webpage content into 2-3 sentences.
- **Detailed Summary:** Generates structured summaries with headings and paragraphs.
- **Bullet-point Summary:** Converts lengthy content into 5-7 key points.
- **Webpage Text Extraction:** Extracts readable text from the active webpage.
- **Copy Summary:** Copies generated summaries to the clipboard.
- **Gemini API Integration:** Uses Google's Gemini AI for content summarization.
- **API Key Settings:** Allows users to configure their own Gemini API key.
- **Error Handling:** Displays helpful messages for missing API keys and failed requests.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Chrome Extensions API
- Chrome Extension Manifest V3
- Google Gemini API

## Project Structure

```text
AI-Summarizer-Chrome-Extension/
│
├── manifest.json
├── background.js
├── content.js
├── popup.html
├── popup.js
├── options.html
├── option.js
├── icon.png
└── .gitignore
```

## Installation

1. Clone this repository:

   ```bash
   git clone https://github.com/bijoybabu123/AI-Summarizer-Chrome-Extension.git
   ```

2. Open Google Chrome and navigate to:

   `chrome://extensions/`

3. Enable **Developer mode**.

4. Click **Load unpacked**.

5. Select the downloaded project folder.

6. The AI Summarizer extension will appear in Chrome.

## Gemini API Configuration

1. Visit [Google AI Studio](https://aistudio.google.com/app/apikey).
2. Generate your Gemini API key.
3. Open the extension's settings page.
4. Enter your API key.
5. Click **Save Settings**.

The extension uses the configured API key to request summaries from Gemini.

**Note:** Each user must configure their own API key. Never publish your personal API key in the source code or repository.

## How to Use

1. Open any supported webpage.
2. Click the AI Summarizer extension icon.
3. Select Brief, Detailed, or Bullets.
4. Click **Summarize**.
5. Read your AI-generated summary.
6. Click **Copy** to copy the result.

## Privacy

Webpage text is extracted and sent to Google's Gemini API when the user requests a summary. The extension uses Chrome storage to retain the user's API key.

Users should review Google's applicable API data policies before using the extension with sensitive webpage content.

## Future Improvements

- Support for PDF summarization.
- Improved webpage content extraction.
- Additional summary customization options.
- Enhanced user interface and experience.

## Developer

**Bijoy Babu**

GitHub: [@bijoybabu123](https://github.com/bijoybabu123)

---

If you find this project useful, feel free to explore the source code and share your feedback!
