const DEFAULT_LEXICON = [
  { id: 1, original: 'Checkout', saudi: 'إتمام الطلب', sector: 'تجارة إلكترونية', fit: 'نعم', source: 'system' },
  { id: 2, original: 'Delivery Captain', saudi: 'مندوب التوصيل', sector: 'تقنية وواجهات', fit: 'نعم', source: 'system' }
];

const ROW7_LEXICON = [
  { id: 1001, original: 'موبايل، محمول', saudi: 'جوال', sector: 'أساسيات', fit: 'نعم', source: 'custom' },
  { id: 1002, original: 'إزاي', saudi: 'كيف', sector: 'أساسيات', fit: 'نعم', source: 'custom' },
  { id: 1003, original: 'إيه', saudi: 'وش', sector: 'أساسيات', fit: 'نعم', source: 'custom' },
  { id: 1004, original: 'كام', saudi: 'كم', sector: 'أساسيات', fit: 'نعم', source: 'custom' },
  { id: 1005, original: 'سعر بلا عملة', saudi: 'بالريال', sector: 'أساسيات', fit: 'نعم', source: 'custom' },
  { id: 1006, original: 'أهلاً بيك', saudi: 'حياك / حياك الله', sector: 'تحية ورد', fit: 'نعم', source: 'custom' },
  { id: 1014, original: 'دلوقتي', saudi: 'الحين', sector: 'CTA', fit: 'نعم', source: 'custom' }
];

const EXAMPLES = {
  1: {
    source: 'هل الإنتاج المرئي وحده يكفي لمنشأتك؟\nنخطط وننتج ونشغّل ونوزّع.\nنحن في Row Seven شريك إعلامي للمؤسسات، نبني منصتها الإعلامية ونشغّلها، من الفكرة إلى البث المستمر.\nتعرّف على نموذج الشراكة.',
    green: 'الفيديو لحاله يكفي منشأتك؟ ما أظن أبد.\nنخطّط، ننتج، نشغّل، ونوزّع.\nفي Row Seven حنا شريكك الإعلامي؛ نمسك منصة منشأتك ونشغّلها من الفكرة لين البث المستمر. حياك، شف نموذج الشراكة.',
    white: 'الفيديو وحده يكفي منشأتك؟ ما أظن.\nنخطط وننتج ونشغّل ونوزّع.\nفي Row Seven نكون شريكك الإعلامي؛ نبني منصة منشأتك ونشغّلها من الفكرة إلى البث المستمر. شف نموذج الشراكة.',
    warnings: ['راجع توفر صفحة الشراكة قبل اعتماد الدعوة (CTA).']
  },
  2: {
    source: 'أهلاً بيك، حاضر ومفيش مشكلة، تسلم إيدك على رسالتك.',
    green: 'حياك الله، أبشر، ويعطيك العافية على رسالتك.',
    white: 'حياك الله، أبشر، ويعطيك العافية على رسالتك.',
    warnings: []
  },
  3: {
    source: 'نضمن لك أفضل باقة بخصم حصري بأسعار لا تُقاوم.',
    green: 'الباقة تبدأ من ... ريال، وتفاصيلها واضحة حسب احتياج منشأتك.',
    white: 'الباقة تبدأ من ... ريال، وتفاصيلها واضحة حسب احتياج منشأتك.',
    warnings: ['تجنب «نضمن» و«أفضل» و«خصم حصري»؛ اذكر الباقة بالريال.']
  },
  4: {
    source: 'بمناسبة اليوم الوطني ورمضان، نجهّز تغطية مؤسسية على الموبايل.',
    green: 'في اليوم الوطني ورمضان، نرتّب تغطية مؤسسية توصل لجمهورك على الجوال.',
    white: 'في اليوم الوطني ورمضان، نعدّ تغطية مؤسسية مناسبة لجمهورك على الجوال.',
    warnings: ['تحقق من موعد رمضان قبل جدولة النشر.']
  }
};

const AVOID_RULES = [
  { bad: 'إزاي', fix: 'كيف', warn: null },
  { bad: 'إيه', fix: 'وش', warn: null },
  { bad: 'كام', fix: 'كم', warn: null },
  { bad: 'دلوقتي', fix: 'الحين', warn: null },
  { bad: 'كده', fix: 'كذا', warn: null },
  { bad: 'علشان', fix: 'عشان', warn: null },
  { bad: 'مش', fix: 'مو', warn: null },
  { bad: 'نضمن', fix: 'نخطط وننتج ونشغّل', warn: 'تجنب الوعود غير المثبتة' },
  { bad: 'أفضل', fix: 'قد المقام', warn: 'تجنب التفضيل المطلق بلا دليل' },
  { bad: 'حصري', fix: 'واضح ومحدد', warn: 'تجنب المبالغة في العروض والخصومات' }
];

let lexiconData = [...DEFAULT_LEXICON];

function handleLogin(e) {
  if (e) e.preventDefault();
  const email = (document.getElementById('loginEmail')?.value || 'demo@siyaq.sa').trim().toLowerCase();
  const sectorVal = document.getElementById('loginSector')?.value || 'tech';
  const isRow7 = email.includes('row7') || sectorVal === 'row7';

  lexiconData = isRow7 ? [...ROW7_LEXICON] : [...DEFAULT_LEXICON];
  document.getElementById('userEmailDisplay').textContent = email;
  document.getElementById('userSectorDisplay').textContent = isRow7 ? 'Row Seven — إعلام ومؤسسات' : sectorVal;
  document.getElementById('authScreen').classList.add('hidden');
  document.getElementById('mainApp').classList.remove('hidden');
  renderLexiconTable();
}

