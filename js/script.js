
// เครื่องมือค้นหาองค์ประกอบ HTML
const $ = s => document.querySelector(s);

// อ่านและบันทึกการตั้งค่าด้วย LocalStorage
const get = (k, d) => { try {
    return localStorage.getItem(k) || d;
}
catch {
    return d;
} };

const save = (k, v) => { try {
    localStorage.setItem(k, v);
}
catch { } };
let lang = get('portfolio-language', 'th') === 'en' ? 'en' : 'th';
let theme = get('portfolio-theme', matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') === 'dark' ? 'dark' : 'light';

const t = (th, en) => lang === 'th' ? th : en;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const tr = o => esc(o?.[lang] || '');

// รายการเมนูสองภาษา
const sections = [['home', 'หน้าแรก', 'Home'], ['about', 'เกี่ยวกับฉัน', 'About'], ['education', 'การศึกษา', 'Education'], ['skills', 'ทักษะ', 'Skills'], ['experience', 'ประสบการณ์', 'Experience'], ['projects', 'ผลงาน', 'Projects'], ['certificates', 'เกียรติบัตร', 'Certificates'], ['contact', 'ติดต่อ', 'Contact']];

// สร้างรูปภาพ ปุ่ม และส่วนประกอบที่ใช้ซ้ำ
const media = (src, label, extra = '') => src ? `<img class="media ${extra}" src="${esc(src)}" alt="${esc(label)}" loading="lazy">` : `<div class="media placeholder ${extra}">${esc(label)}</div>`;
const link = (url, label, download = false) => url ? `<a class="btn" href="${esc(url)}" ${download ? 'download' : 'target="_blank" rel="noopener noreferrer"'}>${label}</a>` : `<button type="button" data-missing>${label}</button>`;
const tags = items => items.map(x => `<span class="tag">${esc(x)}</span>`).join('');
const timeline = items => `<div class="timeline">${items.map(x => `<article class="card">
            <small class="eyebrow">${esc(x.date)}</small>
            <h3>${tr(x.title)}</h3>
            <p>${tr(x.detail)}</p>
            </article>`).join('')}</div>`;
// ข้อความกำกับหัวข้อ เพื่อไม่ให้ซ้ำกับหัวข้อหลัก
const sectionLabels = {
    about: 'INTRODUCTION',
    education: 'ACADEMIC BACKGROUND',
    skills: 'WHAT I CAN DO',
    experience: 'CAREER JOURNEY',
    projects: 'MY WORK',
    certificates: 'ACHIEVEMENTS',
    contact: 'GET IN TOUCH'
};

const section = (id, body) => {
    const s = sections.find(x => x[0] === id);

    return `
        <section id="${id}" class="reveal">
            <div class="eyebrow">${esc(sectionLabels[id] || '')}</div>
            <h2>${t(s[1], s[2])}</h2>
            ${body}
        </section>`;
};

let observer;

// แสดงเนื้อหาทั้งหมดตามภาษาที่เลือก
function render() {
    document.documentElement.lang = lang;
    $('#language').textContent = t('EN', 'TH');
    $('#links').innerHTML = sections.map(s => `<a href="#${s[0]}">${t(s[1], s[2])}</a>`).join('');
    $('#content').innerHTML = `<section class="hero" id="home">
            <div>
            <div class="eyebrow">${t('ยินดีต้อนรับ', 'Hello, welcome')}</div>
            <h1>${tr(profile.name)}</h1>
            <div class="role">${tr(profile.role)}</div>
            <p>${tr(profile.intro)}</p>
            <div class="actions">
            <a class="btn primary" href="#projects">${t('ดูผลงาน', 'View projects')}</a></div>
            </div>${media(profile.photo, t('รูปโปรไฟล์', 'Profile photo'), 'portrait')}</section>` +
        section('about', `<p>${tr(profile.about)}</p>`) +
        section('education', timeline(profile.education)) +
        section('skills', `<div class="grid">${profile.skills.map(x => `<article class="card">
            <h3>${esc(x.title)}</h3>
            <p>${tr(x.detail)}</p>
            </article>`).join('')}</div>
            <h3>${t('เครื่องมือ', 'Tools')}</h3>${tags(profile.tools)}<h3>Soft Skills</h3>
            <p>${tr(profile.softSkills)}</p>`) +
        section('experience', timeline(profile.experience)) +
        section('projects', `<div class="grid">${profile.projects.map((x, i) => `<article class="card">${media(x.image, t('รูปผลงาน', 'Project image'))}<h3>${tr(x.title)}</h3>
            <p>${tr(x.summary)}</p>${tags(x.stack)}<div class="actions">
            <button data-project="${i}">${t('รายละเอียด', 'Details')}</button>${link(x.demo, 'Live Demo')}${link(x.code, 'Code')}</div>
            </article>`).join('')}</div>`) +
        section('certificates', `<div class="grid">${profile.certificates.map((x, i) => `<article class="card">${media(x.image, t('รูปเกียรติบัตร', 'Certificate image'))}<h3>${tr(x.title)}</h3>
            <p>${tr(x.detail)}</p>
            <button data-cert="${i}">${t('ขยายภาพ', 'Enlarge')}</button>
            </article>`).join('')}</div>`) +
        section('contact', `
    <div class="card">
        <p>${t('อีเมล', 'Email')}: ${esc(profile.email)}<br>${t('โทรศัพท์', 'Phone')}: ${esc(profile.phone)}</p>

        <div class="actions">
            ${link(profile.email ? 'mailto:' + profile.email : '', t('อีเมล', 'Email'))}

            ${link(profile.phone ? 'tel:' + profile.phone : '', t('โทรศัพท์', 'Call'))}

            ${link(profile.github, 'GitHub')}
        </div>
    </div>
`);
    $('#footer').textContent = `© ${new Date().getFullYear()} ${profile.name[lang]} · Portfolio`;
    document.querySelectorAll('.grid').forEach(g => Array.from(g.children).forEach((c, i) => c.style.setProperty('--delay', `${Math.min(i, 8) * 90}ms`)));
    observer?.disconnect();
    if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        observer = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) {
            e.target.classList.remove('pending');
            e.target.classList.add('arrived');
            observer.unobserve(e.target);
        } }), { threshold: 0.08 });
        document.querySelectorAll('.reveal').forEach(e => { if (e.getBoundingClientRect().top > innerHeight) {
            e.classList.add('pending');
            observer.observe(e);
        } });
    }
}

