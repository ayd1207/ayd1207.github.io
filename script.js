// =========================================================================
// CANLI KOD DEĞİŞİMİ (LIVE CHANGE) AYAR MERKEZİ
// Sunum sırasında hoca hız, yakınlaşma veya yay rengi değişikliği isterse burayı düzenle.
// =========================================================================
const GLOBE_CONFIG = {
    hubLat: 28,
    hubLng: 15,
    homeAltitude: 2.15,        // Başlangıç kamera uzaklığı
    focusAltitude: 1.4,        // Projeye odaklanınca kamera yakınlaşması
    transitionMs: 1050,        // Kameranın seçilen noktaya geçiş süresi (ms)
    autoRotateSpeed: 0.75,     // Kürenin kendi ekseninde dönüş hızı
    arcDashAnimateTime: 1600,  // Işık yaylarının akış hızı (ms)
    polygonAltitude: 0.018     // Yüzey kabartma yüksekliği
};

// =========================================================================
// DÖNEM PROJELERİ (5 GÜNCEL REPO ADRESİ — ŞEHİR İSMİ YOK)
// =========================================================================
const PROJECTS_DATA = [
    {
        id: 1,
        key: '1',
        nodeCode: 'NODE 01',
        title: 'Asset Based Creations',
        shortName: 'Asset Based',
        premise: 'Visual Assets & Composition',
        summary: 'Hazır görsel ve dijital varlıkları bir araya getirerek oluşturduğum etkileşimli sahne ve kompozisyon çalışması.',
        url: 'https://ayd1207.github.io/assetbasedcreations/',
        lat: 34,
        lng: -18,
        color: '#ff5a36',
        gradient: 'linear-gradient(135deg, #162447 0%, #ff5a36 100%)'
    },
    {
        id: 2,
        key: '2',
        nodeCode: 'NODE 02',
        title: 'Reciprocity',
        shortName: 'Reciprocity',
        premise: 'Reciprocity & Dialogue',
        summary: 'Kullanıcının her eylemine anlık karşılık veren, çift yönlü etkileşim ve diyalog odaklı web deneyi.',
        url: 'https://ayd1207.github.io/reciprocity/',
        lat: 18,
        lng: 52,
        color: '#38bdf8',
        gradient: 'linear-gradient(135deg, #0f2027 0%, #38bdf8 100%)'
    },
    {
        id: 3,
        key: '3',
        nodeCode: 'NODE 03',
        title: 'Ritim Oyunu',
        shortName: 'Ritim Oyunu',
        premise: 'Timing & Interactive Play',
        summary: 'Tempo, refleks ve görsel geri bildirimi birleştiren, oyuncuyu hareketin içine çeken etkileşimli ritim oyunu.',
        url: 'https://ayd1207.github.io/ayd1207h/',
        lat: -16,
        lng: 28,
        color: '#f59e0b',
        gradient: 'linear-gradient(135deg, #1f1c2c 0%, #f59e0b 100%)'
    },
    {
        id: 4,
        key: '4',
        nodeCode: 'NODE 04',
        title: 'Feedback',
        shortName: 'Feedback',
        premise: 'Feedback & Response',
        summary: 'Kullanıcı girişlerine anında görsel ve dinamik geri bildirim üreten tepki odaklı etkileşim çalışması.',
        url: 'https://ayd1207.github.io/feedback/',
        lat: 26,
        lng: 118,
        color: '#10b981',
        gradient: 'linear-gradient(135deg, #0d2b22 0%, #10b981 100%)'
    },
    {
        id: 5,
        key: '5',
        nodeCode: 'NODE 05',
        title: 'Temporality',
        shortName: 'Temporality',
        premise: 'Temporality & Flow',
        summary: 'Zaman akışını, değişimi ve sürece bağlı etkileşimi merkeze alan zamansallık odaklı dijital deneyim.',
        url: 'https://ayd1207.github.io/temporality/',
        lat: -12,
        lng: -68,
        color: '#a855f7',
        gradient: 'linear-gradient(135deg, #1e1333 0%, #a855f7 100%)'
    }
];

let world = null;
let isAutoRotating = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let activeProjectId = null;

const inspectorMeta = document.getElementById('inspectorMeta');
const inspectorTitle = document.getElementById('inspectorTitle');
const inspectorDesc = document.getElementById('inspectorDesc');
const inspectorLink = document.getElementById('inspectorLink');
const toggleSpinBtn = document.getElementById('toggleSpinBtn');
const resetViewBtn = document.getElementById('resetViewBtn');
const exploreModeBtn = document.getElementById('exploreModeBtn');
const restorePanelsBtn = document.getElementById('restorePanelsBtn');

// Mobil Menü
const navToggle = document.getElementById('navToggle');
const primaryNav = document.getElementById('primaryNav');
if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
        const expanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', String(!expanded));
        primaryNav.classList.toggle('open');
    });
}

