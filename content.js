function getArticleText() {
  const article = document.querySelector("article");

  if (article) {
    return article.innerText.trim();
  }

  const paragraphs = Array.from(
    document.querySelectorAll("p")
  );

  return paragraphs
    .map((paragraph) => paragraph.innerText.trim())
    .filter(Boolean)
    .join("\n");
}

chrome.runtime.onMessage.addListener(
  (request, sender, sendResponse) => {
    if (request.type === "GET_ARTICLE_TEXT") {
      const text = getArticleText();

      sendResponse({ text });
    }

    return true;
  }
);