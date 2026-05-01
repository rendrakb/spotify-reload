const btn = document.getElementById('toggleBtn');

chrome.storage.local.get(['enabled'], (result) => {
  btn.textContent = result.enabled ? 'Turn OFF' : 'Turn ON';
});

btn.addEventListener('click', () => {
  chrome.storage.local.get(['enabled'], (result) => {
    const newState = !result.enabled;
    chrome.storage.local.set({ enabled: newState });
    btn.textContent = newState ? 'Turn OFF' : 'Turn ON';
    // Reload the page to apply changes immediately
    chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
      chrome.tabs.reload(tabs[0].id);
    });
  });
});