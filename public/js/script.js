/* ============================================
   RAKSHAK — Application Logic
   ============================================ */

// ===== CONSTANTS =====
const STORAGE_KEY = 'rakshak_reports';
const SEED_KEY = 'rakshak_seeded';
const AUTH_KEY = 'rakshak_auth';
const VALID_USERNAME = 'admin';
const VALID_PASSWORD = 'rakshak2026';

const ANNOUNCEMENTS = [
  {
    id: 'ANN-01',
    title: 'Monsoon Road Safety & Pothole Rapid Repair Drive',
    department: 'Municipal Engineering Dept.',
    date: 'Issued Today',
    priority: 'urgent',
    body: 'Citizens are requested to report waterlogging, open manholes, or road cave-ins immediately under the Accident / Infrastructure category for 24-hour dispatch.'
  },
  {
    id: 'ANN-02',
    title: 'Increased Night Patrolling & Streetlight Audit',
    department: 'Smart City Police Command',
    date: 'Active Advisory',
    priority: 'advisory',
    body: 'Joint teams are inspecting non-functional streetlights on arterial ring roads and college corridors. Report dark stretches with exact exit/landmark details.'
  },
  {
    id: 'ANN-03',
    title: '24×7 Integrated Emergency Helpline 112 Active',
    department: 'Emergency Response Center',
    date: 'Standing Notice',
    priority: 'info',
    body: 'For life-threatening emergencies, active fires, or crimes in progress, dial 112 directly before logging a follow-up grievance on RAKSHAK.'
  }
];

const CITY_COORDS = {
  'Bangalore': { lat: 12.9716, lng: 77.5946, label: 'Bangalore' },
  'Gurugram / Delhi NCR': { lat: 28.4595, lng: 77.0266, label: 'Gurugram / Delhi NCR' },
  'Surat': { lat: 21.1702, lng: 72.8311, label: 'Surat' },
  'Chennai': { lat: 13.0827, lng: 80.2707, label: 'Chennai' },
  'Hyderabad': { lat: 17.3850, lng: 78.4867, label: 'Hyderabad' },
  'Mumbai': { lat: 19.0760, lng: 72.8777, label: 'Mumbai' },
  'Pune': { lat: 18.5204, lng: 73.8567, label: 'Pune' },
  'Kolkata': { lat: 22.5726, lng: 88.3639, label: 'Kolkata' },
  'Jaipur': { lat: 26.9124, lng: 75.7873, label: 'Jaipur' },
  'Lucknow': { lat: 26.8467, lng: 80.9462, label: 'Lucknow' },
  'Ahmedabad': { lat: 23.0225, lng: 72.5714, label: 'Ahmedabad' }
};

// ===== DATA LAYER =====
function getReports() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveReports(reports) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
}

function getReportById(id) {
  return getReports().find(r => r.id === id);
}

function addReport(report) {
  const reports = getReports();
  report.id = generateId();
  report.status = 'pending';
  report.createdAt = new Date().toISOString();
  report.updatedAt = report.createdAt;
  report.notes = '';
  reports.unshift(report);
  saveReports(reports);
  return report;
}

function updateReportStatus(id, status, notes) {
  const reports = getReports();
  const report = reports.find(r => r.id === id);
  if (report) {
    if (status !== undefined) report.status = status;
    if (notes !== undefined) report.notes = notes;
    report.updatedAt = new Date().toISOString();
    saveReports(reports);
  }
  return report;
}

function generateId() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let id = 'RK-';
  for (let i = 0; i < 6; i++) {
    id += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return id;
}

// ===== SEED DATA =====
function seedData() {
  if (localStorage.getItem(SEED_KEY)) return;

  const now = new Date();
  const reports = [
    {
      id: 'RK-A7X3K9',
      type: 'theft',
      title: 'Bicycle stolen from apartment parking',
      description: 'My mountain bike (blue Trek Marlin 7) was stolen from the ground floor parking of Sunrise Apartments between 11 PM and 6 AM. The lock was cut. CCTV footage may be available from the building security.',
      severity: 'medium',
      location: 'Sunrise Apartments, Sector 45, Gurugram',
      contact: 'rahul.sharma@email.com',
      phone: '9876543210',
      status: 'progress',
      createdAt: new Date(now - 2 * 86400000).toISOString(),
      updatedAt: new Date(now - 86400000).toISOString(),
      notes: 'CCTV footage collected. Investigation in progress. Two suspects identified.'
    },
    {
      id: 'RK-B4M8P2',
      type: 'accident',
      title: 'Major pothole causing accidents on MG Road',
      description: 'A large pothole (approximately 3 feet wide) has formed on MG Road near the central mall junction. Two motorcycle accidents have already occurred this week. Urgent road repair needed before more people get hurt.',
      severity: 'high',
      location: 'MG Road, Near Central Mall Junction, Bangalore',
      contact: 'priya.patel@email.com',
      phone: '8765432109',
      status: 'pending',
      createdAt: new Date(now - 1 * 86400000).toISOString(),
      updatedAt: new Date(now - 1 * 86400000).toISOString(),
      notes: ''
    },
    {
      id: 'RK-C2N6R5',
      type: 'fire',
      title: 'Electrical fire in abandoned warehouse',
      description: 'Smoke was spotted coming from the abandoned textile warehouse on Industrial Road. The fire seems to have started from old electrical wiring. Fire department was called but the building remains a hazard.',
      severity: 'critical',
      location: 'Industrial Road, Warehouse #14, Surat',
      contact: 'amit.verma@email.com',
      phone: '7654321098',
      status: 'resolved',
      createdAt: new Date(now - 5 * 86400000).toISOString(),
      updatedAt: new Date(now - 3 * 86400000).toISOString(),
      notes: 'Fire department responded within 15 minutes. Building secured and condemned. Electrical lines disconnected by power utility company.'
    },
    {
      id: 'RK-D9J4W7',
      type: 'harassment',
      title: 'Street harassment near college campus',
      description: 'Multiple students have reported being harassed by a group of individuals loitering near the south gate of the engineering college. Incidents occur mostly in the evening hours between 5-8 PM.',
      severity: 'high',
      location: 'South Gate, VIT Engineering College, Chennai',
      contact: 'anita.reddy@email.com',
      phone: '6543210987',
      status: 'progress',
      createdAt: new Date(now - 3 * 86400000).toISOString(),
      updatedAt: new Date(now - 1 * 86400000).toISOString(),
      notes: 'Police patrol increased in the area. CCTV installation approved for the stretch.'
    },
    {
      id: 'RK-E5L2T8',
      type: 'infrastructure',
      title: 'Broken streetlights on Ring Road stretch',
      description: 'A stretch of approximately 500 meters on the Outer Ring Road between exits 12 and 14 has no working streetlights. This has been the case for over two weeks, making it extremely dangerous for night commuters.',
      severity: 'medium',
      location: 'Outer Ring Road, Exit 12-14, Hyderabad',
      contact: 'vikram.singh@email.com',
      phone: '5432109876',
      status: 'pending',
      createdAt: new Date(now - 4 * 86400000).toISOString(),
      updatedAt: new Date(now - 4 * 86400000).toISOString(),
      notes: ''
    },
    {
      id: 'RK-F8H3Q1',
      type: 'other',
      title: 'Illegal dumping of construction waste',
      description: 'Construction waste is being illegally dumped in the empty plot next to the community park. This is creating health hazards and breeding ground for mosquitoes. Multiple complaints to local ward office have gone unanswered.',
      severity: 'low',
      location: 'Plot #23, Near Community Park, Whitefield, Bangalore',
      contact: 'deepa.nair@email.com',
      phone: '4321098765',
      status: 'resolved',
      createdAt: new Date(now - 7 * 86400000).toISOString(),
      updatedAt: new Date(now - 2 * 86400000).toISOString(),
      notes: 'Municipal corporation cleaned the area. Warning issued to the construction company. Regular monitoring scheduled.'
    }
  ];

  saveReports(reports);
  localStorage.setItem(SEED_KEY, 'true');
}

