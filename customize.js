// ==========================================
// تخصيص القطعة وشهادة الأصالة (تليدة)
// ==========================================
const TALEEDAH_PRODUCTS = {
    jed: {
        ar: 'قلادة نواة جدة', en: 'Jeddah Date Pit Pendant', code: 'JED-001', chain: true,
        stonesAr: 'عين النمر الطبيعي (كابوشون) مع زركونيا بيضاء وخضراء', stonesEn: "Natural Tiger's Eye cabochon with white & green cubic zirconia",
        inspoAr: 'نواة التمر والرواشين الحجازية', inspoEn: 'Date pit & Hijazi Rawasheen'
    },
    natural: {
        ar: 'قلادة الجوهر الطبيعي', en: 'Natural Core Pendant', code: 'JED-N01', chain: true,
        stonesAr: 'سترين طبيعي مع زركونيا خضراء', stonesEn: 'Natural citrine with green cubic zirconia',
        inspoAr: 'نواة التمر وورق السدر', inspoEn: 'Date pit & Sidr leaves'
    },
    rawashin: {
        ar: 'قلادة الرواشين المتحركة', en: 'Rawashin Interactive Pendant', code: 'JED-R01', chain: true,
        stonesAr: 'عقيق أحمر طبيعي مع حلقة زركونيا', stonesEn: 'Natural carnelian with a cubic zirconia ring',
        inspoAr: 'نقوش الرواشين الحجازية، بوجهين للارتداء', inspoEn: 'Hijazi Rawasheen patterns, reversible'
    },
    khawlani: {
        ar: 'قلادة البن الخولاني', en: 'Khawlani Coffee Pendant', code: 'JED-K01', chain: true,
        stonesAr: 'عقيق أحمر وسترين طبيعي مع زركونيا خضراء', stonesEn: 'Natural carnelian & citrine with green cubic zirconia',
        inspoAr: 'حبات وأغصان البن الخولاني', inspoEn: 'Khawlani coffee beans & branches'
    },
    dateseed: {
        ar: 'قلادة نواة التمر', en: 'Date Seed Pendant', code: 'JED-D01', chain: true,
        stonesAr: 'عين النمر الطبيعي مع زركونيا بيضاء', stonesEn: "Natural Tiger's Eye with white cubic zirconia",
        inspoAr: 'شكل نواة التمر وخطّها', inspoEn: 'The date seed form & groove'
    },
    sidr: {
        ar: 'قلادة السدر', en: 'Sidr Pendant', code: 'JED-S01', chain: true,
        stonesAr: 'أوراق بمينا خضراء، مع لؤلؤة مياه عذبة وزركونيا', stonesEn: 'Green enamel leaves, freshwater pearl & cubic zirconia',
        inspoAr: 'أوراق شجرة السدر', inspoEn: 'Sidr tree leaves'
    },
    keychain: {
        ar: 'دلاية المفاتيح التراثية', en: 'Heritage Key Charm', code: 'TLD-KC1', chain: false,
        stonesAr: 'فيروز مُعالَج (مثبّت) وعين النمر الطبيعي', stonesEn: "Stabilized turquoise & natural Tiger's Eye",
        inspoAr: 'الرواشين والنخلة وروح البحر الأحمر', inspoEn: 'Rawasheen, the palm & the Red Sea spirit'
    }
};

const TALEEDAH_METALS = {
    'silver':      { ar: 'فضة استرلينية عيار 925', en: '925 Sterling Silver' },
    'silver-gold': { ar: 'فضة 925 مطلية بذهب عيار 18', en: '18K Gold-Plated 925 Silver' },
    'plated':      { ar: 'نحاس مطلي بذهب عيار 18', en: '18K Gold-Plated Brass' }
};

