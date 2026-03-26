// ── utils.js — Shared helpers (MongoDB edition) ──────────────

const API_BASE = '/api';

/* ── Auth ─────────────────────────────────── */
const Auth = {
    getToken : ()  => localStorage.getItem('atd_token'),
    getUser  : ()  => { try { return JSON.parse(localStorage.getItem('atd_user')); } catch { return null; } },
    save     : (t, u) => { localStorage.setItem('atd_token', t); localStorage.setItem('atd_user', JSON.stringify(u)); },
    clear    : ()  => { localStorage.removeItem('atd_token'); localStorage.removeItem('atd_user'); },
    isLoggedIn: () => !!localStorage.getItem('atd_token'),
    requireAuth: (role) => {
        const t = localStorage.getItem('atd_token');
        const u = Auth.getUser();
        if (!t || !u) { window.location.href = '/login.html'; return false; }
        if (role && u.role !== role) { Auth.byRole(u.role); return false; }
        return true;
    },
    byRole: (r) => {
        const map = { student: '/student.html', faculty: '/faculty.html', admin: '/admin.html' };
        window.location.href = map[r] || '/login.html';
    },
    logout: () => { Auth.clear(); window.location.href = '/login.html'; },
};

/* ── API ──────────────────────────────────── */
const API = {
    req: async (method, path, body) => {
        const opts = { method, headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${Auth.getToken()}` } };
        if (body) opts.body = JSON.stringify(body);
        const res = await fetch(API_BASE + path, opts);
        return res.json();
    },
    get:    (p)    => API.req('GET',    p),
    post:   (p, b) => API.req('POST',   p, b),
    put:    (p, b) => API.req('PUT',    p, b),
    delete: (p)    => API.req('DELETE', p),
};

/* ── Toast ────────────────────────────────── */
const Toast = {
    _box: null,
    init() {
        if (!document.getElementById('toast-box')) {
            this._box = document.createElement('div');
            this._box.id = 'toast-box';
            document.body.appendChild(this._box);
        } else { this._box = document.getElementById('toast-box'); }
    },
    show(msg, type = 'info', ms = 3400) {
        if (!this._box) this.init();
        const icons = { success: '✓', error: '✕', info: 'ℹ' };
        const t = document.createElement('div');
        t.className = `toast ${type}`;
        t.innerHTML = `<span>${icons[type]||'ℹ'}</span>${msg}`;
        this._box.appendChild(t);
        setTimeout(() => { t.style.cssText = 'opacity:0;transition:opacity .3s'; setTimeout(() => t.remove(), 300); }, ms);
    },
    success: (m) => Toast.show(m, 'success'),
    error:   (m) => Toast.show(m, 'error'),
    info:    (m) => Toast.show(m, 'info'),
};

/* ── Modal ────────────────────────────────── */
const Modal = {
    open:     (id) => document.getElementById(id)?.classList.add('open'),
    close:    (id) => document.getElementById(id)?.classList.remove('open'),
    closeAll: ()   => document.querySelectorAll('.modal-ov').forEach(m => m.classList.remove('open')),
};
document.addEventListener('click', e => { if (e.target.classList.contains('modal-ov')) Modal.closeAll(); });

/* ── Format date ──────────────────────────── */
function fmtDate(d) {
    if (!d) return '—';
    return new Date(d).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
}

/* ── Sidebar user ─────────────────────────── */
function fillSidebarUser() {
    const u = Auth.getUser();
    if (!u) return;
    const n = document.getElementById('sb-name');
    const r = document.getElementById('sb-role');
    if (n) n.textContent = u.name;
    if (r) { r.textContent = u.role.charAt(0).toUpperCase() + u.role.slice(1); r.className = `sb-role b-${u.role}`; }
}

/* ── PDF download (fetch + blob) ──────────── */
function dlPDF(id) {
    fetch(`${API_BASE}/announcements/${id}/pdf`, { headers: { 'Authorization': `Bearer ${Auth.getToken()}` } })
        .then(r => r.blob())
        .then(b => {
            const a = document.createElement('a');
            a.href = URL.createObjectURL(b);
            a.download = `announcement_${id}.pdf`;
            a.click();
            URL.revokeObjectURL(a.href);
            Toast.success('PDF downloaded!');
        })
        .catch(() => Toast.error('PDF download failed.'));
}

/* ── Section switcher helper ──────────────── */
function activateNav(el) {
    document.querySelectorAll('.sb-nav a').forEach(a => a.classList.remove('active'));
    if (el) el.classList.add('active');
}

Toast.init();
