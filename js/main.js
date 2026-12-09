const contactEmail = 'tinemontero23@gmail.com';

const theme = document.querySelector('#theme');

function applyTheme(dark) {
  document.body.classList.toggle('dark', dark);
  theme.textContent = dark ? 'Light mode' : 'Dark mode';
}

try {
  applyTheme(localStorage.getItem('portfolio-theme') === 'dark');
} catch {}

theme.addEventListener('click', () => {
  const dark = !document.body.classList.contains('dark');

  applyTheme(dark);

  try {
    localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light');
  } catch {}
});

const menu = document.querySelector('#menu');
const links = document.querySelector('#links');

function closeMenu() {
  links.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}

menu.addEventListener('click', () => {
  menu.setAttribute(
    'aria-expanded',
    String(links.classList.toggle('open'))
  );
});

links.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', closeMenu);
});

document.querySelectorAll('[data-filter]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach(item => {
      item.setAttribute('aria-pressed', String(item === button));
    });

    document.querySelectorAll('[data-category]').forEach(card => {
      card.hidden =
        button.dataset.filter !== 'all'
        && card.dataset.category !== button.dataset.filter;
    });
  });
});

document.querySelector('#contact-form').addEventListener('submit', event => {
  event.preventDefault();

  const name = document.querySelector('#name').value.trim();
  const email = document.querySelector('#email').value.trim();
  const message = document.querySelector('#message').value.trim();
  const status = document.querySelector('#status');

  if (!name || !email || !message) {
    status.textContent = 'Please complete all fields before preparing your letter.';
    return;
  }

  const subject = encodeURIComponent('Portfolio inquiry from ' + name);
  const body = encodeURIComponent(
    `From: ${name}\nEmail: ${email}\n\n${message}`
  );

  const gmailURL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactEmail)}&su=${subject}&body=${body}`;

  window.open(gmailURL, '_blank', 'noopener,noreferrer');

  status.textContent = 'Your letter is ready! Please send it through Gmail. ♡';
});

// Profile card carousel: buttons and direct card selection.
const idPages = [...document.querySelectorAll('[data-id-page]')];
const idTabs = [...document.querySelectorAll('[data-id-select]')];
let idIndex = 0;

function showIdCard(index) {
  idIndex = (index + idPages.length) % idPages.length;
  const headings = ['☆ MY PROFILE', '☆ MY SKILLS', '☆ MY WORK'];
  const badges = ['Profile Card', 'Skill Card', 'Work Card'];

  document.querySelector('.id-heading strong').textContent = headings[idIndex];
  document.querySelector('.id-heading span').textContent = badges[idIndex];

  idPages.forEach((page, i) => {
    page.hidden = i !== idIndex;
  });

  idTabs.forEach((tab, i) => {
    tab.setAttribute('aria-pressed', String(i === idIndex));
  });
}

document.querySelector('#id-prev').addEventListener('click', () => {
  showIdCard(idIndex - 1);
});

document.querySelector('#id-next').addEventListener('click', () => {
  showIdCard(idIndex + 1);
});

idTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    showIdCard(Number(tab.dataset.idSelect));
  });
});
