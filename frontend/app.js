// ═══════════ DATA ═══════════
const JOBS = [
  { id: 1, title: 'Backend Engineer', company: 'Google', location: 'Bangalore', type: 'Full-time', source: 'LinkedIn', match: 92, skills: ['Python','FastAPI','PostgreSQL','Docker'], time: '2h ago', logo: '🔵', color: '#4285f4' },
  { id: 2, title: 'SDE Intern', company: 'Razorpay', location: 'Bangalore', type: 'Internship', source: 'Internshala', match: 88, skills: ['Python','Django','Redis'], time: '4h ago', logo: '🟢', color: '#22c55e' },
  { id: 3, title: 'Full Stack Developer', company: 'Flipkart', location: 'Remote', type: 'Remote', source: 'Naukri', match: 79, skills: ['React','Node.js','MongoDB'], time: '6h ago', logo: '🟡', color: '#f59e0b' },
  { id: 4, title: 'ML Engineer', company: 'Microsoft', location: 'Hyderabad', type: 'Full-time', source: 'LinkedIn', match: 74, skills: ['Python','PyTorch','LangChain'], time: '8h ago', logo: '🟣', color: '#7c3aed' },
  { id: 5, title: 'DevOps Intern', company: 'Zomato', location: 'Gurgaon', type: 'Internship', source: 'Internshala', match: 68, skills: ['Docker','Kubernetes','AWS'], time: '12h ago', logo: '🔴', color: '#ef4444' },
  { id: 6, title: 'Frontend Developer', company: 'Swiggy', location: 'Remote', type: 'Remote', source: 'Naukri', match: 55, skills: ['React','TypeScript','Next.js'], time: '1d ago', logo: '🟠', color: '#f97316' },
];

const KANBAN_DATA = {
  applied: [
    { title: 'Backend Engineer', company: 'Google', date: 'Apr 22', score: 92, level: 'high' },
    { title: 'SDE Intern', company: 'Razorpay', date: 'Apr 21', score: 88, level: 'high' },
    { title: 'ML Engineer', company: 'Microsoft', date: 'Apr 20', score: 74, level: 'med' },
    { title: 'DevOps Intern', company: 'Zomato', date: 'Apr 19', score: 68, level: 'med' },
  ],
  screening: [
    { title: 'Full Stack Dev', company: 'Flipkart', date: 'Apr 18', score: 79, level: 'high' },
    { title: 'API Developer', company: 'Paytm', date: 'Apr 17', score: 71, level: 'med' },
  ],
  interview: [
    { title: 'Python Developer', company: 'Atlassian', date: 'Apr 15', score: 85, level: 'high' },
  ],
  offer: [
    { title: 'Backend Intern', company: 'PhonePe', date: 'Apr 10', score: 91, level: 'high' },
  ],
};

// ═══════════ NAVBAR SCROLL ═══════════
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ═══════════ HAMBURGER ═══════════
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger?.addEventListener('click', () => {
  navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
  navLinks.style.flexDirection = 'column';
  navLinks.style.position = 'absolute';
  navLinks.style.top = '64px';
  navLinks.style.left = '0';
  navLinks.style.right = '0';
  navLinks.style.background = 'var(--bg2)';
  navLinks.style.padding = '16px';
  navLinks.style.borderBottom = '1px solid var(--border)';
});

// ═══════════ ACTIVE NAV LINK ═══════════
const sections = document.querySelectorAll('.section, .hero');
const navLinkEls = document.querySelectorAll('.nav-link');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinkEls.forEach(l => l.classList.remove('active'));
      const id = entry.target.id;
      document.querySelector(`.nav-link[data-section="${id}"]`)?.classList.add('active');
    }
  });
}, { threshold: 0.3 });
sections.forEach(s => observer.observe(s));

// ═══════════ COUNTER ANIMATION ═══════════
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.dataset.target);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = Math.floor(current).toLocaleString();
    }, 16);
  });
}
const heroObs = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) { animateCounters(); heroObs.disconnect(); }
}, { threshold: 0.5 });
heroObs.observe(document.getElementById('hero'));

// ═══════════ RENDER JOBS ═══════════
function renderJobs(jobs) {
  const list = document.getElementById('feedList');
  list.innerHTML = jobs.map(j => `
    <div class="job-card" data-job-id="${j.id}">
      <div>
        <div class="job-header">
          <div class="job-logo" style="background:${j.color}15;color:${j.color}">${j.logo}</div>
          <div>
            <div class="job-title">${j.title}</div>
            <div class="job-company">${j.company} · ${j.location}</div>
          </div>
        </div>
        <div class="job-tags">
          <span class="job-tag source" style="background:${j.color}15;color:${j.color}">${j.source}</span>
          <span class="job-tag">${j.type}</span>
          ${j.skills.map(s => `<span class="job-tag">${s}</span>`).join('')}
        </div>
      </div>
      <div class="job-right">
        <div>
          <div class="match-score ${j.match >= 80 ? 'high' : j.match >= 60 ? 'med' : 'low'}">${j.match}%</div>
          <div class="match-label">Match</div>
        </div>
        <button class="job-apply-btn" onclick="openApplyModal(${j.id})">Apply ↗</button>
        <div class="job-time">${j.time}</div>
      </div>
    </div>
  `).join('');
}
renderJobs(JOBS);