// ===== HELPERS =====
function formatDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  return d.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function formatDateShort(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  return d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' });
}

function getTypeLabel(type) {
  const labels = {
    theft: '🔒 Theft',
    accident: '⚠️ Accident / Hazard',
    fire: '🔥 Fire / Electrical',
    harassment: '🚨 Harassment',
    infrastructure: '🏗️ Infrastructure',
    other: '📋 Other Civic Issue'
  };
  return labels[type] || type;
}

function getTypeIcon(type) {
  const icons = { theft: '🔒', accident: '⚠️', fire: '🔥', harassment: '🚨', infrastructure: '🏗️', other: '📋' };
  return icons[type] || '📋';
}

function getStatusLabel(status) {
  const labels = {
    pending: 'Pending',
    progress: 'Under Review',
    resolved: 'Resolved',
    rejected: 'Rejected'
  };
  return labels[status] || status;
}

function getStatusBadgeClass(status) {
  const classes = {
    pending: 'badge--pending',
    progress: 'badge--progress',
    resolved: 'badge--resolved',
    rejected: 'badge--rejected'
  };
  return classes[status] || '';
}

function getSeverityBadgeClass(severity) {
  return `badge--severity-${severity}`;
}

function escapeHTML(str) {
  if (!str) return '';
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function showToast(message, type = 'success') {
  document.querySelectorAll('.toast').forEach(t => t.remove());
  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.innerHTML = `<span>${type === 'success' ? '✓' : type === 'error' ? '✗' : 'ℹ'}</span> ${escapeHTML(message)}`;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

function isAuthorityLoggedIn() {
  return sessionStorage.getItem(AUTH_KEY) === 'true';
}

// ===== GEOGRAPHICAL AREA & COORDINATE RESOLVER =====
function resolveGeoArea(locationStr) {
  const loc = (locationStr || '').toLowerCase();
  if (loc.includes('bangalore') || loc.includes('bengaluru') || loc.includes('whitefield') || loc.includes('mg road')) {
    return { area: 'Bangalore', ...CITY_COORDS['Bangalore'] };
  }
  if (loc.includes('gurugram') || loc.includes('gurgaon') || loc.includes('delhi') || loc.includes('noida')) {
    return { area: 'Gurugram / Delhi NCR', ...CITY_COORDS['Gurugram / Delhi NCR'] };
  }
  if (loc.includes('surat')) {
    return { area: 'Surat', ...CITY_COORDS['Surat'] };
  }
  if (loc.includes('chennai')) {
    return { area: 'Chennai', ...CITY_COORDS['Chennai'] };
  }
  if (loc.includes('hyderabad')) {
    return { area: 'Hyderabad', ...CITY_COORDS['Hyderabad'] };
  }
  if (loc.includes('mumbai')) {
    return { area: 'Mumbai', ...CITY_COORDS['Mumbai'] };
  }
  if (loc.includes('pune')) {
    return { area: 'Pune', ...CITY_COORDS['Pune'] };
  }
  if (loc.includes('kolkata')) {
    return { area: 'Kolkata', ...CITY_COORDS['Kolkata'] };
  }
  if (loc.includes('jaipur')) {
    return { area: 'Jaipur', ...CITY_COORDS['Jaipur'] };
  }
  if (loc.includes('lucknow')) {
    return { area: 'Lucknow', ...CITY_COORDS['Lucknow'] };
  }
  if (loc.includes('ahmedabad')) {
    return { area: 'Ahmedabad', ...CITY_COORDS['Ahmedabad'] };
  }

  // Deterministic fallback within India for custom locations
  let hash = 0;
  for (let i = 0; i < loc.length; i++) {
    hash = (hash * 31 + loc.charCodeAt(i)) % 10000;
  }
  const lat = 14.5 + (hash % 140) * 0.1;
  const lng = 73.5 + ((hash >> 3) % 120) * 0.1;
  const parts = (locationStr || 'Other Zone').split(',');
  const areaName = parts[parts.length - 1].trim() || 'Other Zone';
  return { area: areaName, lat, lng, label: areaName };
}

// ===== NAVIGATION & ROLE ACCESS =====
function initNav() {
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');

  if (toggle && links) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      links.classList.toggle('active');
    });

    links.querySelectorAll('.navbar__link').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('active');
        links.classList.remove('active');
      });
    });
  }

  window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (nav) {
      nav.classList.toggle('scrolled', window.scrollY > 15);
    }
  });

  updateRoleNavigation();
}

