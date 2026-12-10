const launchCountdown = document.querySelector('.launch-countdown');
const launchStatus = document.querySelector('[data-launch-status]');

if (launchCountdown && launchStatus) {
  const launchTimestamp = Date.parse(launchCountdown.dataset.launchDate);
  const countdownParts = {
    days: launchCountdown.querySelector('[data-launch-days]'),
    hours: launchCountdown.querySelector('[data-launch-hours]'),
    minutes: launchCountdown.querySelector('[data-launch-minutes]'),
    seconds: launchCountdown.querySelector('[data-launch-seconds]'),
  };
  let countdownInterval;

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
      countdownParts[unit].textContent = String(value).padStart(2, '0');
    }

    if (remaining === 0) {
      launchStatus.textContent = 'LAUNCH WINDOW REACHED';
      window.clearInterval(countdownInterval);
    }
  }

  if (Number.isFinite(launchTimestamp)) {
    launchStatus.textContent = launchTimestamp > Date.now() ? 'COUNTDOWN TO LAUNCH' : 'LAUNCH WINDOW REACHED';
    updateLaunchCountdown();
    if (launchTimestamp > Date.now()) countdownInterval = window.setInterval(updateLaunchCountdown, 1000);
  }
}

const vehicleDialog = document.querySelector('.vehicle-dialog');

if (vehicleDialog) {
  document.querySelector('.vehicle-open').addEventListener('click', () => vehicleDialog.showModal());
  vehicleDialog.querySelector('.vehicle-dialog-close').addEventListener('click', () => vehicleDialog.close());
  vehicleDialog.addEventListener('click', (event) => {
    if (event.target === vehicleDialog) vehicleDialog.close();
  });
}

const galleryDialog = document.querySelector('.gallery-dialog');

if (galleryDialog) {
  const photos = [
    { src: './Gallery 1.jpeg', alt: 'Team members gathered around a rocket', caption: 'A team moment', detail: 'The people and ideas behind every build.' },
    { src: './Gallery 2.jpeg', alt: 'The team gathered around a rocket in the lab', caption: 'Together in the lab', detail: 'A shared moment with the vehicle taking shape.' },
    { src: './Gallery 3.jpeg', alt: 'Team members discussing a rocket in the workshop', caption: 'Building as a team', detail: 'Progress comes from working through every detail.' },
    { src: './Gallery 4.jpeg', alt: 'A team member prepares a rocket on a rooftop', caption: 'Out in the field', detail: 'Taking the work beyond the workshop.' },
  ];
  const slide = galleryDialog.querySelector('.gallery-slide');
  const timeline = galleryDialog.querySelector('.gallery-timeline');
  const counter = document.createElement('span');
  counter.className = 'gallery-slide-index';
  let activeIndex = 0;

  function renderPhoto() {
    const photo = photos[activeIndex];
    slide.replaceChildren();
    const image = document.createElement('img');
    image.src = photo.src;
    image.alt = photo.alt;
    const caption = document.createElement('figcaption');
    const label = document.createElement('span');
    label.className = 'gallery-caption-label';
    label.textContent = `MEMORY / ${String(activeIndex + 1).padStart(2, '0')}`;
    const title = document.createElement('strong');
    title.className = 'gallery-caption-title';
    title.textContent = photo.caption;
    const detail = document.createElement('span');
    detail.className = 'gallery-caption-detail';
    detail.textContent = photo.detail;
    caption.append(label, title, detail);
    slide.append(image, caption);
    counter.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(photos.length).padStart(2, '0')}`;
    timeline.querySelectorAll('button').forEach((button, index) => {
      button.setAttribute('aria-pressed', String(index === activeIndex));
    });
  }

  photos.forEach((photo, index) => {
    const marker = document.createElement('button');
    marker.className = 'gallery-timeline-marker';
    marker.type = 'button';
    marker.setAttribute('aria-label', `Show photo ${index + 1}: ${photo.caption}`);
    marker.addEventListener('click', () => {
      activeIndex = index;
      renderPhoto();
    });
    timeline.append(marker);
  });
  timeline.append(counter);

  function movePhoto(direction) {
    activeIndex = (activeIndex + direction + photos.length) % photos.length;
    renderPhoto();
  }

  galleryDialog.querySelector('[data-gallery-previous]').addEventListener('click', () => movePhoto(-1));
  galleryDialog.querySelector('[data-gallery-next]').addEventListener('click', () => movePhoto(1));
  galleryDialog.querySelector('.gallery-dialog-close').addEventListener('click', () => galleryDialog.close());
  document.querySelector('.gallery-open').addEventListener('click', () => {
    activeIndex = 0;
    renderPhoto();
    galleryDialog.showModal();
  });
  galleryDialog.addEventListener('click', (event) => {
    if (event.target === galleryDialog) galleryDialog.close();
  });
  galleryDialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') movePhoto(-1);
    if (event.key === 'ArrowRight') movePhoto(1);
  });
}