const CHAIN_HINTS = {
    '40': { ar: 'قصيرة، تستقر عند قاعدة الرقبة (تشوكر خفيف)', en: 'Short, sits at the base of the neck' },
    '45': { ar: 'الطول الأكثر طلباً، تستقر فوق عظمة الترقوة', en: 'Most popular, rests at the collarbone' },
    '50': { ar: 'تنزل تحت الترقوة بقليل، مناسبة للياقات المفتوحة', en: 'Just below the collarbone, ideal for open necklines' },
    '55': { ar: 'تستقر أعلى الصدر، مناسبة فوق العباية', en: 'Rests on the upper chest, great over an abaya' },
    '60': { ar: 'طويلة، مناسبة للطبقات وفوق الملابس الشتوية', en: 'Long, perfect for layering' }
};

// رقم تسلسلي تجريبي ثابت لكل زيارة
const certSerial = 'TLD-' + new Date().getFullYear() + '-' + String(Math.floor(1000 + Math.random() * 9000));

function certLang() {
    return (typeof currentLang !== 'undefined' && currentLang === 'en') ? 'en' : 'ar';
}

function getChecked(name) {
    const el = document.querySelector(`input[name="${name}"]:checked`);
    return el ? el.value : null;
}

function updateCertificate() {
    const lang = certLang();
    const productKey = document.getElementById('productSelect').value;
    const p = TALEEDAH_PRODUCTS[productKey];
    const metal = TALEEDAH_METALS[getChecked('metal')];
    const chain = getChecked('chain');

    const nameAr = document.getElementById('certNameAr').value.trim();
    const nameEn = document.getElementById('certNameEn').value.trim();
    const isGift = document.getElementById('isGift').checked;
    const giftInput = document.getElementById('giftFrom');
    giftInput.style.display = isGift ? 'block' : 'none';
    const giftFrom = giftInput.value.trim();

    // الاسم
    document.getElementById('cName').textContent = nameAr || (nameEn ? '' : 'اسم العميلة');
    document.getElementById('cNameEn').textContent = nameEn || (nameAr ? '' : 'Customer Name');
    document.getElementById('cGift').textContent = isGift
        ? (giftFrom ? `هدية من ${giftFrom}` : 'هدية بكل حب · A gift with love')
        : '';

    // التفاصيل (ثنائية اللغة دائماً على الشهادة)
    document.getElementById('cPiece').innerHTML = `${p.ar} — ${p.code}<small>${p.en}</small>`;
    document.getElementById('cMetal').innerHTML = `${metal.ar}<small>${metal.en}</small>`;
    document.getElementById('cStones').innerHTML = `${p.stonesAr}<small>${p.stonesEn}</small>`;
    document.getElementById('cInspo').innerHTML = `${p.inspoAr}<small>${p.inspoEn}</small>`;

    // السلسلة
    const chainGroup = document.getElementById('chainGroup');
    const chainRow = document.getElementById('cChainRow');
    document.querySelectorAll('.neck-guide path[id^="g"]').forEach(path => path.classList.remove('active'));
    if (p.chain) {
        chainGroup.classList.remove('chain-disabled');
        chainRow.style.display = '';
        document.getElementById('cChain').innerHTML = `${chain} سم<small>${chain} cm</small>`;
        document.getElementById('lengthHint').textContent = CHAIN_HINTS[chain][lang];
        const guide = document.getElementById('g' + chain);
        if (guide) guide.classList.add('active');
    } else {
        chainGroup.classList.add('chain-disabled');
        chainRow.style.display = 'none';
        document.getElementById('lengthHint').textContent = lang === 'en'
            ? 'Not applicable: the key charm comes with a removable clasp ring.'
            : 'لا ينطبق: دلاية المفاتيح تأتي بحلقة تعليق قابلة للفك.';
    }

    document.getElementById('cSerial').textContent = certSerial;
    document.getElementById('cDate').dir = lang === 'en' ? 'ltr' : 'rtl';
    document.getElementById('cDate').textContent = new Date().toLocaleDateString(lang === 'en' ? 'en-GB' : 'ar-SA-u-ca-gregory-nu-latn', { year: 'numeric', month: 'long', day: 'numeric' });

    updateOrderSummary(p, metal, chain, nameAr || nameEn);
}

