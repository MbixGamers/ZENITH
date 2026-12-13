const sponsorDialog = document.querySelector('#sponsor-dialog');
const sponsorClose = sponsorDialog?.querySelector('.sponsor-dialog-close');
const sponsorTiers = [...(sponsorDialog?.querySelectorAll('[data-tier]') ?? [])];
const sponsorStatus = sponsorDialog?.querySelector('.sponsor-carousel-status');
const sponsorProceed = sponsorDialog?.querySelector('.sponsor-proceed');
let selectedTier = sponsorTiers.findIndex((tier) => tier.dataset.tier === 'gold');

function selectTier(index) {
  selectedTier = (index + sponsorTiers.length) % sponsorTiers.length;
  sponsorTiers.forEach((tier, tierIndex) => {
    const isSelected = tierIndex === selectedTier;
    tier.classList.toggle('is-selected', isSelected);
    tier.setAttribute('aria-pressed', String(isSelected));
  });
  const tier = sponsorTiers[selectedTier];
  const tierName = tier.querySelector('h3').textContent.trim();
  const tierValue = tier.querySelector('.sponsor-tier-value').textContent.trim();
  sponsorStatus.textContent = `${tierName.toUpperCase()} TIER  /  ${selectedTier + 1} OF ${sponsorTiers.length}`;
  const subject = `Sponsorship enquiry - ${tierName} tier`;
  const body = [
    'Hello Team ZENITH,',
    '',
    `I am interested in the ${tierName} sponsorship tier (${tierValue}).`,
    '',
    'Please share more details about the sponsorship opportunity.',
    '',
    'Name:',
    'Organisation:',
    'Phone:',
  ].join('\n');
  const composeUrl = new URL('https://mail.google.com/mail/');
  composeUrl.searchParams.set('view', 'cm');
  composeUrl.searchParams.set('fs', '1');
  composeUrl.searchParams.set('to', 'zenith.mpstme@gmail.com');
  composeUrl.searchParams.set('su', subject);
  composeUrl.searchParams.set('body', body);
  sponsorProceed.href = composeUrl.href;
  sponsorProceed.setAttribute('aria-label', `Continue with ${tierName} tier sponsorship enquiry`);
}

document.querySelector('[aria-controls="sponsor-dialog"]')?.addEventListener('click', () => sponsorDialog.showModal());
sponsorClose?.addEventListener('click', () => sponsorDialog.close());
sponsorDialog?.querySelector('[data-sponsor-previous]')?.addEventListener('click', () => selectTier(selectedTier - 1));
sponsorDialog?.querySelector('[data-sponsor-next]')?.addEventListener('click', () => selectTier(selectedTier + 1));
sponsorTiers.forEach((tier, index) => {
  tier.addEventListener('click', () => selectTier(index));
  tier.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      selectTier(index);
    }
  });
});
sponsorDialog?.addEventListener('click', (event) => {
  if (event.target === sponsorDialog) sponsorDialog.close();
});
if (selectedTier >= 0) selectTier(selectedTier);