function updateRoleNavigation() {
  const loggedIn = isAuthorityLoggedIn();
  const page = document.body.dataset.page;

  // Toggle role-specific links on public pages
  if (page !== 'authority') {
    document.querySelectorAll('[data-role="authority"]').forEach(el => {
      el.style.display = loggedIn ? 'inline-block' : 'none';
    });

    const authActions = document.getElementById('nav-auth-actions');
    if (authActions) {
      if (loggedIn) {
        authActions.innerHTML = `
          <a href="/authority.html" class="navbar__auth-btn">Authority Dashboard</a>
          <button type="button" class="navbar__auth-btn navbar__auth-btn--outline" id="global-logout-btn">Logout</button>
        `;
        const logoutBtn = document.getElementById('global-logout-btn');
        if (logoutBtn) {
          logoutBtn.addEventListener('click', () => {
            sessionStorage.removeItem(AUTH_KEY);
            showToast('Signed out of Authority session.', 'success');
            updateRoleNavigation();
          });
        }
      } else {
        authActions.innerHTML = `<a href="/authority.html" class="navbar__auth-btn" id="nav-login-link">Authority Login</a>`;
      }
    }
  }
}

// ===== ANNOUNCEMENTS RENDERER =====
function renderAnnouncements(containerId, compact = false) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = ANNOUNCEMENTS.map(ann => {
    const cardClass = ann.priority === 'urgent'
      ? 'announcement-card announcement-card--urgent'
      : ann.priority === 'advisory'
        ? 'announcement-card announcement-card--advisory'
        : 'announcement-card';

    return `
      <article class="${cardClass}">
        <div class="announcement-card__meta">
          <span><strong>${escapeHTML(ann.department)}</strong></span>
          <span>${escapeHTML(ann.date)}</span>
        </div>
        <h3 class="announcement-card__title" style="${compact ? 'font-size:0.92rem;' : ''}">${escapeHTML(ann.title)}</h3>
        <p class="announcement-card__body" style="${compact ? 'font-size:0.82rem;' : ''}">${escapeHTML(ann.body)}</p>
      </article>
    `;
  }).join('');
}

// ===== LANDING PAGE =====
function initLanding() {
  const reports = getReports();
  const total = reports.length;
  const pending = reports.filter(r => r.status === 'pending').length;
  const progress = reports.filter(r => r.status === 'progress').length;
  const resolved = reports.filter(r => r.status === 'resolved').length;
  const rate = total > 0 ? Math.round((resolved / total) * 100) : 0;
  const zones = new Set(reports.map(r => resolveGeoArea(r.location).area)).size;

  const mapValues = {
    'home-live-total': total,
    'home-live-pending': pending,
    'home-live-progress': progress,
    'home-live-resolved': resolved,
    'stat-home-total': total,
    'stat-home-resolved': resolved,
    'stat-home-rate': `${rate}%`,
    'stat-home-zones': Math.max(zones, 1)
  };

  Object.entries(mapValues).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  });

  renderAnnouncements('home-announcements-list', false);
}

// ===== CITIZEN PAGE — MULTI-STEP FORM =====
function initCitizenForm() {
  renderAnnouncements('citizen-announcements-list', true);

  let currentStep = 0;
  const panels = document.querySelectorAll('.wizard__panel');
  const dots = document.querySelectorAll('.wizard__step-dot');
  const lines = document.querySelectorAll('.wizard__step-line');
  const nextBtn = document.getElementById('wizard-next');
  const prevBtn = document.getElementById('wizard-prev');
  const submitBtn = document.getElementById('wizard-submit');
  const wizard = document.querySelector('.wizard');
  const successScreen = document.querySelector('.success-screen');

  if (!panels.length) return;

  const formData = {
    type: '',
    title: '',
    description: '',
    severity: 'medium',
    date: '',
    location: '',
    contact: '',
    phone: '',
    attachments: []
  };

  // File upload handling
  const dropzone = document.getElementById('upload-dropzone');
  const fileInput = document.getElementById('report-evidence');
  const fileList = document.getElementById('upload-file-list');

  function renderSelectedFiles() {
    if (!fileList) return;
    fileList.innerHTML = formData.attachments.map((f, idx) => `
      <div class="upload-file-item">
        <span>📄 ${escapeHTML(f.name)} (${Math.max(1, Math.round(f.size / 1024))} KB)</span>
        <button type="button" class="btn btn--secondary btn--sm" onclick="removeAttachment(${idx})" style="padding:0.15rem 0.45rem;">Remove</button>
      </div>
    `).join('');
  }

  window.removeAttachment = function(index) {
    formData.attachments.splice(index, 1);
    renderSelectedFiles();
  };

  if (dropzone && fileInput) {
    dropzone.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', (e) => {
      const files = Array.from(e.target.files || []);
      files.forEach(file => {
        if (file.size <= 5 * 1024 * 1024) {
          formData.attachments.push({ name: file.name, size: file.size, type: file.type });
        } else {
          showToast(`${file.name} exceeds 5MB limit`, 'error');
        }
      });
      renderSelectedFiles();
      fileInput.value = '';
    });
  }

  function goToStep(step) {
    panels.forEach(p => p.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active', 'completed'));
    lines.forEach(l => l.classList.remove('active'));

    panels[step].classList.add('active');

    for (let i = 0; i < dots.length; i++) {
      if (i < step) {
        dots[i].classList.add('completed');
        dots[i].innerHTML = '✓';
      } else if (i === step) {
        dots[i].classList.add('active');
        dots[i].innerHTML = i + 1;
      } else {
        dots[i].innerHTML = i + 1;
      }
    }

    for (let i = 0; i < lines.length; i++) {
      if (i < step) lines[i].classList.add('active');
    }

    prevBtn.style.display = step === 0 ? 'none' : 'inline-flex';
    nextBtn.style.display = step === panels.length - 1 ? 'none' : 'inline-flex';
    submitBtn.style.display = step === panels.length - 1 ? 'inline-flex' : 'none';

    currentStep = step;
    if (step === panels.length - 1) populateReview();
  }

  function validateStep(step) {
    let valid = true;

    if (step === 0) {
      if (!formData.type) {
        showToast('Please select a complaint category to continue.', 'error');
        valid = false;
      }
    } else if (step === 1) {
      const title = document.getElementById('report-title');
      const desc = document.getElementById('report-description');
      formData.title = title.value.trim();
      formData.description = desc.value.trim();

      title.parentElement.classList.toggle('error', !formData.title);
      desc.parentElement.classList.toggle('error', !formData.description);

      if (!formData.title || !formData.description) {
        valid = false;
        showToast('Please fill in the complaint subject and description.', 'error');
      }
    } else if (step === 2) {
      const location = document.getElementById('report-location');
      const contact = document.getElementById('report-contact');
      const dateField = document.getElementById('report-date');

      formData.location = location.value.trim();
      formData.contact = contact.value.trim();
      formData.phone = document.getElementById('report-phone')?.value.trim() || '';
      formData.date = dateField.value;

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contact);
      location.parentElement.classList.toggle('error', !formData.location);
      contact.parentElement.classList.toggle('error', !emailValid);

      if (!formData.location || !emailValid) {
        valid = false;
        showToast('Please provide a valid location and email address.', 'error');
      }
    }

    return valid;
  }

  function populateReview() {
    const items = {
      'review-type': getTypeLabel(formData.type),
      'review-title': formData.title,
      'review-description': formData.description.length > 140 ? formData.description.substring(0, 140) + '...' : formData.description,
      'review-severity': formData.severity.charAt(0).toUpperCase() + formData.severity.slice(1),
      'review-location': formData.location,
      'review-contact': formData.contact,
      'review-phone': formData.phone || 'Not provided',
      'review-date': formData.date ? formatDateShort(formData.date) : 'Current / Not specified',
      'review-attachments': formData.attachments.length ? formData.attachments.map(a => a.name).join(', ') : 'None'
    };

    Object.entries(items).forEach(([id, value]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = value;
    });
  }

  document.querySelectorAll('.type-card').forEach(card => {
    const selectCard = () => {
      document.querySelectorAll('.type-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      formData.type = card.dataset.type;
    };
    card.addEventListener('click', selectCard);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectCard();
      }
    });
  });

  document.querySelectorAll('.severity-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.severity-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      formData.severity = btn.dataset.severity;
    });
  });

  const defaultSeverityBtn = document.querySelector('.severity-btn[data-severity="medium"]');
  if (defaultSeverityBtn) defaultSeverityBtn.classList.add('active');

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (validateStep(currentStep)) goToStep(currentStep + 1);
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => goToStep(currentStep - 1));
  }

  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      const report = addReport({
        type: formData.type,
        title: formData.title,
        description: formData.description,
        severity: formData.severity,
        location: formData.location,
        contact: formData.contact,
        phone: formData.phone,
        date: formData.date,
        attachments: formData.attachments
      });

      wizard.style.display = 'none';
      successScreen.classList.add('visible');
      document.getElementById('success-ticket-id').textContent = report.id;
      showToast('Complaint registered successfully!', 'success');
    });
  }

  goToStep(0);
}