// เปลี่ยนธีมเว็บไซต์
function applyTheme() { document.documentElement.dataset.theme = theme; $('#theme').textContent = theme === 'dark' ? '☀' : '☾'; }

// เปิดหน้าต่างรายละเอียด
function show(html) { $('#modal-content').innerHTML = html; if (!$('#modal').open)
    $('#modal').showModal(); }
$('#close').onclick = () => $('#modal').close();
$('#modal').addEventListener('click', e => { if (e.target === $('#modal'))
    $('#modal').close(); });

$('#theme').onclick = () => { theme = theme === 'dark' ? 'light' : 'dark'; save('portfolio-theme', theme); applyTheme(); };
$('#language').onclick = () => { lang = lang === 'th' ? 'en' : 'th'; save('portfolio-language', lang); render(); };

$('#menu').onclick = () => { const open = $('#links').classList.toggle('open'); $('#menu').setAttribute('aria-expanded', open); };
$('#links').onclick = e => { if (e.target.closest('a')) {
    $('#links').classList.remove('open');
    $('#menu').setAttribute('aria-expanded', 'false');
} };

// จัดการปุ่มผลงานและเกียรติบัตร
document.addEventListener('click', e => { const b = e.target.closest('button'); if (!b)
    return; if (b.hasAttribute('data-missing'))
    show(`<p>${t('ยังไม่ได้กำหนดไฟล์หรือลิงก์ กรุณาแก้ไข js/data.js', 'File or link not configured. Edit js/data.js.')}</p>`); if (b.hasAttribute('data-project')) {
    const x = profile.projects[Number(b.dataset.project)];
    show(`${media(x.image, t('รูปผลงาน', 'Project image'))}<h2>${tr(x.title)}</h2>
            <p>${tr(x.detail)}</p>${tags(x.stack)}<div class="actions">${link(x.demo, 'Live Demo')}${link(x.code, 'Code')}</div>`);
} if (b.hasAttribute('data-cert')) {
    const x = profile.certificates[Number(b.dataset.cert)];
    show(`<h2>${tr(x.title)}</h2>${media(x.image, t('ยังไม่ได้เพิ่มรูปเกียรติบัตร', 'Certificate image not added'))}<p>${tr(x.detail)}</p>`);
} });