// =========================================================================
// 1. KONTROL BUTONLARI VE PROJE KARTLARINI OLUŞTUR
// =========================================================================
function buildInterface() {
    const nodeButtonsEl = document.getElementById('nodeButtons');
    const projectsGridEl = document.getElementById('projectsGrid');

    PROJECTS_DATA.forEach((proj) => {
        // Hero kontrol butonu
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'node-btn';
        btn.dataset.id = proj.id;
        btn.textContent = `[${proj.key}] ${proj.shortName}`;
        btn.addEventListener('click', () => focusProject(proj.id));
        nodeButtonsEl.appendChild(btn);

        // Portfolio kartı
        const card = document.createElement('article');
        card.className = 'project-card';
        card.innerHTML = `
            <div class="card-banner" style="background: ${proj.gradient};">
                <span class="card-tag">${proj.premise}</span>
                <span class="card-node-id">${proj.nodeCode}</span>
            </div>
            <div class="card-content">
                <div>
                    <h3>${proj.title}</h3>
                    <p>${proj.summary}</p>
                </div>
                <div class="card-actions">
                    <a href="${proj.url}" target="_blank" rel="noopener noreferrer" class="card-btn-link">Projeyi Aç ↗</a>
                    <button type="button" class="card-btn-focus" data-locate="${proj.id}">3B Kürede Odakla</button>
                </div>
            </div>
        `;
        projectsGridEl.appendChild(card);
    });

    document.querySelectorAll('[data-locate]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
            const id = Number(e.currentTarget.getAttribute('data-locate'));
            document.getElementById('hero').scrollIntoView({ behavior: 'smooth' });
            focusProject(id);
        });
    });
}

// =========================================================================
// 2. TAM EKRAN 3B KÜRE (GLOBE.GL) KURULUMU
// =========================================================================
function initFull3DGlobe() {
    const container = document.getElementById('globeViz');
    if (!container || typeof Globe === 'undefined') return;

    const pointsData = PROJECTS_DATA.map((p) => ({
        id: p.id,
        nodeCode: p.nodeCode,
        title: p.title,
        premise: p.premise,
        lat: p.lat,
        lng: p.lng,
        color: p.color,
        altitude: 0.1,
        radius: 0.62
    }));

    // Projeleri birbirine bağlayan sürekli hareketli 3B yaylar
    const arcsData = PROJECTS_DATA.map((p, index) => {
        const next = PROJECTS_DATA[(index + 1) % PROJECTS_DATA.length];
        return {
            projectId: p.id,
            startLat: p.lat,
            startLng: p.lng,
            endLat: next.lat,
            endLng: next.lng,
            color: [p.color, next.color]
        };
    });

    world = Globe()(container)
        .width(window.innerWidth)
        .height(window.innerHeight)
        .backgroundColor('rgba(0,0,0,0)')
        .backgroundImageUrl('https://unpkg.com/three-globe/example/img/night-sky.png')
        .globeImageUrl('https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg')
        .bumpImageUrl('https://unpkg.com/three-globe/example/img/earth-topology.png')
        .showAtmosphere(true)
        .atmosphereColor('#38bdf8')
        .atmosphereAltitude(0.24)
        // 3B Proje Noktaları
        .pointsData(pointsData)
        .pointAltitude('altitude')
        .pointColor('color')
        .pointRadius('radius')
        .pointLabel((d) => `
            <div style="background:rgba(5,9,20,0.92);border:1px solid #38bdf8;color:#f3f5f9;padding:8px 12px;border-radius:8px;font-family:'DM Sans',sans-serif;font-size:12px;">
                <strong style="color:${d.color};">${d.nodeCode} — ${d.title}</strong><br>
                <span>${d.premise}</span>
            </div>
        `)
        .onPointClick((pt) => focusProject(pt.id))
        // 3B Kavisli Bağlantı Yayları
        .arcsData(arcsData)
        .arcColor('color')
        .arcDashLength(0.45)
        .arcDashGap(0.2)
        .arcDashAnimateTime(GLOBE_CONFIG.arcDashAnimateTime)
        .arcAltitudeAutoScale(0.38)
        .arcStroke((d) => (d.projectId === activeProjectId ? 1.4 : 0.65))
        // Nabız Halkaları
        .ringsData(PROJECTS_DATA.map((p) => ({ lat: p.lat, lng: p.lng, color: p.color })))
        .ringColor((d) => d.color)
        .ringMaxRadius(4.2)
        .ringPropagationSpeed(2.0)
        .ringRepeatPeriod(1500);

    // 3B kabartmalı yüzey katmanı
    fetch('https://raw.githubusercontent.com/vasturiano/globe.gl/master/example/datasets/ne_110m_admin_0_countries.geojson')
        .then((res) => res.json())
        .then((countries) => {
            world
                .polygonsData(countries.features.filter((d) => d.properties.ISO_A2 !== 'AQ'))
                .polygonCapColor(() => 'rgba(20, 42, 78, 0.35)')
                .polygonSideColor(() => 'rgba(56, 189, 248, 0.25)')
                .polygonStrokeColor(() => 'rgba(56, 189, 248, 0.55)')
                .polygonAltitude(GLOBE_CONFIG.polygonAltitude);
        })
        .catch(() => {});

    world.pointOfView({
        lat: GLOBE_CONFIG.hubLat,
        lng: GLOBE_CONFIG.hubLng,
        altitude: GLOBE_CONFIG.homeAltitude
    }, 0);

    const controls = world.controls();
    controls.autoRotate = isAutoRotating;
    controls.autoRotateSpeed = GLOBE_CONFIG.autoRotateSpeed;
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    updateSpinButton();

    window.addEventListener('resize', () => {
        if (world) {
            world.width(window.innerWidth);
            world.height(window.innerHeight);
        }
    });
}

