const CLUB_STATS_KEY = 'logic404ClubStats';
const CLUB_STATS_DEFAULTS = {
  members: 86,
  projects: 24,
  resources: 132,
  events: 18
};

document.addEventListener('DOMContentLoaded', () => {
  setupLoader();
  setupNavbar();
  setupReveal();
  setupBackToTop();
  applyClubStats();
  setupCounters();
  renderLibrary();
  renderRoadmaps();
  renderProjects();
  renderChallenges();
  renderEvents();
  setupJoinForm();
});

function getClubStats() {
  try {
    const saved = JSON.parse(localStorage.getItem(CLUB_STATS_KEY) || '{}');
    return {
      members: Number(saved.members) || CLUB_STATS_DEFAULTS.members,
      projects: Number(saved.projects) || CLUB_STATS_DEFAULTS.projects,
      resources: Number(saved.resources) || CLUB_STATS_DEFAULTS.resources,
      events: Number(saved.events) || CLUB_STATS_DEFAULTS.events
    };
  } catch (error) {
    return { ...CLUB_STATS_DEFAULTS };
  }
}

function saveClubStats(stats) {
  localStorage.setItem(CLUB_STATS_KEY, JSON.stringify(stats));
}

function applyClubStats() {
  const stats = getClubStats();
  document.querySelectorAll('[data-stat]').forEach(element => {
    const key = element.dataset.stat;
    const value = Number(stats[key]);
    if (!Number.isFinite(value)) return;
    element.dataset.target = String(value);
    element.textContent = '0';
  });
}

function incrementClubStatsAfterJoin() {
  const stats = getClubStats();
  const updated = {
    ...stats,
    members: stats.members + 1,
    projects: stats.projects + 2,
    resources: stats.resources,
    events: stats.events + 3
  };
  saveClubStats(updated);
  return updated;
}

function setupLoader() {
  const loader = document.getElementById('pageLoader');
  if (!loader) return;

  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hide'), 350);
  });
}

function setupNavbar() {
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');

  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    menu.classList.toggle('open');
    document.body.classList.toggle('nav-open');
  });

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      document.body.classList.remove('nav-open');
    });
  });
}

function setupReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  items.forEach(item => observer.observe(item));
}

function setupBackToTop() {
  const button = document.getElementById('backToTop');
  if (!button) return;

  window.addEventListener('scroll', () => {
    button.classList.toggle('show', window.scrollY > 380);
  });

  button.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function setupCounters() {
  const counters = document.querySelectorAll('.counter');
  if (!counters.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const counter = entry.target;
      const target = Number(counter.dataset.target) || 0;
      animateCounter(counter, target);
      observer.unobserve(counter);
    });
  }, { threshold: 0.6 });

  counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
  const duration = 1400;
  const startTime = performance.now();

  function update(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const value = Math.floor(progress * target);
    element.textContent = value;
    if (progress < 1) requestAnimationFrame(update);
    else element.textContent = target;
  }

  requestAnimationFrame(update);
}

function renderLibrary() {
  const grid = document.getElementById('libraryGrid');
  if (!grid || typeof libraryResources === 'undefined') return;

  const search = document.getElementById('librarySearch');

  const draw = () => {
    const query = (search?.value || '').trim().toLowerCase();
    const filtered = libraryResources.filter(item => {
      const searchText = [
        item.title,
        item.description,
        ...item.links,
        ...item.resources,
        ...item.exercises,
        ...item.projects
      ].join(' ').toLowerCase();
      return searchText.includes(query);
    });

    if (!filtered.length) {
      grid.innerHTML = `<article class="library-card reveal in-view"><h3>No results found</h3><p>Try another search term</p></article>`;
      return;
    }

    grid.innerHTML = filtered.map(item => `
      <article class="library-card reveal in-view" id="${item.id}">
        <h3>${item.title}</h3>
        <p>${item.description}</p>
        <div class="library-tags">
          <span class="tag">Links</span>
          <span class="tag">Practice</span>
          <span class="tag">Projects</span>
        </div>
        <ul class="mini-list">
          <li><strong>Learn</strong> ${item.links.join('  •  ')}</li>
          <li><strong>Useful</strong> ${item.resources.join('  •  ')}</li>
          <li><strong>Exercises</strong> ${item.exercises.join('  •  ')}</li>
          <li><strong>Project ideas</strong> ${item.projects.join('  •  ')}</li>
        </ul>
      </article>
    `).join('');
  };

  draw();
  search?.addEventListener('input', draw);
}

