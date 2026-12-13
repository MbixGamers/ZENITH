for (const countdown of document.querySelectorAll('[data-launch-countdown]')) {
  const launchTimestamp = Date.parse(countdown.dataset.launchDate);
  const status = countdown.parentElement.querySelector('[data-launch-status]');
  const parts = {
    days: countdown.querySelector('[data-launch-days]'),
    hours: countdown.querySelector('[data-launch-hours]'),
    minutes: countdown.querySelector('[data-launch-minutes]'),
    seconds: countdown.querySelector('[data-launch-seconds]'),
  };

  if (!Number.isFinite(launchTimestamp) || Object.values(parts).some((part) => !part)) {
    console.error('Unable to initialize the launch countdown: check its date and display units.');
    if (status) status.textContent = 'LAUNCH DATE UNAVAILABLE';
    continue;
  }

  function updateLaunchCountdown() {
    const remaining = Math.max(0, launchTimestamp - Date.now());
    const totalSeconds = Math.floor(remaining / 1000);
    const values = {
      days: Math.floor(totalSeconds / 86400),
      hours: Math.floor((totalSeconds % 86400) / 3600),
      minutes: Math.floor((totalSeconds % 3600) / 60),
      seconds: totalSeconds % 60,
    };

    for (const [unit, value] of Object.entries(values)) {
      parts[unit].textContent = String(value).padStart(2, '0');
    }

    if (remaining === 0) {
      if (status) status.textContent = 'LAUNCH WINDOW REACHED';
      window.clearInterval(countdownInterval);
    }
  }

  let countdownInterval;
  updateLaunchCountdown();
  if (launchTimestamp > Date.now()) {
    if (status) status.textContent = 'COUNTDOWN TO LAUNCH';
    countdownInterval = window.setInterval(updateLaunchCountdown, 1000);
  }
}