// ═══════════ FILTER CHIPS ═══════════
document.querySelectorAll('.filter-chips').forEach(group => {
  group.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      group.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
    });
  });
});

document.querySelectorAll('.skill-tag').forEach(tag => {
  tag.addEventListener('click', () => tag.classList.toggle('active'));
});

// ═══════════ RANGE SLIDER ═══════════
const rangeInput = document.getElementById('matchRange');
const rangeVal = document.getElementById('rangeVal');
rangeInput?.addEventListener('input', () => {
  rangeVal.textContent = rangeInput.value + '%+';
});

// ═══════════ APPLY MODAL ═══════════
const modal = document.getElementById('applyModal');
function openApplyModal(id) {
  const job = JOBS.find(j => j.id === id);
  if (!job) return;
  document.getElementById('modalJobTitle').textContent = `Apply — ${job.title}`;
  document.getElementById('modalCompany').textContent = `${job.company} · ${job.location}`;
  modal.classList.add('open');
}
document.getElementById('modalClose')?.addEventListener('click', () => modal.classList.remove('open'));
document.getElementById('modalCancel')?.addEventListener('click', () => modal.classList.remove('open'));
modal?.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });

document.getElementById('modalSubmit')?.addEventListener('click', () => {
  const btn = document.getElementById('modalSubmit');
  btn.innerHTML = '<span class="status-dot active"></span> Submitting...';
  btn.disabled = true;
  setTimeout(() => {
    btn.innerHTML = '✓ Application Submitted!';
    btn.style.background = 'var(--green)';
    setTimeout(() => {
      modal.classList.remove('open');
      btn.innerHTML = '<span class="status-dot active"></span> Submit Application';
      btn.style.background = '';
      btn.disabled = false;
    }, 1500);
  }, 2000);
});

// ═══════════ KANBAN ═══════════
function renderKanban() {
  Object.entries(KANBAN_DATA).forEach(([status, cards]) => {
    const col = document.getElementById('kanban' + status.charAt(0).toUpperCase() + status.slice(1));
    if (!col) return;
    col.innerHTML = cards.map(c => `
      <div class="kanban-card">
        <div class="kanban-card-title">${c.title}</div>
        <div class="kanban-card-company">${c.company}</div>
        <div class="kanban-card-meta">
          <span class="kanban-card-date">${c.date}</span>
          <span class="kanban-card-score ${c.level}">${c.score}%</span>
        </div>
      </div>
    `).join('');
  });
}
renderKanban();

// ═══════════ DROP ZONE ═══════════
const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('resumeFileInput');

dropZone?.addEventListener('click', () => fileInput?.click());
dropZone?.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.classList.add('dragover'); });
dropZone?.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
dropZone?.addEventListener('drop', (e) => {
  e.preventDefault();
  dropZone.classList.remove('dragover');
  simulateParse();
});
fileInput?.addEventListener('change', simulateParse);

function simulateParse() {
  dropZone.innerHTML = `
    <div style="color:var(--teal)">
      <div class="spinner" style="width:32px;height:32px;border:3px solid var(--border2);border-top-color:var(--teal);border-radius:50%;animation:spin 0.8s linear infinite;margin:0 auto 12px"></div>
      <p id="parseStatus">Extracting text...</p>
    </div>
  `;
  const stages = ['Parsing sections...', 'Embedding skills...', 'Computing matches...', 'Done ✓'];
  stages.forEach((s, i) => {
    setTimeout(() => {
      const el = document.getElementById('parseStatus');
      if (el) el.textContent = s;
      if (i === stages.length - 1) {
        dropZone.innerHTML = `
          <div style="color:var(--teal)">
            <div style="font-size:28px;margin-bottom:8px">✓</div>
            <h4>Resume parsed!</h4>
            <p style="font-size:13px;color:var(--text2)">resume_rahul_2025.pdf</p>
          </div>
        `;
      }
    }, (i + 1) * 800);
  });
}

// ═══════════ SMOOTH SCROLL ═══════════
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    target?.scrollIntoView({ behavior: 'smooth' });
  });
});

// ═══════════ SPIN ANIMATION ═══════════
const style = document.createElement('style');
style.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
document.head.appendChild(style);
