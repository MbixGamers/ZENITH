const teamDialog = document.querySelector('.team-dialog');

if (teamDialog) {
  const title = teamDialog.querySelector('#team-dialog-title');
  const card = teamDialog.querySelector('.team-carousel-card');
  const previousPerson = teamDialog.querySelector('[data-team-previous-person]');
  const nextPerson = teamDialog.querySelector('[data-team-next-person]');
  const counter = teamDialog.querySelector('.team-carousel-index');
  const closeButton = teamDialog.querySelector('.team-dialog-close');
  const previousButton = teamDialog.querySelector('[data-team-previous]');
  const nextButton = teamDialog.querySelector('[data-team-next]');
  let members = [];
  let activeIndex = 0;
  const engineeringRoster = {
    'Design & Manufacturing (DM)': [
      { role: 'SENIOR ENGINEER', name: 'To be announced' },
      { role: 'JUNIOR ENGINEER', name: 'Nathaniel Kumar' },
    ],
    Avionics: [
      { role: 'SENIOR ENGINEER', name: 'To be announced' },
      { role: 'JUNIOR ENGINEER', name: 'Saharsh B', photo: './saharsh_photo.jpeg', photoPosition: 'center 80%' },
      { role: 'JUNIOR ENGINEER', name: 'Vedang Mahajan', photo: './Vedang.jpg.jpeg', photoPosition: 'center 18%' },
    ],
    Propulsion: [
      { role: 'SENIOR ENGINEER', name: 'To be announced' },
      { role: 'JUNIOR ENGINEER', name: 'Raaj Roowala' },
    ],
    'Recovery and Payload Systems (RAPS)': [
      { role: 'SENIOR ENGINEER', name: 'To be announced' },
      { role: 'JUNIOR ENGINEER', name: 'Rishit Mehta', photo: './Rishit.jpeg', photoPosition: 'center 34%' },
      { role: 'JUNIOR ENGINEER', name: 'Anmol Purohit', photo: './Anmol.jpeg', photoPosition: 'center 58%' },
    ],
  };

  function createPortrait(member, decorative = false) {
    const portrait = document.createElement('div');
    portrait.className = 'team-card-photo';

    if (member.photo) {
      const image = document.createElement('img');
      image.src = member.photo;
      image.alt = decorative ? '' : `Portrait of ${member.name}`;
      if (member.photoPosition) image.style.objectPosition = member.photoPosition;
      portrait.append(image);
    } else {
      const placeholder = document.createElement('span');
      placeholder.className = 'team-card-photo-placeholder';
      placeholder.textContent = member.name === 'To be announced' ? 'Z' : member.name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase();
      portrait.append(placeholder);
    }

    return portrait;
  }

  function renderSidePerson(container, member) {
    container.replaceChildren();
    container.append(createPortrait(member, true));

    const role = document.createElement('span');
    role.className = 'team-side-role';
    role.textContent = member.role;
    const name = document.createElement('strong');
    name.className = 'team-side-name';
    name.textContent = member.name;
    container.append(role, name);
  }

  function renderMember() {
    const member = members[activeIndex];
    card.replaceChildren();

    card.append(createPortrait(member));
    const info = document.createElement('div');
    info.className = 'team-card-info';
    const role = document.createElement('span');
    role.className = 'team-card-role';
    role.textContent = member.role;
    const name = document.createElement('strong');
    name.className = 'team-card-name';
    name.textContent = member.name;
    const note = document.createElement('span');
    note.className = 'team-card-note';
    note.textContent = member.name === 'To be announced' ? 'PROFILE DETAILS TO BE ANNOUNCED' : 'ZENITH / TEAM ROSTER';

    info.append(role, name, note);
    card.append(info);
    renderSidePerson(previousPerson, members[(activeIndex - 1 + members.length) % members.length]);
    renderSidePerson(nextPerson, members[(activeIndex + 1) % members.length]);
    counter.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(members.length).padStart(2, '0')}`;
  }

  function moveMember(direction) {
    activeIndex = (activeIndex + direction + members.length) % members.length;
    renderMember();
  }

  document.querySelectorAll('.core-department-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const currentRoles = [...trigger.querySelectorAll('.core-role')].map((row) => {
        const coreName = row.querySelector('.core-name');
        return {
          role: row.children[0].textContent.trim(),
          name: coreName.textContent.trim() || 'To be announced',
          photo: coreName.dataset.photo,
          photoPosition: coreName.dataset.photoPosition,
        };
      });
      const departmentLeads = [...document.querySelectorAll('.leader-profile')].flatMap((profile) => {
        const specialty = profile.querySelector('.leader-specialty')?.textContent.trim();
        if (specialty !== `${trigger.dataset.department.toUpperCase()} LEAD`) return [];
        const image = profile.querySelector('.leader-photo img');
        return [{
          role: specialty,
          name: profile.querySelector('.leader-info h3').textContent.trim(),
          photo: image?.getAttribute('src'),
        }];
      });
      const departmentRoster = engineeringRoster[trigger.dataset.department]
        ?? (trigger.dataset.engineering === 'true' ? [
          { role: 'SENIOR ENGINEER', name: 'To be announced' },
          { role: 'JUNIOR ENGINEER', name: 'To be announced' },
        ] : [{ role: 'MEMBER', name: 'To be announced' }]);
      members = currentRoles.concat(
        departmentLeads,
        departmentRoster,
      );
      activeIndex = 0;
      title.textContent = trigger.dataset.department;
      renderMember();
      teamDialog.showModal();
    });
  });

  previousButton.addEventListener('click', () => moveMember(-1));
  nextButton.addEventListener('click', () => moveMember(1));
  closeButton.addEventListener('click', () => teamDialog.close());
  teamDialog.addEventListener('click', (event) => {
    if (event.target === teamDialog) teamDialog.close();
  });
  teamDialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') moveMember(-1);
    if (event.key === 'ArrowRight') moveMember(1);
  });
}
