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