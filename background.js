chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === "install") {
    chrome.storage.sync.get(["geminiApiKey"], (result) => {
      if (!result.geminiApiKey) {
        chrome.runtime.openOptionsPage();
      }
    });
  }
});