// ===== REPORT TRACKER & HISTORY =====
function initTracker() {
  const searchInput = document.getElementById('tracker-search');
  const searchBtn = document.getElementById('tracker-search-btn');
  const resultSection = document.getElementById('tracker-result');

  if (!searchInput) return;

  let historyFilter = 'all';

  function searchReport() {
    const query = searchInput.value.trim().toUpperCase();
    if (!query) {
      showToast('Please enter a Complaint Tracking ID', 'error');
      return;
    }

    const report = getReportById(query);
    if (!report) {
      resultSection.classList.remove('visible');
      showToast(`No complaint found with ID "${query}"`, 'error');
      return;
    }

    renderTrackerResult(report);
  }

  function renderTrackerResult(report) {
    document.getElementById('tracker-report-id').textContent = report.id;
    document.getElementById('tracker-report-title').textContent = report.title;
    document.getElementById('tracker-report-type').textContent = getTypeLabel(report.type);
    document.getElementById('tracker-report-severity').innerHTML = `<span class="badge ${getSeverityBadgeClass(report.severity)}">${escapeHTML(report.severity)}</span>`;
    document.getElementById('tracker-report-location').textContent = report.location;
    document.getElementById('tracker-report-date').textContent = formatDate(report.createdAt);
    document.getElementById('tracker-report-updated').textContent = formatDate(report.updatedAt);
    document.getElementById('tracker-report-status').innerHTML = `<span class="badge ${getStatusBadgeClass(report.status)}"><span class="badge__dot"></span>${getStatusLabel(report.status)}</span>`;
    document.getElementById('tracker-report-description').textContent = report.description;

    const attachEl = document.getElementById('tracker-report-attachments');
    if (attachEl) {
      if (report.attachments && report.attachments.length) {
        attachEl.textContent = `Supporting files attached: ${report.attachments.map(a => a.name).join(', ')}`;
      } else {
        attachEl.textContent = '';
      }
    }

    const notesEl = document.getElementById('tracker-report-notes');
    if (notesEl) {
      notesEl.textContent = report.notes || 'No authority notes recorded yet.';
    }

    const timelineSteps = document.querySelectorAll('.timeline__step');
    const progressBar = document.querySelector('.timeline__progress');
    const finalDot = document.getElementById('timeline-final-dot');
    const finalLabel = document.getElementById('timeline-final-label');

    timelineSteps.forEach(s => s.classList.remove('active', 'completed', 'rejected'));

    if (report.status === 'rejected') {
      if (finalDot) finalDot.textContent = '✕';
      if (finalLabel) finalLabel.textContent = 'Rejected';
      timelineSteps[0]?.classList.add('completed');
      timelineSteps[1]?.classList.add('completed');
      timelineSteps[2]?.classList.add('rejected');
      if (progressBar) progressBar.style.width = '80%';
    } else {
      if (finalDot) finalDot.textContent = '✅';
      if (finalLabel) finalLabel.textContent = 'Resolved';
      const statusSteps = ['pending', 'progress', 'resolved'];
      const statusIndex = Math.max(0, statusSteps.indexOf(report.status));
      const progressPercent = statusIndex === 0 ? 0 : statusIndex === 1 ? 40 : 80;

      timelineSteps.forEach((stepEl, i) => {
        if (i < statusIndex) stepEl.classList.add('completed');
        else if (i === statusIndex) stepEl.classList.add('active');
      });
      if (progressBar) progressBar.style.width = progressPercent + '%';
    }

    resultSection.classList.add('visible');
    resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  searchBtn.addEventListener('click', searchReport);
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') searchReport();
  });

  document.querySelectorAll('[data-history-filter]').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('[data-history-filter]').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      historyFilter = tab.dataset.historyFilter;
      renderRecentReports(historyFilter);
    });
  });

  renderRecentReports(historyFilter);
}

