// ══════════════════════════════════════════════════════════════
// NOVA TADİLAT & RENOVASYON PROJE YÖNETİMİ (2026)
// Interactive Tactile Bento Calculator + UI + Conversion Tracking
// ══════════════════════════════════════════════════════════════

window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }

document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky header subtle elevation
    const header = document.getElementById('siteHeader');
    if (header) {
        const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 14);
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    // 2. Mobile menu drawer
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

    // 3. FAQ Accordion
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

    // 4. Legal Modal
    const legalTexts = {
        gizlilik: {
            title: 'Gizlilik Politikası',
            body: 'Nova Tadilat Antalya (NOVA GLOBAL BİLİŞİM TURİZM ORGANİZASYON DANIŞMANLIK VE LİMİTED ŞİRKETİ), iletişim ve keşif talepleriniz kapsamında paylaştığınız bilgileri yalnızca ücretsiz yerinde keşif planlaması ve fiyat teklifi sunmak amacıyla kullanır; üçüncü taraflarla izniniz olmadan paylaşmaz.'
        },
        kvkk: {
            title: 'KVKK Aydınlatma Metni',
            body: '6698 sayılı Kişisel Verilerin Korunması Kanunu uyarınca, telefon veya WhatsApp üzerinden ilettiğiniz ad, telefon ve proje bilgileri yalnızca tadilat keşif ve sözleşme süreçlerinin yürütülmesi için işlenir. Bilgi ve silme talepleriniz için 0507 087 17 89 üzerinden ulaşabilirsiniz.'
        },
        cerez: {
            title: 'Çerez Politikası',
            body: 'Bu web sitesi, sayfa performansını iyileştirmek ve anonim ziyaretçi istatistiklerini ölçmek amacıyla temel analiz çerezleri (Google Analytics 4) kullanır. Tarayıcı ayarlarınızdan çerez tercihlerinizi dilediğiniz zaman değiştirebilirsiniz.'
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

    // 5. Scroll Reveal (IntersectionObserver)
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && reveals.length) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        reveals.forEach((el) => io.observe(el));
    } else {
        reveals.forEach((el) => el.classList.add('is-visible'));
    }

    // 6. Tactile Bento Calculator (Synced with native selects)
    const projectType = document.getElementById('projectType');
    const projectArea = document.getElementById('projectArea');
    const projectScope = document.getElementById('projectScope');
    const projectDistrict = document.getElementById('projectDistrict');
    const totalEstimateVal = document.getElementById('totalEstimateVal');
    const calcRecap = document.getElementById('calcRecap');
    const btnBookDiscovery = document.getElementById('btnBookDiscovery');

    function getShortLabel(selectEl, fallback) {
        if (!selectEl || selectEl.selectedIndex < 0) return fallback;
        return selectEl.options[selectEl.selectedIndex].text.split('(')[0].trim();
    }

    function updateRecap() {
        if (!calcRecap) return;
        const chips = [
            getShortLabel(projectType, 'Komple Daire Tadilatı'),
            getShortLabel(projectArea, '100 – 150 m²'),
            getShortLabel(projectScope, 'Premium Paket'),
            getShortLabel(projectDistrict, 'Muratpaşa / Lara')
        ];
        calcRecap.innerHTML = chips
            .map((label) => `<span class="recap-chip">${label}</span>`)
            .join('');
    }

    function calculateEstimate() {
        if (!projectType || !projectArea || !projectScope || !totalEstimateVal) return;

        const baseTypeVal = parseInt(projectType.value, 10) || 550000;
        const areaMultiplier = parseFloat(projectArea.value) || 1.0;
        const scopeMultiplier = parseFloat(projectScope.value) || 1.0;

        const estimatedPrice = Math.round(baseTypeVal * areaMultiplier * scopeMultiplier);
        totalEstimateVal.textContent = '₺' + estimatedPrice.toLocaleString('tr-TR');
        updateRecap();
    }

    // Wire tactile choice cards/pills to their synced <select> elements
    document.querySelectorAll('[data-sync-select]').forEach((group) => {
        const selectId = group.getAttribute('data-sync-select');
        const selectEl = document.getElementById(selectId);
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

    if (projectType) projectType.addEventListener('change', calculateEstimate);
    if (projectArea) projectArea.addEventListener('change', calculateEstimate);
    if (projectScope) projectScope.addEventListener('change', calculateEstimate);
    if (projectDistrict) projectDistrict.addEventListener('change', updateRecap);

    if (btnBookDiscovery) {
        btnBookDiscovery.addEventListener('click', () => {
            const typeText = getShortLabel(projectType, 'Komple Daire Tadilatı');
            const areaText = projectArea ? projectArea.options[projectArea.selectedIndex].text : '100 – 150 m²';
            const scopeText = projectScope ? projectScope.options[projectScope.selectedIndex].text : 'Premium Paket';
            const districtText = projectDistrict ? projectDistrict.options[projectDistrict.selectedIndex].text : 'Muratpaşa / Lara';
            const priceText = totalEstimateVal ? totalEstimateVal.textContent : '₺550.000';

            const estimatedValue = parseInt(priceText.replace(/\D/g, ''), 10) || 550000;
            gtag('event', 'generate_lead', {
                conversion_type: 'whatsapp_discovery',
                lead_category: 'Tadilat Keşif',
                project_type: typeText,
                value: estimatedValue,
                currency: 'TRY'
            });
            if (typeof fbq === 'function') {
                fbq('track', 'Lead', { content_name: 'Tadilat Keşif', value: estimatedValue, currency: 'TRY' });
            }

            const message = `Merhaba, AntalyadaTadilat.com.tr üzerinden ulaştım.%0A%0A*ÜCRETSİZ YERİNDE KEŞİF TALEBİ:*%0A• Proje: ${encodeURIComponent(typeText)}%0A• Alan: ${encodeURIComponent(areaText)}%0A• Kapsam: ${encodeURIComponent(scopeText)}%0A• İlçe / Bölge: ${encodeURIComponent(districtText)}%0A• Tahmini Bütçe Aralığı: ${encodeURIComponent(priceText)}%0A%0AMimarınızın keşif için iletişime geçmesini rica ederim.`;

            window.open(`https://wa.me/905070871789?text=${message}`, '_blank');
        });
    }

    // 7. Phone and WhatsApp link click tracking
    document.addEventListener('click', (event) => {
        const link = event.target.closest && event.target.closest('a[href^="tel:"], a[href*="wa.me/"]');
        if (!link) return;

        const isPhone = link.getAttribute('href').startsWith('tel:');
        gtag('event', isPhone ? 'contact_phone_click' : 'contact_whatsapp_click', {
            lead_category: isPhone ? 'Tadilat Telefon' : 'Tadilat WhatsApp',
            page_path: window.location.pathname,
            transport_type: 'beacon'
        });
        if (typeof fbq === 'function') {
            fbq('track', 'Contact', { content_name: isPhone ? 'Phone Call' : 'WhatsApp' });
        }
    });

    calculateEstimate();
});
