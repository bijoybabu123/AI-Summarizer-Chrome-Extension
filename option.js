document.addEventListener("DOMContentLoaded", () => {
  const apiKeyInput = document.getElementById("api-key");
  const saveButton = document.getElementById("save-button");
  const successMessage =
    document.getElementById("success-message");

  chrome.storage.sync.get(["geminiApiKey"], (result) => {
    if (result.geminiApiKey) {
      apiKeyInput.value = result.geminiApiKey;
    }
  });

  saveButton.addEventListener("click", () => {
    const apiKey = apiKeyInput.value.trim();

    if (!apiKey) {
      successMessage.style.display = "none";
      alert("Please enter your Gemini API key.");
      return;
    }

    chrome.storage.sync.set(
      { geminiApiKey: apiKey },
      () => {
        if (chrome.runtime.lastError) {
          alert(chrome.runtime.lastError.message);
          return;
        }

        successMessage.textContent = "Settings saved successfully.";
        successMessage.style.display = "block";
      }
    );
  });
});