function handleLogout() {
  document.getElementById('mainApp').classList.add('hidden');
  document.getElementById('authScreen').classList.remove('hidden');
}

function switchTab(tabName) {
  document.getElementById('tab-editor').classList.add('hidden');
  document.getElementById('tab-lexicon').classList.add('hidden');
  document.getElementById(`tab-${tabName}`).classList.remove('hidden');
}

function loadExample(num) {
  const ex = EXAMPLES[num];
  if (!ex) return;
  document.getElementById('sourceText').value = ex.source;
  runLocalization(num);
}

function renderNotesBar(warnings, replacements) {
  const bar = document.getElementById('appliedTermsBar');
  const parts = [];
  if (replacements.length) parts.push(`استبدالات: ${replacements.join(' | ')}`);
  if (warnings.length) parts.push(`ملاحظات «تجنب»: ${warnings.join(' • ')}`);
  if (!parts.length) {
    bar.classList.add('hidden');
    bar.textContent = '';
    return;
  }
  bar.classList.remove('hidden');
  bar.textContent = parts.join(' — ');
}

async function runLocalization(matchedExampleKey = null) {
  const input = document.getElementById('sourceText').value.trim();
  if (!input) return;

  const tone = document.getElementById('toneSelect')?.value || 'green';
  const statusEl = document.getElementById('engineStatus');
  const resultBox = document.getElementById('resultBox');
  const btn = document.getElementById('localizeBtn');

  const detectedKey = matchedExampleKey || Object.keys(EXAMPLES).find(k => EXAMPLES[k].source.trim() === input);
  if (detectedKey) {
    const ex = EXAMPLES[detectedKey];
    resultBox.textContent = tone === 'green' ? ex.green : ex.white;
    statusEl.textContent = 'سيناريو معتمد';
    renderNotesBar(ex.warnings, []);
    return;
  }

  btn.disabled = true;
  statusEl.textContent = 'جاري الفحص...';

  try {
    const res = await fetch('/api/localize', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: input, tone, glossary: lexiconData })
    });
    if (!res.ok) throw new Error('No proxy');
    const data = await res.json();
    if (!data?.text) throw new Error('Empty');
    resultBox.textContent = data.text;
    statusEl.textContent = 'محرك سحابي';
    renderNotesBar(data.warnings || [], []);
  } catch {
    let text = input;
    const replacements = [];
    const warnings = [];
    for (const r of AVOID_RULES) {
      if (text.includes(r.bad)) {
        text = text.split(r.bad).join(r.fix);
        replacements.push(`${r.bad} ← ${r.fix}`);
        if (r.warn) warnings.push(r.warn);
      }
    }
    resultBox.textContent = text;
    statusEl.textContent = 'قواعد محلية';
    renderNotesBar([...new Set(warnings)], replacements);
  } finally {
    btn.disabled = false;
  }
}

function renderLexiconTable() {
  const search = (document.getElementById('searchLexicon')?.value || '').toLowerCase();
  const filter = document.getElementById('filterSource')?.value || 'all';
  const tbody = document.getElementById('lexiconTableBody');
  if (!tbody) return;

  const rows = lexiconData.filter(item =>
    (item.original.toLowerCase().includes(search) || item.saudi.includes(search)) &&
    (filter === 'all' || item.source === filter)
  );

  tbody.innerHTML = rows.map(item => `
    <tr>
      <td class="py-3 px-5 font-medium">${item.original}</td>
      <td class="py-3 px-5 font-bold text-emerald-900">${item.saudi}</td>
      <td class="py-3 px-5 text-xs text-slate-500">${item.sector}</td>
      <td class="py-3 px-5 text-xs">${item.fit || 'نعم'}</td>
      <td class="py-3 px-5 text-left">
        <button onclick="openEditModal(${item.id})" class="text-xs text-emerald-800 font-semibold">تعديل</button>
      </td>
    </tr>
  `).join('');

  document.getElementById('lexiconBadge').textContent = (10000 + lexiconData.length).toLocaleString();
}

function openAddModal() {
  document.getElementById('modalTitle').textContent = 'إضافة مصطلح';
  document.getElementById('editTermId').value = '';
  document.getElementById('termOriginal').value = '';
  document.getElementById('termSaudi').value = '';
  document.getElementById('termModal').classList.remove('hidden');
}

function openEditModal(id) {
  const item = lexiconData.find(t => t.id === id);
  if (!item) return;
  document.getElementById('modalTitle').textContent = 'تعديل مصطلح';
  document.getElementById('editTermId').value = item.id;
  document.getElementById('termOriginal').value = item.original;
  document.getElementById('termSaudi').value = item.saudi;
  document.getElementById('termSector').value = item.sector;
  document.getElementById('termModal').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('termModal').classList.add('hidden');
}

function saveTerm(e) {
  e.preventDefault();
  const id = document.getElementById('editTermId').value;
  const original = document.getElementById('termOriginal').value;
  const saudi = document.getElementById('termSaudi').value;
  const sector = document.getElementById('termSector').value;

  if (id) {
    const idx = lexiconData.findIndex(t => t.id == id);
    if (idx > -1) lexiconData[idx] = { ...lexiconData[idx], original, saudi, sector, source: 'custom' };
  } else {
    lexiconData.unshift({ id: Date.now(), original, saudi, sector, fit: 'نعم', source: 'custom' });
  }
  closeModal();
  renderLexiconTable();
}

function copyResult() {
  const text = document.getElementById('resultBox')?.innerText || '';
  if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text);
}