function renderRecentReports(filter = 'all') {
  const list = document.getElementById('recent-reports-list');
  if (!list) return;

  let reports = getReports();
  if (filter !== 'all') {
    reports = reports.filter(r => r.status === filter);
  }

  if (reports.length === 0) {
    list.innerHTML = `
      <div class="empty-state">
        <div class="empty-state__icon">📭</div>
        <h3 class="empty-state__title">No complaints found</h3>
        <p class="empty-state__text">No complaints match this status filter.</p>
      </div>
    `;
    return;
  }

  list.innerHTML = reports.map(r => `
    <div class="recent-report-item" onclick="quickTrack('${r.id}')">
      <span class="recent-report-item__id">${r.id}</span>
      <div style="flex: 1; min-width: 180px;">
        <div class="recent-report-item__title">${escapeHTML(r.title)}</div>
        <div class="recent-report-item__meta">${escapeHTML(r.location)} • ${formatDateShort(r.createdAt)}</div>
      </div>
      <span class="badge ${getStatusBadgeClass(r.status)}">
        <span class="badge__dot"></span>
        ${getStatusLabel(r.status)}
      </span>
    </div>
  `).join('');
}

function quickTrack(id) {
  const searchInput = document.getElementById('tracker-search');
  if (searchInput) {
    searchInput.value = id;
    const searchBtn = document.getElementById('tracker-search-btn');
    if (searchBtn) searchBtn.click();
  }
}

// ===== AUTHORITY DASHBOARD & GEOGRAPHICAL HEAT MAP =====
let authorityInitialized = false;
let leafletMap = null;
let leafletLayerGroup = null;
let authorityState = {
  filterStatus: 'all',
  searchQuery: '',
  mapCategory: 'all',
  mapStatus: 'all',
  mapDate: 'all',
  mapArea: 'all',
  selectedArea: null
};

function initAuthority() {
  const reportList = document.getElementById('report-list');
  if (!reportList) return;

  if (!authorityInitialized) {
    authorityInitialized = true;

    // Status filter tabs
    document.querySelectorAll('.filter-tab[data-filter]').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.filter-tab[data-filter]').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        authorityState.filterStatus = tab.dataset.filter;
        renderAuthorityReports();
      });
    });

    // Search
    const searchInput = document.getElementById('authority-search');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        authorityState.searchQuery = e.target.value;
        renderAuthorityReports();
      });
    }

    // Heat map filters
    const catSelect = document.getElementById('heatmap-filter-category');
    const statSelect = document.getElementById('heatmap-filter-status');
    const dateSelect = document.getElementById('heatmap-filter-date');
    const areaSelect = document.getElementById('heatmap-filter-area');
    const resetBtn = document.getElementById('reset-heatmap-filters');

    if (catSelect) catSelect.addEventListener('change', (e) => { authorityState.mapCategory = e.target.value; renderAuthorityIntelligence(); });
    if (statSelect) statSelect.addEventListener('change', (e) => { authorityState.mapStatus = e.target.value; renderAuthorityIntelligence(); });
    if (dateSelect) dateSelect.addEventListener('change', (e) => { authorityState.mapDate = e.target.value; renderAuthorityIntelligence(); });
    if (areaSelect) areaSelect.addEventListener('change', (e) => {
      authorityState.mapArea = e.target.value;
      authorityState.selectedArea = e.target.value === 'all' ? null : e.target.value;
      renderAuthorityIntelligence();
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        authorityState.mapCategory = 'all';
        authorityState.mapStatus = 'all';
        authorityState.mapDate = 'all';
        authorityState.mapArea = 'all';
        authorityState.selectedArea = null;
        if (catSelect) catSelect.value = 'all';
        if (statSelect) statSelect.value = 'all';
        if (dateSelect) dateSelect.value = 'all';
        if (areaSelect) areaSelect.value = 'all';
        renderAuthorityIntelligence();
      });
    }

    // Export CSV
    const exportBtn = document.getElementById('export-csv-btn');
    if (exportBtn) {
      exportBtn.addEventListener('click', exportReportsCSV);
    }

    // Logout
    const logoutBtn = document.getElementById('authority-logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        sessionStorage.removeItem(AUTH_KEY);
        const overlay = document.getElementById('login-overlay');
        if (overlay) overlay.classList.remove('hidden');
        showToast('Logged out of Authority Dashboard.', 'success');
      });
    }
  }

  refreshAuthorityDashboard();
}

function refreshAuthorityDashboard() {
  populateAreaDropdown();
  renderAuthorityKPIs();
  renderPriorityAlerts();
  renderAuthorityIntelligence();
  renderAuthorityReports();
}

function populateAreaDropdown() {
  const areaSelect = document.getElementById('heatmap-filter-area');
  if (!areaSelect) return;
  const current = authorityState.mapArea;
  const areas = Array.from(new Set(getReports().map(r => resolveGeoArea(r.location).area))).sort();
  areaSelect.innerHTML = `<option value="all">All Monitored Areas</option>` +
    areas.map(a => `<option value="${escapeHTML(a)}">${escapeHTML(a)}</option>`).join('');
  areaSelect.value = areas.includes(current) ? current : 'all';
}

function renderAuthorityKPIs() {
  const all = getReports();
  const resolvedList = all.filter(r => r.status === 'resolved');

  let avgText = '—';
  if (resolvedList.length > 0) {
    const totalHours = resolvedList.reduce((sum, r) => {
      const diffMs = Math.max(0, new Date(r.updatedAt) - new Date(r.createdAt));
      return sum + diffMs / 3600000;
    }, 0);
    const avgHours = totalHours / resolvedList.length;
    avgText = avgHours >= 24 ? `${(avgHours / 24).toFixed(1)}d` : `${Math.round(avgHours)}h`;
  }

  const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  setVal('stat-total', all.length);
  setVal('stat-pending', all.filter(r => r.status === 'pending').length);
  setVal('stat-progress', all.filter(r => r.status === 'progress').length);
  setVal('stat-resolved', resolvedList.length);
  setVal('stat-avg-time', avgText);
}

