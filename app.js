window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }

document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.getElementById('navToggle');
    const mobileDrawer = document.getElementById('mobileDrawer');
    if (navToggle && mobileDrawer) {
        navToggle.addEventListener('click', () => {
            const isOpen = mobileDrawer.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', String(isOpen));
            navToggle.innerHTML = isOpen
                ? '<i class="fa-solid fa-xmark"></i>'
                : '<i class="fa-solid fa-bars"></i>';
        });
        mobileDrawer.querySelectorAll('a').forEach((a) => {
            a.addEventListener('click', () => {
                mobileDrawer.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
                navToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
            });
        });
    }

    document.querySelectorAll('.faq-item .faq-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.faq-item');
            const isOpen = item.classList.contains('open');
            document.querySelectorAll('.faq-item').forEach((el) => {
                el.classList.remove('open');
                el.querySelector('.faq-btn')?.setAttribute('aria-expanded', 'false');
            });
            if (!isOpen) {
                item.classList.add('open');
                btn.setAttribute('aria-expanded', 'true');
            }
        });
    });

    const legalTexts = {
        gizlilik: {
            title: 'Gizlilik Politikası',
            body: 'Nova Tadilat Antalya (NOVA GLOBAL BİLİŞİM TURİZM ORGANİZASYON DANIŞMANLIK VE LİMİTED ŞİRKETİ), keşif ve iletişim taleplerinizde paylaştığınız bilgileri yalnızca yerinde keşif planlaması ve fiyat teklifi hazırlamak için kullanır.'
        },
        kvkk: {
            title: 'KVKK Aydınlatma Metni',
            body: '6698 sayılı Kanun kapsamında telefon veya WhatsApp üzerinden paylaştığınız ad, telefon ve proje bilgileri yalnızca keşif ve sözleşme süreçleri için işlenir. Bilgi ve silme talepleriniz için 0507 087 17 89 üzerinden ulaşabilirsiniz.'
        },
        cerez: {
            title: 'Çerez Politikası',
            body: 'Bu site performans ölçümü ve anonim ziyaretçi istatistikleri için Google Analytics 4 çerezleri kullanır. Tarayıcı ayarlarınızdan çerezleri dilediğiniz zaman kapatabilirsiniz.'
        }
    };

    const legalModal = document.getElementById('legalModal');
    const legalTitle = document.getElementById('legalModalTitle');
    const legalBody = document.getElementById('legalModalBody');
    const legalClose = document.getElementById('legalClose');
    if (legalModal && legalTitle && legalBody) {
        document.querySelectorAll('.legal-btn').forEach((b) => {
            b.addEventListener('click', () => {
                const key = b.getAttribute('data-legal');
                const entry = legalTexts[key] || legalTexts.gizlilik;
                legalTitle.textContent = entry.title;
                legalBody.textContent = entry.body;
                legalModal.classList.add('open');
            });
        });
        legalClose?.addEventListener('click', () => legalModal.classList.remove('open'));
        legalModal.addEventListener('click', (e) => {
            if (e.target === legalModal) legalModal.classList.remove('open');
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && legalModal.classList.contains('open')) {
                legalModal.classList.remove('open');
            }
        });
    }

    const projectType = document.getElementById('projectType');
    const projectArea = document.getElementById('projectArea');
    const projectScope = document.getElementById('projectScope');
    const projectDistrict = document.getElementById('projectDistrict');
    const totalEstimateVal = document.getElementById('totalEstimateVal');
    const calcRecap = document.getElementById('calcRecap');
    const btnBookDiscovery = document.getElementById('btnBookDiscovery');

    function getLabel(selectEl, fallback) {
        if (!selectEl || selectEl.selectedIndex < 0) return fallback;
        return selectEl.options[selectEl.selectedIndex].text.trim();
    }

    function updateRecap() {
        if (!calcRecap) return;
        const chips = [
            getLabel(projectType, 'Komple Daire'),
            getLabel(projectArea, '85 - 130 m²'),
            getLabel(projectScope, 'Üst Segment'),
            getLabel(projectDistrict, 'Muratpaşa / Lara')
        ];
        calcRecap.innerHTML = chips.map((c) => `<span class="recap-chip">${c}</span>`).join('');
    }

    function calculateEstimate() {
        if (!projectType || !projectArea || !projectScope || !totalEstimateVal) return;
        const baseVal = parseInt(projectType.value, 10) || 250000;
        const areaMult = parseFloat(projectArea.value) || 1.0;
        const scopeMult = parseFloat(projectScope.value) || 1.0;
        const total = Math.round(baseVal * areaMult * scopeMult);
        totalEstimateVal.textContent = '₺' + total.toLocaleString('tr-TR');
        updateRecap();
    }

    document.querySelectorAll('[data-sync-select]').forEach((group) => {
        const selectEl = document.getElementById(group.getAttribute('data-sync-select'));
        if (!selectEl) return;
        group.querySelectorAll('button[data-value]').forEach((btn) => {
            btn.addEventListener('click', () => {
                group.querySelectorAll('button[data-value]').forEach((b) => b.classList.remove('active'));
                btn.classList.add('active');
                selectEl.value = btn.getAttribute('data-value');
                selectEl.dispatchEvent(new Event('change'));
            });
        });
    });

    projectType?.addEventListener('change', calculateEstimate);
    projectArea?.addEventListener('change', calculateEstimate);
    projectScope?.addEventListener('change', calculateEstimate);
    projectDistrict?.addEventListener('change', updateRecap);

    btnBookDiscovery?.addEventListener('click', () => {
        const typeText = getLabel(projectType, 'Komple Daire');
        const areaText = getLabel(projectArea, '85 - 130 m²');
        const scopeText = getLabel(projectScope, 'Üst Segment');
        const districtText = getLabel(projectDistrict, 'Muratpaşa / Lara');
        const priceText = totalEstimateVal ? totalEstimateVal.textContent : '₺250.000';
        const val = parseInt(priceText.replace(/\D/g, ''), 10) || 250000;

        gtag('event', 'generate_lead', {
            conversion_type: 'whatsapp_discovery',
            lead_category: 'Tadilat Keşif',
            value: val,
            currency: 'TRY'
        });

        const message = `Merhaba, Antalya tadilat için ücretsiz keşif talep ediyorum.%0AProje: ${encodeURIComponent(typeText)}%0AAlan: ${encodeURIComponent(areaText)}%0ASeviye: ${encodeURIComponent(scopeText)}%0Aİlçe: ${encodeURIComponent(districtText)}%0ATahmini bütçe: ${encodeURIComponent(priceText)}`;
        window.open(`https://wa.me/905070871789?text=${message}`, '_blank');
    });

    document.addEventListener('click', (event) => {
        const link = event.target.closest && event.target.closest('a[href^="tel:"], a[href*="wa.me/"]');
        if (!link) return;
        const isPhone = link.getAttribute('href').startsWith('tel:');
        gtag('event', isPhone ? 'contact_phone_click' : 'contact_whatsapp_click', {
            lead_category: isPhone ? 'Tadilat Telefon' : 'Tadilat WhatsApp',
            page_path: window.location.pathname,
            transport_type: 'beacon'
        });
    });

    calculateEstimate();
});