function renderRoadmaps() {
  const container = document.getElementById('roadmapsContainer');
  if (!container || typeof roadmaps === 'undefined') return;

  container.classList.add('roadmap-wrapper');
  container.innerHTML = roadmaps.map(roadmap => `
    <article class="roadmap-card reveal in-view">
      <p class="eyebrow">step by step path</p>
      <h3>${roadmap.title}</h3>
      <p>${roadmap.description}</p>
      <ul class="roadmap-steps">
        ${roadmap.steps.map((step, index) => `<li data-step="${index + 1}">${step}</li>`).join('')}
      </ul>
    </article>
  `).join('');
}

function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid || typeof projects === 'undefined') return;

  grid.innerHTML = projects.map(project => `
    <article class="project-card reveal in-view">
      <div class="project-graphic" aria-hidden="true"></div>
      <div>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="project-tech">
          ${project.tech.map(tech => `<span class="tag">${tech}</span>`).join('')}
        </div>
        <a href="#" class="btn btn-secondary" aria-label="View details about ${project.title}">View Details</a>
      </div>
    </article>
  `).join('');
}

function renderChallenges() {
  const grid = document.getElementById('challengesGrid');
  if (!grid || typeof challenges === 'undefined') return;

  grid.innerHTML = challenges.map(challenge => `
    <article class="challenge-card reveal in-view">
      <span class="badge ${challenge.difficulty.toLowerCase()}">${challenge.difficulty}</span>
      <h3>${challenge.title}</h3>
      <p>${challenge.description}</p>
    </article>
  `).join('');
}

function renderEvents() {
  const timeline = document.getElementById('eventsTimeline');
  if (!timeline || typeof events === 'undefined') return;

  timeline.classList.add('timeline');
  timeline.innerHTML = events.map(event => `
    <article class="timeline-card reveal in-view">
      <p class="eyebrow">${event.date}</p>
      <h3>${event.title}</h3>
      <p>${event.description}</p>
      <p><strong>Location</strong> ${event.location}</p>
    </article>
  `).join('');
}

function setupJoinForm() {
  const form = document.getElementById('joinForm');
  if (!form) return;

  const submitButton = document.getElementById('joinSubmitBtn');
  const statusBox = document.getElementById('formStatus');
  const endpoint = form.action; // Formspree endpoint place for easy editing

  form.addEventListener('submit', async event => {
    event.preventDefault();
    clearErrors(form, statusBox);

    const formData = new FormData(form);
    const values = {
      email: formData.get('email')?.toString().trim() || '',
      username: formData.get('username')?.toString().trim() || '',
      grade: formData.get('grade')?.toString().trim() || '',
      studySystem: formData.get('studySystem')?.toString().trim() || ''
    };

    const errors = validateJoinForm(values);
    if (Object.keys(errors).length) {
      showErrors(form, errors, statusBox);
      return;
    }

    setLoadingState(submitButton, statusBox, true);

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Accept': 'application/json'
        },
        body: formData
      });

      if (!response.ok) {
        throw new Error('Request failed');
      }

      incrementClubStatsAfterJoin();
      form.reset();
      statusBox.textContent = 'Your request was sent successfully';
      statusBox.className = 'form-status success';
    } catch (error) {
      statusBox.textContent = 'Something went wrong please try again';
      statusBox.className = 'form-status error';
    } finally {
      setLoadingState(submitButton, statusBox, false);
    }
  });
}

function validateJoinForm(values) {
  const errors = {};
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!values.email) errors.email = 'Email is required';
  else if (!emailPattern.test(values.email)) errors.email = 'Enter a valid email';

  if (!values.username) errors.username = 'Username is required';
  if (!values.grade) errors.grade = 'Grade is required';
  if (!values.studySystem) errors.studySystem = 'Select a study system';

  return errors;
}

function clearErrors(form, statusBox) {
  form.querySelectorAll('.field-error').forEach(node => node.textContent = '');
  form.querySelectorAll('input, select').forEach(node => node.classList.remove('input-error'));
  if (statusBox) {
    statusBox.textContent = '';
    statusBox.className = 'form-status';
  }
}

function showErrors(form, errors, statusBox) {
  Object.entries(errors).forEach(([field, message]) => {
    const input = form.querySelector(`[name="${field}"]`);
    const errorBox = input?.parentElement?.querySelector('.field-error');
    input?.classList.add('input-error');
    if (errorBox) errorBox.textContent = message;
  });

  if (statusBox) {
    statusBox.textContent = 'Please fix the highlighted fields';
    statusBox.className = 'form-status error';
  }
}

function setLoadingState(button, statusBox, isLoading) {
  if (!button) return;
  button.disabled = isLoading;
  button.classList.toggle('loading', isLoading);
  button.textContent = isLoading ? 'Sending...' : 'Send Request';
  if (isLoading && statusBox) {
    statusBox.textContent = 'Submitting your request';
    statusBox.className = 'form-status';
  }
}