function renderPriorityAlerts() {
  const strip = document.getElementById('priority-alerts-strip');
  const list = document.getElementById('priority-alerts-list');
  if (!strip || !list) return;

  const urgent = getReports().filter(r =>
    (r.severity === 'critical' || r.severity === 'high') &&
    (r.status === 'pending' || r.status === 'progress')
  );

  if (urgent.length === 0) {
    strip.style.display = 'none';
    return;
  }

  strip.style.display = 'flex';
  list.innerHTML = urgent.slice(0, 5).map(r => `
    <button type="button" class="alert-pill" onclick="focusReportCard('${r.id}')">
      ${r.id} • ${escapeHTML(r.severity.toUpperCase())}: ${escapeHTML(r.title.slice(0, 32))}${r.title.length > 32 ? '…' : ''}
    </button>
  `).join('');
}

function focusReportCard(id) {
  const searchInput = document.getElementById('authority-search');
  if (searchInput) {
    searchInput.value = id;
    authorityState.searchQuery = id;
    renderAuthorityReports();
  }
  const card = document.querySelector(`.report-card[data-id="${id}"]`);
  if (card) {
    card.classList.add('expanded');
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

function getFilteredIntelligenceReports() {
  let reports = getReports();
  const now = Date.now();

  if (authorityState.mapCategory !== 'all') {
    reports = reports.filter(r => r.type === authorityState.mapCategory);
  }
  if (authorityState.mapStatus !== 'all') {
    reports = reports.filter(r => r.status === authorityState.mapStatus);
  }
  if (authorityState.mapDate !== 'all') {
    const days = authorityState.mapDate === '24h' ? 1 : authorityState.mapDate === '7d' ? 7 : 30;
    const cutoff = now - days * 86400000;
    reports = reports.filter(r => new Date(r.createdAt).getTime() >= cutoff);
  }
  if (authorityState.mapArea !== 'all') {
    reports = reports.filter(r => resolveGeoArea(r.location).area === authorityState.mapArea);
  }

  return reports;
}

function getIntensityMeta(score) {
  if (score >= 5) return { color: '#dc2626', label: 'High Concentration', tier: 'high' };
  if (score >= 3.5) return { color: '#ea580c', label: 'Medium-High Concentration', tier: 'medhigh' };
  if (score >= 2) return { color: '#eab308', label: 'Moderate Concentration', tier: 'moderate' };
  return { color: '#16a34a', label: 'Low Concentration', tier: 'low' };
}

function computeZoneClusters(reports) {
  const severityWeight = { low: 1, medium: 2, high: 3, critical: 4 };
  const map = new Map();

  reports.forEach(r => {
    const geo = resolveGeoArea(r.location);
    if (!map.has(geo.area)) {
      map.set(geo.area, {
        area: geo.area,
        lat: geo.lat,
        lng: geo.lng,
        reports: [],
        score: 0
      });
    }
    const entry = map.get(geo.area);
    entry.reports.push(r);
    entry.score += severityWeight[r.severity] || 1;
  });

  return Array.from(map.values()).sort((a, b) => b.score - a.score);
}

function renderAuthorityIntelligence() {
  const reports = getFilteredIntelligenceReports();
  const clusters = computeZoneClusters(reports);

  renderHeatMap(clusters);
  renderZoneInspector(clusters);
  renderAnalyticsCharts(reports, clusters);
}

function renderHeatMap(clusters) {
  const mapEl = document.getElementById('authority-heatmap');
  if (!mapEl) return;

  if (typeof window.L !== 'undefined') {
    if (!leafletMap) {
      leafletMap = L.map('authority-heatmap', { scrollWheelZoom: false }).setView([21.15, 78.0], 5);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 18
      }).addTo(leafletMap);
      leafletLayerGroup = L.layerGroup().addTo(leafletMap);
    }

    leafletLayerGroup.clearLayers();

    clusters.forEach(cluster => {
      const intensity = getIntensityMeta(cluster.score);
      const radiusMeters = 35000 + cluster.reports.length * 18000;

      // Outer heat halo
      L.circle([cluster.lat, cluster.lng], {
        radius: radiusMeters * 1.6,
        color: intensity.color,
        weight: 1,
        opacity: 0.35,
        fillColor: intensity.color,
        fillOpacity: 0.22
      }).addTo(leafletLayerGroup);

      // Core hotspot marker
      const core = L.circleMarker([cluster.lat, cluster.lng], {
        radius: 10 + Math.min(cluster.reports.length * 3, 14),
        color: '#ffffff',
        weight: 2,
        fillColor: intensity.color,
        fillOpacity: 0.9
      }).addTo(leafletLayerGroup);

      core.bindTooltip(`${cluster.area} (${cluster.reports.length})`, {
        permanent: true,
        direction: 'top',
        offset: [0, -8]
      });

      const pendingCount = cluster.reports.filter(r => r.status === 'pending').length;
      core.bindPopup(`
        <div style="font-family: Inter, sans-serif; min-width: 180px;">
          <strong style="color:#0b2242;">${escapeHTML(cluster.area)}</strong><br>
          <span style="font-size:12px;color:${intensity.color};font-weight:700;">${intensity.label}</span><br>
          <span style="font-size:12px;">Complaints: <strong>${cluster.reports.length}</strong> (${pendingCount} pending)</span>
        </div>
      `);

      core.on('click', () => {
        authorityState.selectedArea = cluster.area;
        renderZoneInspector(clusters);
      });
    });

    if (clusters.length === 1) {
      leafletMap.setView([clusters[0].lat, clusters[0].lng], 9);
    } else if (clusters.length > 1) {
      const bounds = L.latLngBounds(clusters.map(c => [c.lat, c.lng]));
      leafletMap.fitBounds(bounds.pad(0.25));
    }
  } else {
    // Offline / Fallback interactive SVG Geo-Map
    renderFallbackGeoMap(mapEl, clusters);
  }
}