// =========================================================================
// 3. RECIPROCITY: SEÇİME VE KAYDIRMAYA TEPKİ VEREN 3B KÜRE DAVRANIŞLARI
// =========================================================================
function focusProject(projectId) {
    const proj = PROJECTS_DATA.find((p) => p.id === projectId);
    if (!proj) return;

    activeProjectId = projectId;

    document.querySelectorAll('.node-btn').forEach((btn) => {
        btn.classList.toggle('active', Number(btn.dataset.id) === projectId);
    });

    inspectorMeta.textContent = `${proj.nodeCode} • ${proj.premise.toUpperCase()}`;
    inspectorTitle.textContent = proj.title;
    inspectorDesc.textContent = proj.summary;
    inspectorLink.textContent = 'Canlı Projeyi Aç ↗';
    inspectorLink.href = proj.url;
    inspectorLink.target = '_blank';
    inspectorLink.rel = 'noopener noreferrer';

    if (world) {
        isAutoRotating = false;
        world.controls().autoRotate = false;
        updateSpinButton();

        world.pointOfView({
            lat: proj.lat,
            lng: proj.lng - 14,
            altitude: GLOBE_CONFIG.focusAltitude
        }, GLOBE_CONFIG.transitionMs);

        world.arcStroke((d) => (d.projectId === activeProjectId ? 1.5 : 0.4));
        world.ringsData([{ lat: proj.lat, lng: proj.lng, color: proj.color }]);
    }
}

function resetToHome() {
    activeProjectId = null;
    document.querySelectorAll('.node-btn').forEach((btn) => btn.classList.remove('active'));

    inspectorMeta.textContent = 'SİSTEM AKTİF • 5 PROJE BAĞLANTISI';
    inspectorTitle.textContent = 'Keşfetmeye Başla';
    inspectorDesc.textContent = '3B küre üzerindeki parlak noktalara tıklayarak veya 1–5 tuşlarını kullanarak projelerim arasında doğrudan geçiş yapabilirsin.';
    inspectorLink.textContent = 'Tüm Projelere Git ↓';
    inspectorLink.href = '#projects';
    inspectorLink.removeAttribute('target');

    if (world) {
        world.pointOfView({
            lat: GLOBE_CONFIG.hubLat,
            lng: GLOBE_CONFIG.hubLng,
            altitude: GLOBE_CONFIG.homeAltitude
        }, GLOBE_CONFIG.transitionMs);

        world.arcStroke(0.65);
        world.ringsData(PROJECTS_DATA.map((p) => ({ lat: p.lat, lng: p.lng, color: p.color })));
    }
}

function updateSpinButton() {
    if (!toggleSpinBtn) return;
    toggleSpinBtn.textContent = isAutoRotating ? 'Dönüş: Açık' : 'Dönüş: Kapalı';
    toggleSpinBtn.setAttribute('aria-pressed', String(isAutoRotating));
}

toggleSpinBtn.addEventListener('click', () => {
    isAutoRotating = !isAutoRotating;
    if (world) world.controls().autoRotate = isAutoRotating;
    updateSpinButton();
});

resetViewBtn.addEventListener('click', resetToHome);

// "Sadece 3B Küreyi Gör" Modu (Agency)
exploreModeBtn.addEventListener('click', () => {
    document.body.classList.add('explore-only');
    restorePanelsBtn.classList.remove('hidden');
});

restorePanelsBtn.addEventListener('click', () => {
    document.body.classList.remove('explore-only');
    restorePanelsBtn.classList.add('hidden');
});

// Sayfa aşağı kaydırıldıkça kürenin irtifasını ve açısını dinamik değiştir
window.addEventListener('scroll', () => {
    if (!world || activeProjectId !== null) return;
    const scrollRatio = Math.min(1, window.scrollY / (document.body.scrollHeight - window.innerHeight || 1));
    world.pointOfView({
        lat: GLOBE_CONFIG.hubLat - scrollRatio * 22,
        lng: GLOBE_CONFIG.hubLng + scrollRatio * 65,
        altitude: GLOBE_CONFIG.homeAltitude + scrollRatio * 0.4
    }, 120);
}, { passive: true });

// Klavye Kısayolları (0: Genel Görünüm, 1–5: Projeler, Escape: Panelleri Geri Getir)
window.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (e.key === '0') resetToHome();
    else if (['1', '2', '3', '4', '5'].includes(e.key)) focusProject(Number(e.key));
    else if (e.key === 'Escape' && document.body.classList.contains('explore-only')) {
        document.body.classList.remove('explore-only');
        restorePanelsBtn.classList.add('hidden');
    }
});

buildInterface();
initFull3DGlobe();
