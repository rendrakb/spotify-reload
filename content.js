chrome.storage.local.get(['enabled'], (result) => {
  if (!result.enabled) return;

  const checkAd = () => {
    // Spotify's specific indicator for ads
    const isAd = document.querySelector('[data-testid="now-playing-widget-ad-link"]') || 
                 document.querySelector('[aria-label="Advertisement"]');

    if (isAd) {
      console.log("Ad detected. Refreshing...");
      sessionStorage.setItem('auto_play_after_refresh', 'true');
      location.reload();
    }
  };

  // Run the check every 2 seconds
  setInterval(checkAd, 2000);

  // Check if we just reloaded because of an ad
  if (sessionStorage.getItem('auto_play_after_refresh') === 'true') {
    sessionStorage.removeItem('auto_play_after_refresh');

    const tryPlay = () => {
      const playBtn = document.querySelector(
        'button[data-testid="control-button-playpause"],' +
        'button[data-testid="play-button"],' +
        'button[aria-label^="Play"],' +
        'button[aria-label^="play"],' +
        'button[data-encore-id="buttonPrimary"]'
      );

      if (!playBtn) return false;

      const ariaLabel = playBtn.getAttribute('aria-label')?.toLowerCase() || '';
      const text = playBtn.textContent?.toLowerCase() || '';

      if (ariaLabel.includes('play') || text.includes('play')) {
        playBtn.click();
        console.log('Clicked play button after reload');
        return true;
      }

      return false;
    };

    const playInterval = setInterval(() => {
      if (tryPlay()) {
        clearInterval(playInterval);
      }
    }, 500);

    setTimeout(() => clearInterval(playInterval), 20000);
  }
});