function renderFallbackGeoMap(container, clusters) {
  const minLat = 8, maxLat = 34, minLng = 68, maxLng = 92;
  const project = (lat, lng) => ({
    x: ((lng - minLng) / (maxLng - minLng)) * 560 + 40,
    y: 360 - ((lat - minLat) / (maxLat - minLat)) * 320
  });

  const nodes = clusters.map(c => {
    const pos = project(c.lat, c.lng);
    const meta = getIntensityMeta(c.score);
    const r = 14 + Math.min(c.reports.length * 4, 18);
    return `
      <g class="svg-hotspot" style="cursor:pointer;" onclick="selectMapZone('${escapeHTML(c.area)}')">
        <circle cx="${pos.x}" cy="${pos.y}" r="${r * 1.9}" fill="${meta.color}" opacity="0.22"></circle>
        <circle cx="${pos.x}" cy="${pos.y}" r="${r}" fill="${meta.color}" stroke="#ffffff" stroke-width="2" opacity="0.9"></circle>
        <text x="${pos.x}" y="${pos.y + 4}" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">${c.reports.length}</text>
        <text x="${pos.x}" y="${pos.y - r - 6}" text-anchor="middle" fill="#0b2242" font-size="11" font-weight="700">${escapeHTML(c.area)}</text>
      </g>
    `;
  }).join('');

  container.innerHTML = `
    <svg viewBox="0 0 640 400" style="width:100%;height:400px;background:#e9eff6;display:block;">
      <defs>
        <pattern id="geoGrid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#d5dfec" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="640" height="400" fill="url(#geoGrid)"/>
      <text x="16" y="24" fill="#475569" font-size="11" font-weight="600">Geographical Complaint Density Grid (Interactive Zone View)</text>
      ${nodes || '<text x="320" y="200" text-anchor="middle" fill="#64748b" font-size="14">No complaints match selected filters</text>'}
    </svg>
  `;
}

window.selectMapZone = function(area) {
  authorityState.selectedArea = area;
  const reports = getFilteredIntelligenceReports();
  const clusters = computeZoneClusters(reports);
  renderZoneInspector(clusters);
};

function renderZoneInspector(clusters) {
  const zoneList = document.getElementById('heatmap-zone-list');
  const detailsEl = document.getElementById('heatmap-selected-details');
  if (!zoneList || !detailsEl) return;

  if (clusters.length === 0) {
    zoneList.innerHTML = `<p style="font-size:0.84rem;color:var(--text-muted);">No locations match the current map filters.</p>`;
    detailsEl.innerHTML = '';
    return;
  }

  zoneList.innerHTML = clusters.map(c => {
    const meta = getIntensityMeta(c.score);
    const active = authorityState.selectedArea === c.area ? 'active' : '';
    return `
      <div class="zone-list-item ${active}" onclick="selectMapZone('${escapeHTML(c.area)}')">
        <div class="zone-list-item__top">
          <span>${escapeHTML(c.area)}</span>
          <span style="color:${meta.color};font-size:0.78rem;">● ${c.reports.length} case${c.reports.length > 1 ? 's' : ''}</span>
        </div>
        <div class="zone-list-item__meta">${meta.label} • Priority Score: ${c.score}</div>
      </div>
    `;
  }).join('');

  const selected = clusters.find(c => c.area === authorityState.selectedArea) || clusters[0];
  if (selected) {
    detailsEl.innerHTML = `
      <div style="border-top:1px solid var(--border-light);padding-top:0.75rem;">
        <h4 style="font-size:0.85rem;color:var(--navy-900);margin-bottom:0.5rem;">
          Complaints in ${escapeHTML(selected.area)} (${selected.reports.length})
        </h4>
        <div style="display:flex;flex-direction:column;gap:0.4rem;">
          ${selected.reports.map(r => `
            <div style="background:#fff;border:1px solid var(--border-light);border-radius:4px;padding:0.45rem 0.6rem;font-size:0.78rem;cursor:pointer;" onclick="focusReportCard('${r.id}')">
              <div style="display:flex;justify-content:space-between;font-weight:700;">
                <span>${r.id}</span>
                <span class="badge ${getStatusBadgeClass(r.status)}" style="padding:0.1rem 0.4rem;font-size:0.7rem;">${getStatusLabel(r.status)}</span>
              </div>
              <div style="color:var(--text-secondary);margin-top:0.15rem;">${escapeHTML(r.title)}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }
}

function renderAnalyticsCharts(reports, clusters) {
  // 1. Trends over last 7 days
  const trendsEl = document.getElementById('chart-trends');
  if (trendsEl) {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(Date.now() - i * 86400000);
      const key = d.toISOString().slice(0, 10);
      const label = d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
      const count = reports.filter(r => (r.createdAt || '').slice(0, 10) === key).length;
      days.push({ label, count });
    }
    const maxCount = Math.max(...days.map(d => d.count), 1);

    trendsEl.innerHTML = `
      <div style="display:flex;align-items:flex-end;justify-content:space-between;gap:0.5rem;height:150px;padding-top:1rem;border-bottom:1px solid var(--border-light);">
        ${days.map(d => {
          const h = Math.max(8, Math.round((d.count / maxCount) * 110));
          return `
            <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:0.35rem;">
              <span style="font-size:0.75rem;font-weight:700;color:var(--navy-900);">${d.count}</span>
              <div style="width:100%;max-width:34px;height:${h}px;background:var(--navy-700);border-radius:4px 4px 0 0;"></div>
            </div>
          `;
        }).join('')}
      </div>
      <div style="display:flex;justify-content:space-between;gap:0.5rem;margin-top:0.45rem;">
        ${days.map(d => `<span style="flex:1;text-align:center;font-size:0.72rem;color:var(--text-muted);">${d.label}</span>`).join('')}
      </div>
    `;
  }

  // 2. Area-wise distribution
  const areasEl = document.getElementById('chart-areas');
  if (areasEl) {
    if (clusters.length === 0) {
      areasEl.innerHTML = `<p style="font-size:0.86rem;color:var(--text-muted);">No area data for selected filters.</p>`;
    } else {
      const maxArea = Math.max(...clusters.map(c => c.reports.length), 1);
      areasEl.innerHTML = clusters.slice(0, 6).map(c => {
        const pct = Math.round((c.reports.length / maxArea) * 100);
        return `
          <div class="bar-row">
            <span class="bar-row__label" title="${escapeHTML(c.area)}">${escapeHTML(c.area)}</span>
            <div class="bar-row__track">
              <div class="bar-row__fill" style="width:${pct}%;"></div>
            </div>
            <span class="bar-row__val">${c.reports.length}</span>
          </div>
        `;
      }).join('');
    }
  }
}