applyTheme();
render();
// Scroll progress, active navigation and back-to-top.
function updateScroll() { const max = document.documentElement.scrollHeight - innerHeight; $('#progress').style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0})`; $('#backtop').hidden = scrollY < 450; let active = 'home'; document.querySelectorAll('main section').forEach(s => { if (s.getBoundingClientRect().top <= 160)
    active = s.id; }); document.querySelectorAll('#links a').forEach(a => { const on = a.hash === '#' + active; a.classList.toggle('active', on); if (on)
    a.setAttribute('aria-current', 'location');
else
    a.removeAttribute('aria-current'); }); }
let ticking = false;
function scheduleScroll() { if (!ticking) {
    ticking = true;
    requestAnimationFrame(() => { updateScroll(); ticking = false; });
} }
window.addEventListener('scroll', scheduleScroll, { passive: true });
window.addEventListener('resize', scheduleScroll);
$('#language').addEventListener('click', scheduleScroll);
$('#backtop').onclick = () => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
updateScroll();

// ===== Motion upgrade: hero, marquee, card spotlight/tilt =====
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.body.insertAdjacentHTML('afterbegin', '<div class="blobs" aria-hidden="true"><i class="blob b1"></i><i class="blob b2"></i></div>');
function enhance() {
    const hero = $('#home'); if (!hero) return;
    hero.querySelector('.eyebrow')?.insertAdjacentHTML('beforebegin', `<div class="status"><i></i>${t('สนใจฝึกงาน เม.ย. 2570 – ก.พ. 2571', 'Seeking internship Apr 2027 – Feb 2028')}</div>`);
    const role = hero.querySelector('.role');
    if (role && !calm) {
        const full = Array.from(role.textContent); role.style.minHeight = role.offsetHeight + 'px'; role.textContent = ''; role.classList.add('typing'); let i = 0;
        const tick = () => { role.textContent = full.slice(0, ++i).join(''); i < full.length ? setTimeout(tick, 55) : setTimeout(() => role.classList.remove('typing'), 2500); };
        setTimeout(tick, 500);
    }
    const p = hero.querySelector('.portrait');
    if (p) {
        const w = document.createElement('div'); w.className = 'portrait-wrap'; p.replaceWith(w); w.append(p);
        profile.skills.slice(0, 4).forEach((s, i) => { const c = document.createElement('span'); c.className = `chip c${i + 1}`; c.textContent = s.title; c.style.animationDelay = `${-i * 1.1}s`; w.append(c); });
    }
    const words = [...profile.skills.map(s => s.title), ...profile.tools];
    hero.insertAdjacentHTML('afterend', `<div class="marquee" aria-hidden="true"><div class="marquee-track">${Array(6).fill(words).flat().map(x => `<span>${esc(x)}</span>`).join('')}</div></div>`);
}
const baseRender = render; render = function () { baseRender(); enhance(); }; enhance();

let hot = null;
document.addEventListener('pointermove', e => {
    const c = e.target.closest?.('.card');
    if (hot && hot !== c) { hot.style.removeProperty('--rx'); hot.style.removeProperty('--ry'); }
    hot = c; if (!c || e.pointerType === 'touch') return;
    const r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    c.style.setProperty('--mx', x + 'px'); c.style.setProperty('--my', y + 'px');
    if (!calm && c.closest('#projects,#certificates')) { c.style.setProperty('--rx', ((.5 - y / r.height) * 7).toFixed(2) + 'deg'); c.style.setProperty('--ry', ((x / r.width - .5) * 9).toFixed(2) + 'deg'); }
});

// ===== Skills: icon badge + watermark =====
function enhanceSkills() {
    const G = { html: '</>', css: '{ }', javascript: 'JS', react: '⚛' };
    document.querySelectorAll('#skills .grid .card').forEach((c, i) => {
        const n = c.querySelector('h3').textContent, g = G[n.toLowerCase()] || n[0];
        const d = document.createElement('div'); d.className = 'ico'; d.textContent = g; d.setAttribute('aria-hidden', 'true');
        c.dataset.g = g; c.style.setProperty('--i', i); c.prepend(d);
    });
}
const baseRender2 = render; render = function () { baseRender2(); enhanceSkills(); }; enhanceSkills();
