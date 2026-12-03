const summarizeButton = document.getElementById("summarize");
const copyButton = document.getElementById("copy-btn");
const result = document.getElementById("result");
const summaryTypeSelect = document.getElementById("summary-type");

summarizeButton.addEventListener("click", async () => {
  summarizeButton.disabled = true;
  result.textContent = "Preparing your summary...";

  try {
    const { geminiApiKey } =
      await chrome.storage.sync.get(["geminiApiKey"]);

    if (!geminiApiKey) {
      result.textContent =
        "No API key found. Open extension settings and save your Gemini API key.";
      return;
    }

    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true
    });

    if (!tab?.id || !tab.url?.startsWith("http")) {
      throw new Error(
        "Open a normal webpage before summarizing."
      );
    }

    const response = await chrome.tabs.sendMessage(
      tab.id,
      { type: "GET_ARTICLE_TEXT" }
    );

    const articleText = response?.text?.trim();

    if (!articleText) {
      throw new Error(
        "Could not extract text from this page."
      );
    }

    result.textContent = "Generating summary...";

    const summary = await getGeminiSummary(
      articleText,
      summaryTypeSelect.value,
      geminiApiKey
    );

    result.textContent = summary;
  } catch (error) {
    result.textContent = `Error: ${error.message}`;
  } finally {
    summarizeButton.disabled = false;
  }
});

copyButton.addEventListener("click", async () => {
  const summary = result.textContent.trim();

  if (!summary || summary.startsWith("Error:")) {
    return;
  }

  try {
    await navigator.clipboard.writeText(summary);
    copyButton.textContent = "Copied!";

    setTimeout(() => {
      copyButton.textContent = "Copy";
    }, 1500);
  } catch {
    result.textContent += "\n\nCould not copy automatically.";
  }
});

async function getGeminiSummary(rawText, summaryType, apiKey) {
  const maxCharacters = 12000;
  const text = rawText.length > maxCharacters
    ? rawText.slice(0, maxCharacters)
    : rawText;

const instructions = {
  brief: `
    Summarize the webpage in 2-3 clear sentences.
    Use plain text. Do not use Markdown symbols.
  `,

  detailed: `
    Write a detailed, well-organized summary.
    Use clear section headings on separate lines.
    Do not use Markdown formatting.
    Do not use #, *, **, or other decorative symbols.
    Keep headings short and readable.
    Put each paragraph on a separate line.
  `,

  bullets: `
    Summarize the webpage in 5-7 bullet points.
    Start every point with the bullet character •
    Use one point per line.
    Do not use *, **, #, or Markdown formatting.
    Keep every point clear and concise.
  `
};

const prompt = `
${instructions[summaryType] || instructions.brief}

Use only the information provided below.
Do not invent facts.

WEBPAGE TEXT:
${text}
`;

  const model = "gemini-3.5-flash-lite";

  const endpoint =
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [{ text: prompt }]
        }
      ],
      generationConfig: {
        temperature: 0.2
      }
    })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.error?.message ||
      `Gemini API request failed (${response.status}).`
    );
  }

  const summary = data.candidates?.[0]?.content?.parts
    ?.map((part) => part.text || "")
    .join("")
    .trim();

  if (!summary) {
    throw new Error(
      "Gemini returned no summary. Try another webpage."
    );
  }

return summary
  .replace(/^#{1,6}\s*/gm, "")
  .replace(/\*\*(.*?)\*\*/g, "$1")
  .replace(/\*(.*?)\*/g, "$1")
  .replace(/^[-*]\s+/gm, "• ")
  .trim();
}