function renderAuthorityReports() {
  const reportList = document.getElementById('report-list');
  if (!reportList) return;

  let reports = getReports();

  if (authorityState.filterStatus !== 'all') {
    reports = reports.filter(r => r.status === authorityState.filterStatus);
  }

  if (authorityState.searchQuery) {
    const q = authorityState.searchQuery.toLowerCase();
    reports = reports.filter(r =>
      r.id.toLowerCase().includes(q) ||
      r.title.toLowerCase().includes(q) ||
      r.type.toLowerCase().includes(q) ||
      r.location.toLowerCase().includes(q)
    );
  }

  if (reports.length === 0) {
    reportList.innerHTML = `
      <div class="empty-state">
        <div class="empty-state__icon">📭</div>
        <h3 class="empty-state__title">No complaints found</h3>
        <p class="empty-state__text">There are no complaints matching your current filters.</p>
      </div>
    `;
    return;
  }

  reportList.innerHTML = reports.map(report => `
    <div class="report-card" data-id="${report.id}" onclick="toggleReportCard(this)">
      <div class="report-card__header">
        <div>
          <div class="report-card__id">${report.id}</div>
          <div class="report-card__title">${escapeHTML(report.title)}</div>
        </div>
        <div class="report-card__badges">
          <span class="badge ${getStatusBadgeClass(report.status)}">
            <span class="badge__dot"></span>
            ${getStatusLabel(report.status)}
          </span>
          <span class="badge ${getSeverityBadgeClass(report.severity)}">${escapeHTML(report.severity)}</span>
        </div>
      </div>
      <div class="report-card__body">${escapeHTML(report.description)}</div>
      <div class="report-card__meta">
        <span class="report-card__meta-item">📍 ${escapeHTML(report.location)}</span>
        <span class="report-card__meta-item">🕒 ${formatDate(report.createdAt)}</span>
        <span class="report-card__meta-item">${getTypeLabel(report.type)}</span>
      </div>
      <div class="report-card__details">
        <div class="report-card__detail-grid">
          <div class="report-card__detail-item">
            <div class="report-card__detail-label">Citizen Email</div>
            <div class="report-card__detail-value">${escapeHTML(report.contact)}</div>
          </div>
          <div class="report-card__detail-item">
            <div class="report-card__detail-label">Phone</div>
            <div class="report-card__detail-value">${escapeHTML(report.phone || 'Not provided')}</div>
          </div>
          <div class="report-card__detail-item">
            <div class="report-card__detail-label">Submitted</div>
            <div class="report-card__detail-value">${formatDate(report.createdAt)}</div>
          </div>
          <div class="report-card__detail-item">
            <div class="report-card__detail-label">Last Updated</div>
            <div class="report-card__detail-value">${formatDate(report.updatedAt)}</div>
          </div>
        </div>
        <div class="report-card__actions">
          <select class="form-select" onchange="handleStatusChange('${report.id}', this.value)" onclick="event.stopPropagation()">
            <option value="pending" ${report.status === 'pending' ? 'selected' : ''}>Pending</option>
            <option value="progress" ${report.status === 'progress' ? 'selected' : ''}>Under Review / In Progress</option>
            <option value="resolved" ${report.status === 'resolved' ? 'selected' : ''}>Resolved</option>
            <option value="rejected" ${report.status === 'rejected' ? 'selected' : ''}>Rejected</option>
          </select>
          <button type="button" class="btn btn--sm btn--primary" onclick="event.stopPropagation(); saveNotes('${report.id}')">Save Notes</button>
        </div>
        <div class="report-card__notes">
          <label class="form-label" for="notes-${report.id}">Official Investigation Notes</label>
          <textarea class="form-textarea" id="notes-${report.id}" placeholder="Enter official investigation remarks or action taken..." onclick="event.stopPropagation()">${escapeHTML(report.notes || '')}</textarea>
        </div>
      </div>
    </div>
  `).join('');
}

function toggleReportCard(card) {
  card.classList.toggle('expanded');
}

function handleStatusChange(id, status) {
  updateReportStatus(id, status);
  showToast(`Complaint ${id} updated to "${getStatusLabel(status)}"`, 'success');
  refreshAuthorityDashboard();
}

function saveNotes(id) {
  const textarea = document.getElementById(`notes-${id}`);
  if (textarea) {
    updateReportStatus(id, undefined, textarea.value);
    showToast('Official notes saved successfully.', 'success');
    refreshAuthorityDashboard();
  }
}

function exportReportsCSV() {
  const reports = getReports();
  const headers = ['ID', 'Category', 'Title', 'Severity', 'Status', 'Location', 'CreatedAt', 'UpdatedAt', 'Notes'];
  const rows = reports.map(r => [
    r.id, r.type, r.title, r.severity, getStatusLabel(r.status), r.location, r.createdAt, r.updatedAt, r.notes || ''
  ].map(v => `"${String(v).replace(/"/g, '""')}"`).join(','));

  const csv = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `rakshak-grievances-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('CSV report exported.', 'success');
}

// ===== AUTHORITY LOGIN =====
function initAuthorityLogin() {
  const overlay = document.getElementById('login-overlay');
  const loginBtn = document.getElementById('login-btn');
  const usernameInput = document.getElementById('login-username');
  const passwordInput = document.getElementById('login-password');
  const errorMsg = document.getElementById('login-error');

  if (!overlay) return;

  if (isAuthorityLoggedIn()) {
    overlay.classList.add('hidden');
    initAuthority();
    return;
  }

  function attemptLogin() {
    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    if (username === VALID_USERNAME && password === VALID_PASSWORD) {
      sessionStorage.setItem(AUTH_KEY, 'true');
      overlay.classList.add('hidden');
      initAuthority();
      showToast('Welcome, Officer. Authority Dashboard unlocked.', 'success');
    } else {
      errorMsg.classList.add('visible');
      passwordInput.value = '';
      passwordInput.focus();
      const card = overlay.querySelector('.login-card');
      card.style.animation = 'none';
      card.offsetHeight;
      card.style.animation = 'shake 0.4s ease';
    }
  }

  loginBtn.addEventListener('click', attemptLogin);
  [usernameInput, passwordInput].forEach(input => {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') attemptLogin();
      errorMsg.classList.remove('visible');
    });
  });
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
  seedData();
  initNav();

  const page = document.body.dataset.page;
  switch (page) {
    case 'home':
      initLanding();
      break;
    case 'citizen':
      initCitizenForm();
      break;
    case 'authority':
      initAuthorityLogin();
      break;
    case 'tracker':
      initTracker();
      break;
  }
});
