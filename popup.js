document.getElementById('getTitle').addEventListener('click', () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const currentTab = tabs[0];
    document.getElementById('title').textContent = currentTab.title;
  });
});