function updateOrderSummary(p, metal, chain, certName) {
    const box = document.getElementById('orderSummary');
    if (!box) return;
    const en = certLang() === 'en';
    const chainLine = p.chain ? `<br><b>${en ? 'Chain' : 'السلسلة'}:</b> ${chain} ${en ? 'cm' : 'سم'}` : '';
    const nameLine = certName ? `<br><b>${en ? 'Certificate name' : 'الاسم على الشهادة'}:</b> ${escapeHtml(certName)}` : '';
    box.innerHTML = `<b>${en ? 'Your selection' : 'اختياركِ'}:</b> ${en ? p.en : p.ar} (${p.code})
        <br><b>${en ? 'Metal' : 'المعدن'}:</b> ${en ? metal.en : metal.ar}${chainLine}${nameLine}
        <br><a href="#customize">${en ? 'Edit selection' : 'تعديل الاختيار'}</a>`;

    // مزامنة الاسم مع حقل التسجيل إذا كان فارغاً
    const nameInput = document.getElementById('nameInput');
    if (nameInput && certName && !nameInput.dataset.touched) nameInput.value = certName;
}

function escapeHtml(s) {
    return s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function selectProduct(key) {
    const sel = document.getElementById('productSelect');
    if (sel && TALEEDAH_PRODUCTS[key]) {
        sel.value = key;
        updateCertificate();
    }
}

// جمع بيانات التخصيص لإرسالها مع نموذج التسجيل
function getCustomizationData() {
    const p = TALEEDAH_PRODUCTS[document.getElementById('productSelect').value];
    return {
        piece: `${p.ar} (${p.code})`,
        metal: TALEEDAH_METALS[getChecked('metal')].ar,
        chain: p.chain ? getChecked('chain') + ' سم' : 'لا ينطبق',
        certificateNameAr: document.getElementById('certNameAr').value.trim(),
        certificateNameEn: document.getElementById('certNameEn').value.trim(),
        gift: document.getElementById('isGift').checked ? (document.getElementById('giftFrom').value.trim() || 'نعم') : 'لا'
    };
}

document.addEventListener('DOMContentLoaded', () => {
    const nameInput = document.getElementById('nameInput');
    if (nameInput) nameInput.addEventListener('input', () => { nameInput.dataset.touched = '1'; });

    // تحديث الشهادة عند تغيير اللغة
    const langSelect = document.getElementById('langSelect');
    if (langSelect) langSelect.addEventListener('change', () => {
        setTimeout(() => {
            const en = langSelect.value === 'en';
            document.getElementById('certNameAr').placeholder = en ? 'Name in Arabic' : 'الاسم بالعربية';
            document.getElementById('giftFrom').placeholder = en ? 'Gift from (optional)' : 'مُهداة من (اختياري)';
            document.querySelectorAll('#productSelect optgroup').forEach(g => { g.label = g.getAttribute(en ? 'data-en-label' : 'data-ar-label'); });
            updateCertificate();
        }, 0);
    });

    updateCertificate();
});

// معاينة صورة القطعة حسب المعدن
const PIECE_IMAGES = {
    jed: 'jeddah-date-pit', natural: 'natural-core', rawashin: 'natural-core',
    khawlani: 'taleedah-heritage', dateseed: 'taleedah-heritage', sidr: 'taleedah-heritage',
    keychain: 'key-charm'
};
function updatePiecePreview() {
    const key = document.getElementById('productSelect').value;
    const metal = getChecked('metal');
    const silver = metal === 'silver';
    const img = document.getElementById('piecePreviewImg');
    if (!img) return;
    img.src = `images/${PIECE_IMAGES[key] || 'jeddah-date-pit'}${silver ? '-silver' : ''}.jpg`;
    const en = certLang() === 'en';
    document.getElementById('piecePreviewCap').textContent = silver
        ? (en ? 'Shown in 925 sterling silver' : 'معروضة بالفضة الاسترلينية 925')
        : (en ? 'Shown in 18k gold finish' : 'معروضة بالطلاء الذهبي عيار 18');
}
const _origUpdateCert = updateCertificate;
updateCertificate = function () { _origUpdateCert(); updatePiecePreview(); };
