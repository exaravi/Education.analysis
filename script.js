/* ==========================================================================
   Education & Career Success Analytics — Serverless Client-Side BI Engine
   Pure Vanilla JS + Chart.js (with automatic Built-in Offline Canvas engine)
   ========================================================================== */

(() => {
  'use strict';

  /* ---------- Consistent Palette & Config ---------- */
  const COLORS = {
    blue: '#4D96FF',
    cyan: '#36C5F0',
    emerald: '#35C98A',
    purple: '#9B7BFF',
    orange: '#FFAA4C',
    coral: '#FF6B6B',
    grid: 'rgba(148, 163, 184, 0.14)',
    tick: '#AAB5C5',
    text: '#F5F7FA',
    tooltipBg: '#0F172A',
    tooltipBorder: '#334155',
    dimAlpha: '33'
  };

  const PERSPECTIVE_META = {
    academic: {
      eyebrow: 'PERSPECTIVE 1 OF 3',
      title: 'Academic Performance & Career Readiness',
      question: '“Is my child academically prepared for professional opportunities?”'
    },
    skills: {
      eyebrow: 'PERSPECTIVE 2 OF 3',
      title: 'Skills Development & Employability',
      question: '“Is my child developing the practical skills and experience required to secure a job?”'
    },
    career: {
      eyebrow: 'PERSPECTIVE 3 OF 3',
      title: 'Career Outcomes & Future Growth',
      question: '“What career opportunities, financial outcomes, and professional growth are students achieving?”'
    }
  };

  const FIELD_CANDIDATES = {
    studentId: ['Student_ID', 'student_id', 'ID', 'id'],
    age: ['Age', 'age'],
    gender: ['Gender', 'gender'],
    hsGpa: ['High_School_GPA', 'high_school_gpa'],
    satScore: ['SAT_Score', 'sat_score'],
    uniGpa: ['University_GPA', 'university_gpa'],
    field: ['Field_of_Study', 'field_of_study', 'Major', 'Field'],
    internships: ['Internships_Completed', 'internships_completed', 'Internships'],
    projects: ['Projects_Completed', 'projects_completed', 'Projects'],
    certifications: ['Certifications', 'certifications'],
    softSkills: ['Soft_Skills_Score', 'soft_skills_score', 'Soft_Skills'],
    networking: ['Networking_Score', 'networking_score', 'Networking'],
    jobOffers: ['Job_Offers', 'job_offers'],
    salary: ['Starting_Salary', 'starting_salary', 'Salary'],
    satisfaction: ['Career_Satisfaction', 'career_satisfaction'],
    yearsToPromotion: ['Years_to_Promotion', 'years_to_promotion'],
    jobLevel: ['Current_Job_Level', 'current_job_level', 'Job_Level'],
    workLifeBalance: ['Work_Life_Balance', 'work_life_balance'],
    entrepreneurship: ['Entrepreneurship', 'entrepreneurship']
  };

  const ICONS = {
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
    cap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/></svg>',
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg>',
    delta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 2 20h20L12 3Z"/></svg>',
    briefcase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 10 5-10 5L2 7l10-5Z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/></svg>',
    cert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="14" x="3" y="4" rx="2"/><path d="M7 9h10M7 13h6"/><circle cx="16.5" cy="17.5" r="2.5"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 18a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2"/><rect width="18" height="18" x="3" y="4" rx="2"/><circle cx="12" cy="10" r="2"/></svg>',
    network: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="m10.5 7-4 10m7-10 4 10m-10 2h9"/></svg>',
    money: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/></svg>',
    offer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect width="8" height="4" x="8" y="2" rx="1"/><path d="m9 14 2 2 4-4"/></svg>',
    smile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    trend: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m7 14 4-4 4 3 5-6"/><path d="M17 7h3v3"/></svg>'
  };

  /* ---------- Application State ---------- */
  const state = {
    rawData: [],
    filteredData: [],
    sourceFile: 'data.json',
    columns: {},
    columnProfiles: [],
    allOptions: { fields: [], genders: [], levels: [] },
    filters: { fields: new Set(), genders: new Set(), levels: new Set() },
    crossFilter: { dimension: null, value: null },
    activePerspective: 'academic',
    chartModes: {
      acadBin: 'offers',       // 'offers' | 'salary' | 'gender'
      skillsProj: 'projects',  // 'projects' | 'certs'
      careerPromo: 'level'     // 'level' | 'field' | 'age'
    },
    matrixSort: { col: 'composite', dir: 'desc' },
    charts: {},
    useChartJs: false,
    lastRenderedKpis: {},
    duplicateCount: 0,
    loadedAt: null
  };

  const dom = {};

  function cacheDom() {
    dom.datasetStatus = document.getElementById('datasetStatus');
    dom.datasetStatusText = document.getElementById('datasetStatusText');
    dom.headerRecordCount = document.getElementById('headerRecordCount');
    dom.lastRefreshed = document.getElementById('lastRefreshed');
    dom.refreshBtn = document.getElementById('refreshBtn');
    dom.infoBtn = document.getElementById('infoBtn');
    dom.clearFiltersBtn = document.getElementById('clearFiltersBtn');
    dom.emptyClearBtn = document.getElementById('emptyClearBtn');
    dom.retryLoadBtn = document.getElementById('retryLoadBtn');
    dom.activeFiltersStrip = document.getElementById('activeFiltersStrip');
    dom.loadingState = document.getElementById('loadingState');
    dom.errorState = document.getElementById('errorState');
    dom.errorMessage = document.getElementById('errorMessage');
    dom.emptyState = document.getElementById('emptyState');
    dom.dashboardWorkspace = document.getElementById('dashboardWorkspace');
    dom.perspectiveEyebrow = document.getElementById('perspectiveEyebrow');
    dom.perspectiveTitle = document.getElementById('perspectiveTitle');
    dom.perspectiveQuestion = document.getElementById('perspectiveQuestion');
    dom.cohortBadge = document.getElementById('cohortBadge');
    dom.kpiGrid = document.getElementById('kpiGrid');
    dom.footerDataSummary = document.getElementById('footerDataSummary');
    dom.infoModal = document.getElementById('infoModal');
    dom.closeModalBtn = document.getElementById('closeModalBtn');
    dom.modalDatasetProfile = document.getElementById('modalDatasetProfile');
    dom.modalColumnTableBody = document.querySelector('#modalColumnTable tbody');
    dom.skillsMatrixContainer = document.getElementById('skillsMatrixContainer');
    dom.fallbackTooltip = document.getElementById('canvasFallbackTooltip');
  }

  /* ==========================================================================
     1. UTILITIES & MATH HELPERS
     ========================================================================== */
  function isMissing(v) {
    return v === null || v === undefined || (typeof v === 'string' && v.trim() === '');
  }

  function toFiniteNumber(v) {
    if (isMissing(v)) return null;
    if (typeof v === 'number') return Number.isFinite(v) ? v : null;
    if (typeof v === 'string') {
      const cleaned = v.replace(/,/g, '').trim();
      if (!cleaned) return null;
      const n = Number(cleaned);
      return Number.isFinite(n) ? n : null;
    }
    return null;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function hexWithAlpha(hex, alphaHex) {
    return (typeof hex === 'string' && hex.startsWith('#') && hex.length === 7) ? `${hex}${alphaHex}` : hex;
  }

  function fmtInt(v) { return v === null || !Number.isFinite(v) ? 'N/A' : Math.round(v).toLocaleString('en-US'); }
  function fmtDec(v, d = 2) {
    return v === null || !Number.isFinite(v) ? 'N/A' : v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  }
  function fmtSignedDec(v, d = 2) {
    if (v === null || !Number.isFinite(v)) return 'N/A';
    return `${v > 0 ? '+' : ''}${fmtDec(v, d)}`;
  }
  function fmtPercent(v, d = 1) { return v === null || !Number.isFinite(v) ? 'N/A' : `${fmtDec(v, d)}%`; }
  function fmtSalaryCompact(v) {
    if (v === null || !Number.isFinite(v)) return 'N/A';
    return Math.abs(v) >= 1000 ? `${(v / 1000).toFixed(1).replace(/\.0$/, '')}k` : Math.round(v).toLocaleString('en-US');
  }
  function fmtTimestamp(date) {
    return date.toLocaleString(undefined, { year: 'numeric', month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }

  function computePearson(records, xCol, yCol) {
    if (!xCol || !yCol) return null;
    const xs = [], ys = [];
    records.forEach((r) => {
      const x = toFiniteNumber(r[xCol]);
      const y = toFiniteNumber(r[yCol]);
      if (x !== null && y !== null) { xs.push(x); ys.push(y); }
    });
    if (xs.length < 2) return null;
    const mx = xs.reduce((a, b) => a + b, 0) / xs.length;
    const my = ys.reduce((a, b) => a + b, 0) / ys.length;
    let num = 0, dx2 = 0, dy2 = 0;
    for (let i = 0; i < xs.length; i++) {
      const dx = xs[i] - mx, dy = ys[i] - my;
      num += dx * dy; dx2 += dx * dx; dy2 += dy * dy;
    }
    const den = Math.sqrt(dx2 * dy2);
    return den > 0 ? num / den : null;
  }

  function computeLinearRegression(points) {
    if (!points || points.length < 2) return null;
    let wSum = 0, wxSum = 0, wySum = 0;
    points.forEach((p) => { const w = p.count || 1; wSum += w; wxSum += w * p.x; wySum += w * p.y; });
    if (wSum <= 0) return null;
    const mx = wxSum / wSum, my = wySum / wSum;
    let num = 0, den = 0;
    points.forEach((p) => {
      const w = p.count || 1, dx = p.x - mx;
      num += w * dx * (p.y - my); den += w * dx * dx;
    });
    if (den <= 0) return null;
    const slope = num / den;
    return { slope, intercept: my - slope * mx };
  }

  /* ==========================================================================
     2. DATA LOADING, VALIDATION & SCHEMA INSPECTION
     ========================================================================== */
  function initializeLoadedDataset(parsed, sourceLabel) {
    const validated = validateDataset(parsed);
    state.rawData = validated.records;
    state.sourceFile = sourceLabel;
    state.loadedAt = new Date();
    state.duplicateCount = validated.duplicateCount;

    identifyColumns(state.rawData);
    populateSlicerOptions();
    renderInfoModal();

    const engineLabel = state.useChartJs ? 'Chart.js' : 'Built-in Canvas (Offline Ready)';
    dom.headerRecordCount.textContent = `${state.rawData.length.toLocaleString('en-US')} records`;
    dom.lastRefreshed.textContent = `Refreshed: ${fmtTimestamp(state.loadedAt)}`;
    dom.footerDataSummary.innerHTML =
      `Source: <code>${escapeHtml(state.sourceFile)}</code> &middot; ` +
      `${state.rawData.length.toLocaleString('en-US')} records &middot; ` +
      `${state.columnProfiles.length} columns &middot; Engine: <strong>${engineLabel}</strong>`;

    setStatus('ok', 'Dataset Ready');
    setUIState('ready');
    updateDashboard();
  }

  async function loadData() {
    setUIState('loading');
    setStatus('loading', 'Loading dataset…');

    /* 1. Embedded JSON in index.html so double-clicking via file:// always works */
    const embeddedEl = document.getElementById('embedded-data');
    if (embeddedEl && embeddedEl.textContent.trim()) {
      try {
        initializeLoadedDataset(JSON.parse(embeddedEl.textContent), 'embedded Data.json (in index.html)');
        return;
      } catch (err) {
        console.warn('Embedded JSON parse error, falling back to fetch:', err);
      }
    }

    /* 2. External fetch fallback when hosted over HTTP */
    let lastError = null;
    for (const url of ['./data.json', './Data.json']) {
      try {
        const res = await fetch(`${url}?t=${Date.now()}`, { cache: 'no-store' });
        if (!res.ok) { lastError = new Error(`HTTP ${res.status} for ${url}`); continue; }
        initializeLoadedDataset(await res.json(), url.replace('./', ''));
        return;
      } catch (err) {
        lastError = err;
      }
    }

    setStatus('error', 'Load Failed');
    dom.errorMessage.innerHTML =
      `<code>data.json</code> could not be loaded. Please place it next to <code>index.html</code> or keep the embedded dataset block intact.<br><br>` +
      `<small style="color:#FFA8A8;">Details: ${escapeHtml(lastError ? lastError.message : 'Unknown error')}</small>`;
    setUIState('error');
  }

  function validateDataset(parsed) {
    let records = parsed;
    if (!Array.isArray(records) && parsed && typeof parsed === 'object') {
      const k = Object.keys(parsed).find((key) => Array.isArray(parsed[key]));
      if (k) records = parsed[k];
    }
    if (!Array.isArray(records)) throw new Error('JSON file must contain an array of student record objects.');
    const clean = records.filter((item) => item && typeof item === 'object' && !Array.isArray(item));
    if (clean.length === 0) throw new Error('The dataset array is empty.');

    const seen = new Set();
    let dupes = 0;
    clean.forEach((row) => {
      const sig = JSON.stringify(row);
      if (seen.has(sig)) dupes++; else seen.add(sig);
    });
    return { records: clean, duplicateCount: dupes };
  }

  function identifyColumns(records) {
    const keySet = new Set();
    records.forEach((r) => Object.keys(r).forEach((k) => keySet.add(k)));
    const actualKeys = Array.from(keySet);
    const lowerMap = new Map(actualKeys.map((k) => [k.toLowerCase(), k]));

    state.columns = {};
    Object.entries(FIELD_CANDIDATES).forEach(([logical, aliases]) => {
      let found = null;
      for (const alias of aliases) {
        if (keySet.has(alias)) { found = alias; break; }
        const ci = lowerMap.get(alias.toLowerCase());
        if (ci) { found = ci; break; }
      }
      state.columns[logical] = found;
    });

    state.columnProfiles = actualKeys.map((col) => {
      let missing = 0, allNumeric = true;
      const numericVals = [], catCounts = new Map();
      records.forEach((row) => {
        const v = row[col];
        if (isMissing(v)) { missing++; return; }
        const n = toFiniteNumber(v);
        if (n !== null && typeof v !== 'boolean') numericVals.push(n); else allNumeric = false;
        const s = String(v).trim();
        catCounts.set(s, (catCounts.get(s) || 0) + 1);
      });
      const isNum = allNumeric && numericVals.length > 0;
      let summary = '';
      if (isNum) {
        summary = `${Math.min(...numericVals).toLocaleString('en-US')} – ${Math.max(...numericVals).toLocaleString('en-US')}`;
      } else {
        const top = Array.from(catCounts.entries()).sort((a, b) => b[1] - a[1]);
        summary = `${top.length} unique: ${top.slice(0, 4).map(([k]) => k).join(', ')}${top.length > 4 ? '…' : ''}`;
      }
      return { name: col, type: isNum ? 'Numeric' : 'Categorical', missing, summary };
    });
  }

  function getUniqueValues(records, columnName) {
    if (!columnName) return [];
    const counts = new Map();
    records.forEach((row) => {
      if (isMissing(row[columnName])) return;
      const label = String(row[columnName]).trim();
      counts.set(label, (counts.get(label) || 0) + 1);
    });
    return Array.from(counts.entries()).map(([value, count]) => ({ value, count })).sort((a, b) => a.value.localeCompare(b.value));
  }

  /* ==========================================================================
     3. CENTRALIZED FILTERING & CALCULATIONS
     ========================================================================== */
  function applyCommonFilters(records) {
    const { field: cField, gender: cGender, jobLevel: cLevel } = state.columns;
    const { fields, genders, levels } = state.filters;
    const cf = state.crossFilter;

    return records.filter((row) => {
      if (fields.size > 0 && cField && !fields.has(isMissing(row[cField]) ? '' : String(row[cField]).trim())) return false;
      if (genders.size > 0 && cGender && !genders.has(isMissing(row[cGender]) ? '' : String(row[cGender]).trim())) return false;
      if (levels.size > 0 && cLevel && !levels.has(isMissing(row[cLevel]) ? '' : String(row[cLevel]).trim())) return false;
      if (cf.dimension === 'field' && cf.value !== null && cField && String(row[cField] ?? '').trim() !== cf.value) return false;
      if (cf.dimension === 'level' && cf.value !== null && cLevel && String(row[cLevel] ?? '').trim() !== cf.value) return false;
      return true;
    });
  }

  function applySlicersOnly(records) {
    const { field: cField, gender: cGender, jobLevel: cLevel } = state.columns;
    const { fields, genders, levels } = state.filters;
    return records.filter((row) => {
      if (fields.size > 0 && cField && !fields.has(isMissing(row[cField]) ? '' : String(row[cField]).trim())) return false;
      if (genders.size > 0 && cGender && !genders.has(isMissing(row[cGender]) ? '' : String(row[cGender]).trim())) return false;
      if (levels.size > 0 && cLevel && !levels.has(isMissing(row[cLevel]) ? '' : String(row[cLevel]).trim())) return false;
      return true;
    });
  }

  function groupByField(records, col) {
    const map = new Map();
    if (!col) return map;
    records.forEach((row) => {
      if (isMissing(row[col])) return;
      const key = String(row[col]).trim();
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(row);
    });
    return map;
  }

  function calculateAverage(records, col) {
    if (!col || !records.length) return null;
    let sum = 0, count = 0;
    for (let i = 0; i < records.length; i++) {
      const n = toFiniteNumber(records[i][col]);
      if (n !== null) { sum += n; count++; }
    }
    return count > 0 ? sum / count : null;
  }

  function calculatePercentage(part, total) {
    return Number.isFinite(part) && Number.isFinite(total) && total > 0 ? (part / total) * 100 : null;
  }

  function calculateGPAImprovement(records) {
    const { hsGpa, uniGpa } = state.columns;
    if (!hsGpa || !uniGpa || !records.length) return null;
    let sum = 0, count = 0;
    for (let i = 0; i < records.length; i++) {
      const hs = toFiniteNumber(records[i][hsGpa]);
      const uni = toFiniteNumber(records[i][uniGpa]);
      if (hs !== null && uni !== null) { sum += (uni - hs); count++; }
    }
    return count > 0 ? sum / count : null;
  }

  function calculateTotalStudents(records) {
    const colId = state.columns.studentId;
    if (!colId) return records.length;
    const unique = new Set();
    let fallback = 0;
    records.forEach((r) => { if (isMissing(r[colId])) fallback++; else unique.add(String(r[colId]).trim()); });
    return unique.size + fallback;
  }

  function calculateSeniorLevelPercentage(records) {
    const col = state.columns.jobLevel;
    if (!col || !records.length) return null;
    let valid = 0, senior = 0;
    records.forEach((r) => {
      if (isMissing(r[col])) return;
      valid++;
      if (String(r[col]).toLowerCase().includes('senior')) senior++;
    });
    return calculatePercentage(senior, valid);
  }

  function calculateKPIs(records, perspective) {
    const c = state.columns;
    if (perspective === 'academic') {
      return [
        { id: 'acad-total', title: 'Total Students', rawValue: calculateTotalStudents(records), format: 'int', subtitle: c.studentId ? `Unique ${c.studentId} count` : 'Valid filtered records', tooltip: 'Counts unique student records matching the active slicers and chart selections.', icon: ICONS.users, accent: COLORS.blue, accentDark: '#2563EB' },
        { id: 'acad-hs-gpa', title: 'Average High School GPA', rawValue: calculateAverage(records, c.hsGpa), format: 'dec2', subtitle: c.hsGpa ? 'Mean school GPA' : 'Field missing', tooltip: `Arithmetic mean of non-missing ${c.hsGpa || 'HS GPA'} values.`, icon: ICONS.award, accent: COLORS.cyan, accentDark: '#0284C7' },
        { id: 'acad-uni-gpa', title: 'Average University GPA', rawValue: calculateAverage(records, c.uniGpa), format: 'dec2', subtitle: c.uniGpa ? 'Mean university GPA' : 'Field missing', tooltip: `Arithmetic mean of non-missing ${c.uniGpa || 'University GPA'} values.`, icon: ICONS.cap, accent: COLORS.emerald, accentDark: '#059669' },
        { id: 'acad-sat', title: 'Average SAT Score', rawValue: calculateAverage(records, c.satScore), format: 'int', subtitle: c.satScore ? 'Mean entrance exam score' : 'Field missing', tooltip: `Arithmetic mean of non-missing ${c.satScore || 'SAT'} values.`, icon: ICONS.target, accent: COLORS.purple, accentDark: '#7C3AED' },
        { id: 'acad-delta', title: 'Average GPA Improvement', rawValue: calculateGPAImprovement(records), format: 'signedDec2', subtitle: 'University GPA − High School GPA', tooltip: 'Mean difference of (University GPA − High School GPA) across records containing both valid values.', icon: ICONS.delta, accent: COLORS.orange, accentDark: '#D97706', highlightNegative: true }
      ];
    }
    if (perspective === 'skills') {
      return [
        { id: 'skills-intern', title: 'Avg Internships Completed', rawValue: calculateAverage(records, c.internships), format: 'dec2', subtitle: 'Per student in selection', tooltip: `Mean count of ${c.internships || 'internships'} (includes 0; excludes nulls).`, icon: ICONS.briefcase, accent: COLORS.blue, accentDark: '#2563EB' },
        { id: 'skills-proj', title: 'Avg Projects Completed', rawValue: calculateAverage(records, c.projects), format: 'dec2', subtitle: 'Hands-on portfolio count', tooltip: `Mean count of ${c.projects || 'projects'} across filtered students.`, icon: ICONS.layers, accent: COLORS.cyan, accentDark: '#0284C7' },
        { id: 'skills-cert', title: 'Average Certifications', rawValue: calculateAverage(records, c.certifications), format: 'dec2', subtitle: 'Credentials earned', tooltip: `Mean count of ${c.certifications || 'certifications'} across filtered students.`, icon: ICONS.cert, accent: COLORS.emerald, accentDark: '#059669' },
        { id: 'skills-soft', title: 'Average Soft Skills Score', rawValue: calculateAverage(records, c.softSkills), format: 'dec2', subtitle: 'Communication & teamwork', tooltip: `Mean ${c.softSkills || 'soft skills'} score across filtered students.`, icon: ICONS.spark, accent: COLORS.purple, accentDark: '#7C3AED' },
        { id: 'skills-net', title: 'Average Networking Score', rawValue: calculateAverage(records, c.networking), format: 'dec2', subtitle: 'Professional connections', tooltip: `Mean ${c.networking || 'networking'} score across filtered students.`, icon: ICONS.network, accent: COLORS.orange, accentDark: '#D97706' }
      ];
    }
    return [
      { id: 'career-salary', title: 'Average Starting Salary', rawValue: calculateAverage(records, c.salary), format: 'int', subtitle: 'Annualized (currency unspecified)', tooltip: 'Mean Starting_Salary. No currency metadata exists in the dataset, so values are formatted without a currency symbol.', icon: ICONS.money, accent: COLORS.emerald, accentDark: '#059669' },
      { id: 'career-offers', title: 'Average Job Offers', rawValue: calculateAverage(records, c.jobOffers), format: 'dec2', subtitle: 'Offers per student', tooltip: 'Mean Job_Offers value (includes 0; excludes nulls).', icon: ICONS.offer, accent: COLORS.blue, accentDark: '#2563EB' },
      { id: 'career-sat', title: 'Avg Career Satisfaction', rawValue: calculateAverage(records, c.satisfaction), format: 'dec2', subtitle: 'Reported rating scale', tooltip: 'Mean Career_Satisfaction score across filtered students.', icon: ICONS.smile, accent: COLORS.cyan, accentDark: '#0284C7' },
      { id: 'career-promo', title: 'Avg Years to Promotion', rawValue: calculateAverage(records, c.yearsToPromotion), format: 'dec2', subtitle: 'Lower means faster growth', tooltip: 'Mean Years_to_Promotion across filtered students.', icon: ICONS.clock, accent: COLORS.orange, accentDark: '#D97706' },
      { id: 'career-senior', title: 'Senior-Level Students %', rawValue: calculateSeniorLevelPercentage(records), format: 'pct1', subtitle: 'Share in Senior role', tooltip: 'Percentage of valid Current_Job_Level values classified as Senior (case-insensitive).', icon: ICONS.trend, accent: COLORS.purple, accentDark: '#7C3AED' }
    ];
  }

  /* ==========================================================================
     4. SLICERS & FILTER UI
     ========================================================================== */
  function populateSlicerOptions() {
    state.allOptions.fields = getUniqueValues(state.rawData, state.columns.field);
    state.allOptions.genders = getUniqueValues(state.rawData, state.columns.gender);
    state.allOptions.levels = getUniqueValues(state.rawData, state.columns.jobLevel);
    ['fields', 'genders', 'levels'].forEach((k) => { renderSlicerList(k, ''); updateSlicerTriggerText(k); });
  }

  function renderSlicerList(key, query) {
    const container = document.getElementById(`slicerOptions-${key}`);
    if (!container) return;
    const items = state.allOptions[key] || [];
    const selected = state.filters[key];
    const q = (query || '').trim().toLowerCase();

    if (!items.length) {
      container.innerHTML = `<div class="slicer-option"><span class="slicer-option-label" style="color:var(--text-muted)">Field not available</span></div>`;
      return;
    }

    const filteredItems = q ? items.filter((it) => it.value.toLowerCase().includes(q)) : items;
    const allRow = !q ? `<label class="slicer-option slicer-option-all"><input type="checkbox" data-slicer-all="${key}" ${selected.size === 0 ? 'checked' : ''}><span class="slicer-option-label">All (${items.length})</span><span class="slicer-option-count">${state.rawData.length}</span></label>` : '';
    const rows = filteredItems.map((it) => `<label class="slicer-option"><input type="checkbox" data-slicer-key="${key}" value="${escapeHtml(it.value)}" ${selected.has(it.value) ? 'checked' : ''}><span class="slicer-option-label" title="${escapeHtml(it.value)}">${escapeHtml(it.value)}</span><span class="slicer-option-count">${it.count}</span></label>`).join('');
    container.innerHTML = allRow + (rows || '<div class="slicer-option"><span class="slicer-option-label" style="color:var(--text-muted)">No matching options</span></div>');

    container.querySelectorAll('input[data-slicer-all]').forEach((cb) => {
      cb.addEventListener('change', () => { state.filters[key].clear(); renderSlicerList(key, query); updateSlicerTriggerText(key); updateDashboard(); });
    });
    container.querySelectorAll('input[data-slicer-key]').forEach((cb) => {
      cb.addEventListener('change', () => {
        if (cb.checked) state.filters[key].add(cb.value); else state.filters[key].delete(cb.value);
        if (state.filters[key].size === items.length) state.filters[key].clear();
        renderSlicerList(key, query); updateSlicerTriggerText(key); updateDashboard();
      });
    });
  }

  function updateSlicerTriggerText(key) {
    const valEl = document.getElementById(`slicerValue-${key}`);
    const badgeEl = document.getElementById(`slicerCount-${key}`);
    const trigger = document.getElementById(`slicerTrigger-${key}`);
    const defaults = { fields: 'All Fields', genders: 'All Genders', levels: 'All Levels' };
    const sel = state.filters[key];
    if (!valEl || !badgeEl || !trigger) return;
    if (sel.size === 0) { valEl.textContent = defaults[key]; badgeEl.classList.add('hidden'); trigger.classList.remove('has-selection'); }
    else if (sel.size === 1) { valEl.textContent = Array.from(sel)[0]; badgeEl.textContent = '1'; badgeEl.classList.remove('hidden'); trigger.classList.add('has-selection'); }
    else { valEl.textContent = `${sel.size} selected`; badgeEl.textContent = String(sel.size); badgeEl.classList.remove('hidden'); trigger.classList.add('has-selection'); }
  }

  function renderActiveFilterChips() {
    const chips = [];
    const labels = { fields: 'Field', genders: 'Gender', levels: 'Job Level' };
    ['fields', 'genders', 'levels'].forEach((k) => state.filters[k].forEach((v) => chips.push({ type: 'slicer', key: k, value: v, text: `${labels[k]}: ${v}` })));
    if (state.crossFilter.dimension && state.crossFilter.value !== null) {
      chips.push({ type: 'cross', key: state.crossFilter.dimension, value: state.crossFilter.value, text: `Chart Filter · ${state.crossFilter.dimension === 'field' ? 'Field' : 'Job Level'}: ${state.crossFilter.value}` });
    }
    dom.clearFiltersBtn.disabled = chips.length === 0;
    if (!chips.length) {
      dom.activeFiltersStrip.innerHTML = '<span class="active-filters-empty">Showing complete dataset &mdash; use slicers or click chart categories to filter.</span>';
      return;
    }
    dom.activeFiltersStrip.innerHTML = chips.map((c, i) => `<span class="filter-chip ${c.type === 'cross' ? 'filter-chip-cross' : ''}"><span>${escapeHtml(c.text)}</span><button type="button" class="filter-chip-remove" data-chip-idx="${i}" aria-label="Remove filter">&times;</button></span>`).join('');
    dom.activeFiltersStrip.querySelectorAll('.filter-chip-remove').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chip = chips[Number(btn.dataset.chipIdx)];
        if (!chip) return;
        if (chip.type === 'cross') state.crossFilter = { dimension: null, value: null };
        else {
          state.filters[chip.key].delete(chip.value);
          const s = document.getElementById(`slicerSearch-${chip.key}`);
          renderSlicerList(chip.key, s ? s.value : '');
          updateSlicerTriggerText(chip.key);
        }
        updateDashboard();
      });
    });
  }

  function clearAllFilters() {
    ['fields', 'genders', 'levels'].forEach((k) => {
      state.filters[k].clear();
      const s = document.getElementById(`slicerSearch-${k}`);
      if (s) s.value = '';
      renderSlicerList(k, ''); updateSlicerTriggerText(k);
    });
    state.crossFilter = { dimension: null, value: null };
    updateDashboard();
  }

  function toggleCrossFilter(dimension, value) {
    if (state.crossFilter.dimension === dimension && state.crossFilter.value === value) state.crossFilter = { dimension: null, value: null };
    else state.crossFilter = { dimension, value };
    updateDashboard();
  }

  /* ==========================================================================
     5. DASHBOARD ORCHESTRATION & PERSPECTIVE NAVIGATION
     ========================================================================== */
  function setUIState(mode) {
    dom.loadingState.classList.toggle('hidden', mode !== 'loading');
    dom.errorState.classList.toggle('hidden', mode !== 'error');
    dom.emptyState.classList.toggle('hidden', mode !== 'empty');
    dom.dashboardWorkspace.classList.toggle('hidden', mode !== 'ready');
  }

  function setStatus(kind, text) {
    dom.datasetStatus.classList.remove('status-loading', 'status-ok', 'status-error');
    dom.datasetStatus.classList.add(`status-${kind}`);
    dom.datasetStatusText.textContent = text;
  }

  function updatePerspective(perspective) {
    if (!PERSPECTIVE_META[perspective] || perspective === state.activePerspective) return;
    state.activePerspective = perspective;
    document.querySelectorAll('.nav-tab').forEach((t) => {
      const a = t.dataset.perspective === perspective;
      t.classList.toggle('active', a); t.setAttribute('aria-selected', String(a));
    });
    document.querySelectorAll('.perspective-panel').forEach((p) => p.classList.toggle('active', p.id === `panel-${perspective}`));
    const meta = PERSPECTIVE_META[perspective];
    dom.perspectiveEyebrow.textContent = meta.eyebrow;
    dom.perspectiveTitle.textContent = meta.title;
    dom.perspectiveQuestion.textContent = meta.question;

    if (state.rawData.length > 0 && state.filteredData.length > 0) {
      renderKPICards(calculateKPIs(state.filteredData, state.activePerspective));
      requestAnimationFrame(() => renderCharts());
    }
  }

  function updateDashboard() {
    if (!state.rawData.length) return;
    state.filteredData = applyCommonFilters(state.rawData);
    renderActiveFilterChips();
    const n = state.filteredData.length, tot = state.rawData.length;
    dom.cohortBadge.textContent = `Showing ${n.toLocaleString('en-US')} of ${tot.toLocaleString('en-US')} students (${((n / tot) * 100).toFixed(1)}%)`;

    if (n === 0) { destroyExistingCharts(); setUIState('empty'); return; }
    setUIState('ready');
    const meta = PERSPECTIVE_META[state.activePerspective];
    dom.perspectiveEyebrow.textContent = meta.eyebrow;
    dom.perspectiveTitle.textContent = meta.title;
    dom.perspectiveQuestion.textContent = meta.question;
    renderKPICards(calculateKPIs(state.filteredData, state.activePerspective));
    requestAnimationFrame(() => renderCharts());
  }

  /* ==========================================================================
     6. KPI CARDS
     ========================================================================== */
  function formatKpiValue(val, format) {
    if (val === null || !Number.isFinite(val)) return 'N/A';
    if (format === 'int') return fmtInt(val);
    if (format === 'signedDec2') return fmtSignedDec(val, 2);
    if (format === 'pct1') return fmtPercent(val, 1);
    return fmtDec(val, 2);
  }

  function animateValue(el, start, end, format) {
    if (end === null || !Number.isFinite(end)) { el.textContent = 'N/A'; return; }
    const from = Number.isFinite(start) ? start : 0;
    if (Math.abs(end - from) < 1e-9) { el.textContent = formatKpiValue(end, format); return; }
    const dur = 340, t0 = performance.now();
    (function tick(now) {
      const p = Math.min((now - t0) / dur, 1);
      el.textContent = formatKpiValue(from + (end - from) * (1 - Math.pow(1 - p, 3)), format);
      if (p < 1) requestAnimationFrame(tick); else el.textContent = formatKpiValue(end, format);
    })(t0);
  }

  function renderKPICards(kpis) {
    dom.kpiGrid.innerHTML = kpis.map((kpi) => {
      const neg = kpi.highlightNegative && kpi.rawValue !== null && kpi.rawValue < 0;
      return `<article class="kpi-card" style="--kpi-accent:${kpi.accent}; --kpi-accent-dark:${kpi.accentDark};">
        <div class="kpi-top">
          <div class="kpi-title-group">
            <div class="kpi-icon" aria-hidden="true">${kpi.icon}</div>
            <div class="kpi-label">${escapeHtml(kpi.title)}</div>
          </div>
          <div class="kpi-info-wrap">
            <button type="button" class="kpi-info-btn" aria-label="About ${escapeHtml(kpi.title)}">i</button>
            <div class="kpi-tooltip" role="tooltip">${escapeHtml(kpi.tooltip)}</div>
          </div>
        </div>
        <div class="kpi-value ${neg ? 'kpi-value-negative' : ''}" id="kpi-val-${kpi.id}">${formatKpiValue(kpi.rawValue, kpi.format)}</div>
        <p class="kpi-subtitle">${escapeHtml(kpi.subtitle)}</p>
      </article>`;
    }).join('');
    kpis.forEach((kpi) => {
      const el = document.getElementById(`kpi-val-${kpi.id}`);
      if (el && kpi.rawValue !== null) animateValue(el, state.lastRenderedKpis[kpi.id], kpi.rawValue, kpi.format);
      state.lastRenderedKpis[kpi.id] = kpi.rawValue;
    });
  }

  /* ==========================================================================
     7. CHART.JS PLUGINS (FIXED DEEP MERGE) + BUILT-IN OFFLINE CANVAS ENGINE
     ========================================================================== */
  const dataLabelsPlugin = {
    id: 'enterpriseDataLabels',
    afterDatasetsDraw(chart) {
      const opts = chart.options?.plugins?.enterpriseDataLabels;
      if (!opts || !opts.enabled || !chart.chartArea) return;
      const { ctx } = chart;
      const horiz = chart.options.indexAxis === 'y';
      const fmt = opts.formatter || ((v) => String(v));
      ctx.save();
      ctx.font = '600 11px Inter, -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillStyle = '#E2E8F0';
      ctx.textBaseline = 'middle';
      chart.data.datasets.forEach((ds, di) => {
        if (ds.hideDataLabels) return;
        const meta = chart.getDatasetMeta(di);
        if (meta.hidden) return;
        meta.data.forEach((bar, i) => {
          const val = ds.data[i];
          if (val === null || val === undefined || !Number.isFinite(Number(val))) return;
          const label = fmt(Number(val), i);
          if (horiz) {
            ctx.textAlign = 'left';
            const x = Math.min(bar.x + 6, chart.chartArea.right - ctx.measureText(label).width - 2);
            ctx.fillText(label, Math.max(bar.x + 5, x), bar.y);
          } else {
            ctx.textAlign = 'center';
            ctx.fillText(label, bar.x, Math.max(bar.y - 9, chart.chartArea.top + 8));
          }
        });
      });
      ctx.restore();
    }
  };

  const diagonalRefPlugin = {
    id: 'diagonalRefLine',
    beforeDatasetsDraw(chart) {
      const opts = chart.options?.plugins?.diagonalRefLine;
      if (!opts || !opts.enabled) return;
      const { ctx, scales: { x, y } } = chart;
      if (!x || !y) return;
      const minV = Math.max(x.min, y.min), maxV = Math.min(x.max, y.max);
      if (!Number.isFinite(minV) || !Number.isFinite(maxV) || minV >= maxV) return;
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 170, 76, 0.78)';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([6, 5]);
      ctx.beginPath();
      ctx.moveTo(x.getPixelForValue(minV), y.getPixelForValue(minV));
      ctx.lineTo(x.getPixelForValue(maxV), y.getPixelForValue(maxV));
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#FFAA4C';
      ctx.font = '600 10px Inter, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText('Equal GPA (y = x)', x.getPixelForValue(maxV) - 6, y.getPixelForValue(maxV) + 12);
      ctx.restore();
    }
  };

  const trendLinePlugin = {
    id: 'olsTrendLine',
    beforeDatasetsDraw(chart) {
      const opts = chart.options?.plugins?.olsTrendLine;
      if (!opts || !opts.enabled || !opts.reg) return;
      const { ctx, scales: { x, y } } = chart;
      if (!x || !y) return;
      const { slope, intercept } = opts.reg;
      const x1 = x.min, x2 = x.max;
      const y1 = slope * x1 + intercept, y2 = slope * x2 + intercept;
      if (![x1, x2, y1, y2].every(Number.isFinite)) return;
      ctx.save();
      ctx.beginPath();
      ctx.rect(chart.chartArea.left, chart.chartArea.top, chart.chartArea.width, chart.chartArea.height);
      ctx.clip();
      ctx.strokeStyle = opts.color || 'rgba(245, 247, 250, 0.52)';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(x.getPixelForValue(x1), y.getPixelForValue(y1));
      ctx.lineTo(x.getPixelForValue(x2), y.getPixelForValue(y2));
      ctx.stroke();
      ctx.restore();
    }
  };

  const donutCenterPlugin = {
    id: 'donutCenterText',
    afterDraw(chart) {
      const opts = chart.options?.plugins?.donutCenterText;
      if (!opts || !opts.enabled || !chart.chartArea) return;
      const { ctx, chartArea } = chart;
      const cx = (chartArea.left + chartArea.right) / 2;
      const cy = (chartArea.top + chartArea.bottom) / 2;
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F5F7FA';
      ctx.font = '800 22px Inter, sans-serif';
      ctx.fillText(opts.value, cx, cy - 8);
      ctx.fillStyle = '#AAB5C5';
      ctx.font = '600 11px Inter, sans-serif';
      ctx.fillText(opts.label, cx, cy + 13);
      ctx.restore();
    }
  };

  function initChartDefaults() {
    Chart.register(dataLabelsPlugin, diagonalRefPlugin, trendLinePlugin, donutCenterPlugin);
    Chart.defaults.font.family = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    Chart.defaults.color = COLORS.tick;
    Chart.defaults.animation.duration = 360;
  }

  /* Deep-merge plugins & preserve defaults properly (FIX for single-series legends & tooltips!) */
  function baseChartOptions(overrides = {}) {
    const ovPlugins = overrides.plugins || {};
    const defaultLegend = {
      display: false,
      labels: { color: COLORS.tick, boxWidth: 10, boxHeight: 10, usePointStyle: true, pointStyle: 'circle', font: { size: 11, weight: '500' } }
    };
    const defaultTooltip = {
      backgroundColor: COLORS.tooltipBg,
      borderColor: COLORS.tooltipBorder,
      borderWidth: 1,
      titleColor: '#F8FAFC',
      bodyColor: '#CBD5E1',
      padding: 11,
      cornerRadius: 8,
      titleFont: { size: 12, weight: '700' },
      bodyFont: { size: 11.5 },
      displayColors: true,
      boxPadding: 5
    };

    const mergedPlugins = {
      ...ovPlugins,
      legend: { ...defaultLegend, ...(ovPlugins.legend || {}), labels: { ...defaultLegend.labels, ...(ovPlugins.legend?.labels || {}) } },
      tooltip: { ...defaultTooltip, ...(ovPlugins.tooltip || {}) }
    };

    return {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'nearest', intersect: true },
      ...overrides,
      plugins: mergedPlugins
    };
  }

  /* ---------- Built-in Zero-Dependency HiDPI Canvas Renderer ---------- */
  function showFallbackTooltip(clientX, clientY, title, rows) {
    const tip = dom.fallbackTooltip;
    if (!tip) return;
    const html = (title ? `<div class="canvas-tooltip-title">${escapeHtml(title)}</div>` : '') +
      rows.map((r) => `<div class="canvas-tooltip-row">${r.color ? `<span class="canvas-tooltip-swatch" style="background:${r.color};"></span>` : ''}<span>${escapeHtml(r.text)}</span></div>`).join('');
    tip.innerHTML = html;
    tip.classList.remove('hidden');
    const pad = 14;
    const tw = tip.offsetWidth || 200, th = tip.offsetHeight || 60;
    const left = clientX + pad + tw > window.innerWidth ? clientX - tw - pad : clientX + pad;
    const top = clientY + pad + th > window.innerHeight ? clientY - th - pad : clientY + pad;
    tip.style.left = `${Math.max(8, left)}px`;
    tip.style.top = `${Math.max(8, top)}px`;
  }

  function hideFallbackTooltip() {
    if (dom.fallbackTooltip) dom.fallbackTooltip.classList.add('hidden');
  }

  function renderBuiltInCanvasChart(canvas, config) {
    const parent = canvas.parentElement;
    const width = Math.max(240, parent.clientWidth || 360);
    const height = Math.max(200, parent.clientHeight || 300);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const hits = [];
    const { type, data, options = {} } = config;
    const plugins = options.plugins || {};
    const showLegend = Boolean(plugins.legend && plugins.legend.display);

    /* Helper: nice numeric ticks */
    function niceTicks(minV, maxV, count = 5) {
      if (!Number.isFinite(minV) || !Number.isFinite(maxV)) return [0, 1];
      if (maxV <= minV) maxV = minV + 1;
      const stepRaw = (maxV - minV) / count;
      const mag = Math.pow(10, Math.floor(Math.log10(stepRaw)));
      const norm = stepRaw / mag;
      const step = (norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 5 ? 5 : 10) * mag;
      const start = Math.floor(minV / step) * step;
      const ticks = [];
      for (let v = start; v <= maxV + step * 0.001; v += step) ticks.push(Number(v.toFixed(6)));
      return ticks;
    }

    function drawLegendTop(items, x0, y0, maxW) {
      let cx = x0;
      ctx.font = '600 11px Inter, sans-serif';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      items.forEach((it) => {
        const w = ctx.measureText(it.label).width + 24;
        if (cx + w > x0 + maxW) return;
        ctx.fillStyle = it.color;
        ctx.beginPath(); ctx.arc(cx + 5, y0, 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = COLORS.tick;
        ctx.fillText(it.label, cx + 13, y0);
        cx += w;
      });
    }

    function truncLabel(txt, maxLen = 16) {
      const s = String(txt);
      return s.length > maxLen ? `${s.slice(0, maxLen - 1)}…` : s;
    }

    function roundBar(x, y, w, h, r = 4) {
      const rr = Math.min(r, w / 2, h / 2);
      if (rr <= 0) { ctx.fillRect(x, y, w, h); return; }
      ctx.beginPath();
      ctx.moveTo(x + rr, y);
      ctx.lineTo(x + w - rr, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
      ctx.lineTo(x + w, y + h - rr);
      ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
      ctx.lineTo(x + rr, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
      ctx.lineTo(x, y + rr);
      ctx.quadraticCurveTo(x, y, x + rr, y);
      ctx.closePath();
      ctx.fill();
    }

    function evalTooltipRows(ds, di, i, lbl, val, color, fallbackFmt) {
      const cb = plugins.tooltip?.callbacks;
      if (cb?.label) {
        const res = cb.label({ dataIndex: i, datasetIndex: di, raw: ds.data[i], label: lbl, dataset: ds });
        const lines = (Array.isArray(res) ? res : [res]).filter(Boolean).map((t) => ({ color, text: String(t) }));
        if (cb.afterBody) {
          const ab = cb.afterBody([{ dataIndex: i, datasetIndex: di, raw: ds.data[i] }]);
          (Array.isArray(ab) ? ab : [ab]).filter(Boolean).forEach((t) => lines.push({ color: null, text: String(t) }));
        }
        if (lines.length) return lines;
      }
      return [{ color, text: `${ds.label || 'Value'}: ${fallbackFmt ? fallbackFmt(val, i) : Number(val).toLocaleString('en-US')}` }];
    }

    function drawFrame(hoverHit) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      hits.length = 0;

    /* ---- DOUGHNUT ---- */
    if (type === 'doughnut') {
      const ds = data.datasets[0];
      const total = ds.data.reduce((a, b) => a + (Number(b) || 0), 0) || 1;
      const legendH = 56;
      const cx = width / 2;
      const cy = (height - legendH) / 2 + 4;
      const outerR = Math.max(42, Math.min(cx - 28, (height - legendH) / 2 - 14));
      const innerR = outerR * 0.64;
      let angle = -Math.PI / 2;

      ds.data.forEach((val, i) => {
        const sweep = (val / total) * Math.PI * 2;
        const start = angle, end = angle + sweep;
        const mid = (start + end) / 2;
        const isHover = hoverHit && hoverHit.kind === 'arc' && hoverHit.index === i;
        const ox = isHover ? Math.cos(mid) * 6 : 0;
        const oy = isHover ? Math.sin(mid) * 6 : 0;
        const color = Array.isArray(ds.backgroundColor) ? ds.backgroundColor[i] : ds.backgroundColor;
        ctx.beginPath();
        ctx.arc(cx + ox, cy + oy, outerR, start, end);
        ctx.arc(cx + ox, cy + oy, innerR, end, start, true);
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
        ctx.lineWidth = isHover ? 2 : 3;
        ctx.strokeStyle = isHover ? '#FFFFFF' : '#1D293B';
        ctx.stroke();

        hits.push({
          kind: 'arc', cx, cy, innerR, outerR, start, end, index: i, datasetIndex: 0,
          title: data.labels[i],
          rows: evalTooltipRows(ds, 0, i, data.labels[i], val, color, null)
        });
        angle = end;
      });

      if (plugins.donutCenterText?.enabled) {
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillStyle = '#F5F7FA'; ctx.font = '800 22px Inter, sans-serif';
        ctx.fillText(plugins.donutCenterText.value, cx, cy - 8);
        ctx.fillStyle = '#AAB5C5'; ctx.font = '600 11px Inter, sans-serif';
        ctx.fillText(plugins.donutCenterText.label, cx, cy + 13);
      }

      /* Centered wrapped bottom legend */
      ctx.font = '500 11px Inter, sans-serif';
      const itemW = data.labels.map((lbl) => ctx.measureText(truncLabel(lbl, 20)).width + 26);
      const totalRowW = itemW.reduce((s, w) => s + w, 0);
      if (totalRowW <= width - 20) {
        let lx = (width - totalRowW) / 2;
        const ly = height - legendH + 26;
        data.labels.forEach((lbl, i) => {
          const color = Array.isArray(ds.backgroundColor) ? ds.backgroundColor[i] : ds.backgroundColor;
          ctx.fillStyle = color; ctx.beginPath(); ctx.arc(lx + 5, ly, 4.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = COLORS.text; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
          ctx.fillText(truncLabel(lbl, 20), lx + 14, ly);
          lx += itemW[i];
        });
      } else {
        const cols = Math.min(2, data.labels.length);
        data.labels.forEach((lbl, i) => {
          const row = Math.floor(i / cols), col = i % cols;
          const segW = (width - 24) / cols;
          const lx = 12 + col * segW + 8;
          const ly = height - legendH + 16 + row * 20;
          const color = Array.isArray(ds.backgroundColor) ? ds.backgroundColor[i] : ds.backgroundColor;
          ctx.fillStyle = color; ctx.beginPath(); ctx.arc(lx, ly, 4.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = COLORS.text; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
          ctx.fillText(truncLabel(lbl, 19), lx + 9, ly);
        });
      }
    }

    /* ---- SCATTER ---- */
    else if (type === 'scatter') {
      const pts = data.datasets[0].data || [];
      const pad = { l: 50, r: 18, t: 18, b: 40 };
      const cw = width - pad.l - pad.r, ch = height - pad.t - pad.b;
      const xVals = pts.map((p) => p.x), yVals = pts.map((p) => p.y);
      const sx = options.scales?.x || {}, sy = options.scales?.y || {};
      const xMin = sx.min !== undefined ? sx.min : Math.min(...xVals) - (Math.max(...xVals) - Math.min(...xVals) || 1) * 0.08;
      const xMax = sx.max !== undefined ? sx.max : Math.max(...xVals) + (Math.max(...xVals) - Math.min(...xVals) || 1) * 0.08;
      const yMin = sy.min !== undefined ? sy.min : Math.min(...yVals) - (Math.max(...yVals) - Math.min(...yVals) || 1) * 0.08;
      const yMax = sy.max !== undefined ? sy.max : Math.max(...yVals) + (Math.max(...yVals) - Math.min(...yVals) || 1) * 0.08;
      const px = (v) => pad.l + ((v - xMin) / (xMax - xMin || 1)) * cw;
      const py = (v) => pad.t + ch - ((v - yMin) / (yMax - yMin || 1)) * ch;

      ctx.font = '500 10.5px Inter, sans-serif';
      niceTicks(yMin, yMax, 5).forEach((t) => {
        const y = py(t);
        if (y < pad.t - 2 || y > pad.t + ch + 2) return;
        ctx.strokeStyle = COLORS.grid; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(pad.l + cw, y); ctx.stroke();
        ctx.fillStyle = COLORS.tick; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
        ctx.fillText(sy.ticks?.callback ? sy.ticks.callback(t) : String(t), pad.l - 7, y);
      });
      niceTicks(xMin, xMax, 5).forEach((t) => {
        const x = px(t);
        if (x < pad.l - 2 || x > pad.l + cw + 2) return;
        ctx.strokeStyle = COLORS.grid; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(x, pad.t); ctx.lineTo(x, pad.t + ch); ctx.stroke();
        ctx.fillStyle = COLORS.tick; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
        ctx.fillText(sx.ticks?.callback ? sx.ticks.callback(t) : String(t), x, pad.t + ch + 6);
      });

      ctx.fillStyle = COLORS.tick; ctx.font = '600 11px Inter, sans-serif';
      if (sx.title?.text) { ctx.textAlign = 'center'; ctx.textBaseline = 'bottom'; ctx.fillText(sx.title.text, pad.l + cw / 2, height - 4); }
      if (sy.title?.text) {
        ctx.save(); ctx.translate(13, pad.t + ch / 2); ctx.rotate(-Math.PI / 2);
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(sy.title.text, 0, 0); ctx.restore();
      }

      if (plugins.diagonalRefLine?.enabled) {
        const lo = Math.max(xMin, yMin), hi = Math.min(xMax, yMax);
        if (lo < hi) {
          ctx.save(); ctx.strokeStyle = 'rgba(255,170,76,0.8)'; ctx.lineWidth = 1.6; ctx.setLineDash([6, 5]);
          ctx.beginPath(); ctx.moveTo(px(lo), py(lo)); ctx.lineTo(px(hi), py(hi)); ctx.stroke();
          ctx.setLineDash([]); ctx.fillStyle = '#FFAA4C'; ctx.font = '600 10px Inter, sans-serif';
          ctx.textAlign = 'right'; ctx.fillText('Equal GPA (y = x)', px(hi) - 5, py(hi) + 12); ctx.restore();
        }
      }

      if (plugins.olsTrendLine?.enabled && plugins.olsTrendLine.reg) {
        const { slope, intercept } = plugins.olsTrendLine.reg;
        ctx.save(); ctx.beginPath(); ctx.rect(pad.l, pad.t, cw, ch); ctx.clip();
        ctx.strokeStyle = plugins.olsTrendLine.color || 'rgba(245,247,250,0.5)'; ctx.lineWidth = 1.8; ctx.setLineDash([5, 5]);
        ctx.beginPath(); ctx.moveTo(px(xMin), py(slope * xMin + intercept)); ctx.lineTo(px(xMax), py(slope * xMax + intercept)); ctx.stroke();
        ctx.restore();
      }

      const ds = data.datasets[0];
      pts.forEach((p, i) => {
        const x = px(p.x), y = py(p.y);
        const isHover = hoverHit && hoverHit.kind === 'circle' && hoverHit.index === i;
        const rBase = Array.isArray(ds.pointRadius) ? ds.pointRadius[i] : (ds.pointRadius || 5);
        const r = isHover ? rBase + 3 : rBase;
        const bg = Array.isArray(ds.backgroundColor) ? ds.backgroundColor[i] : ds.backgroundColor;
        const bc = Array.isArray(ds.borderColor) ? ds.borderColor[i] : ds.borderColor;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = bg; ctx.fill();
        ctx.lineWidth = isHover ? 2.5 : 1.5; ctx.strokeStyle = isHover ? '#FFFFFF' : bc; ctx.stroke();

        const title = plugins.tooltip?.callbacks?.title ? plugins.tooltip.callbacks.title([{ raw: p }]) : `${p.count || 1} student(s)`;
        const rawLines = plugins.tooltip?.callbacks?.label ? plugins.tooltip.callbacks.label({ raw: p }) : [`X: ${p.x}`, `Y: ${p.y}`];
        const lines = (Array.isArray(rawLines) ? rawLines : [rawLines]).map((t) => ({ color: bc, text: t }));
        hits.push({ kind: 'circle', x, y, r: Math.max(rBase + 5, 11), index: i, datasetIndex: 0, title, rows: lines });
      });
    }

    /* ---- BAR / COLUMN / CLUSTERED BAR ---- */
    else if (type === 'bar') {
      const horiz = options.indexAxis === 'y';
      const labels = data.labels || [];
      const datasets = data.datasets || [];
      const allNums = datasets.flatMap((ds) => ds.data.filter((v) => v !== null && Number.isFinite(Number(v))).map(Number));
      const scaleVal = horiz ? (options.scales?.x || {}) : (options.scales?.y || {});
      const vMin = scaleVal.min !== undefined ? scaleVal.min : (scaleVal.beginAtZero ? 0 : Math.min(0, ...allNums));
      const vMaxRaw = scaleVal.max !== undefined ? scaleVal.max : (scaleVal.suggestedMax !== undefined ? Math.max(scaleVal.suggestedMax, ...allNums) : Math.max(...allNums) * 1.15);
      const vMax = vMaxRaw > vMin ? vMaxRaw : vMin + 1;
      const dl = plugins.enterpriseDataLabels;
      const dlFmt = dl?.enabled ? (dl.formatter || ((v) => String(v))) : null;

      ctx.font = '500 11px Inter, sans-serif';
      const maxLblW = horiz && labels.length ? Math.max(...labels.map((l) => ctx.measureText(truncLabel(l, 18)).width)) : 40;
      const pad = horiz
        ? { l: Math.min(148, Math.max(82, Math.round(maxLblW + 16))), r: dlFmt ? 56 : 20, t: showLegend ? 28 : 12, b: 30 }
        : { l: 48, r: 16, t: showLegend ? 30 : (dlFmt ? 24 : 14), b: labels.length > 6 ? 60 : 42 };
      const cw = Math.max(80, width - pad.l - pad.r);
      const ch = Math.max(80, height - pad.t - pad.b);

      if (showLegend) {
        drawLegendTop(datasets.map((ds) => ({
          label: ds.label || '',
          color: Array.isArray(ds.backgroundColor) ? ds.backgroundColor[0] : ds.backgroundColor
        })), pad.l, 13, cw);
      }

      ctx.font = '500 10.5px Inter, sans-serif';
      const ticks = niceTicks(vMin, vMax, 5);
      if (horiz) {
        const px = (v) => pad.l + ((v - vMin) / (vMax - vMin)) * cw;
        ticks.forEach((t) => {
          const x = px(t);
          if (x < pad.l - 1 || x > pad.l + cw + 1) return;
          ctx.strokeStyle = COLORS.grid; ctx.beginPath(); ctx.moveTo(x, pad.t); ctx.lineTo(x, pad.t + ch); ctx.stroke();
          ctx.fillStyle = COLORS.tick; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
          ctx.fillText(scaleVal.ticks?.callback ? scaleVal.ticks.callback(t) : String(t), x, pad.t + ch + 6);
        });
        const slot = ch / Math.max(labels.length, 1);
        const groupH = Math.min(slot * 0.74, datasets.length * 46);
        const barH = groupH / Math.max(datasets.length, 1);
        labels.forEach((lbl, i) => {
          const gy = pad.t + i * slot + (slot - groupH) / 2;
          const rowHover = hoverHit && hoverHit.kind === 'rect' && hoverHit.index === i;
          ctx.fillStyle = rowHover ? '#FFFFFF' : COLORS.text;
          ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
          ctx.font = rowHover ? '700 11px Inter, sans-serif' : '500 11px Inter, sans-serif';
          ctx.fillText(truncLabel(lbl, 18), pad.l - 8, pad.t + i * slot + slot / 2);
          datasets.forEach((ds, di) => {
            const val = Number(ds.data[i]);
            if (!Number.isFinite(val)) return;
            const bw = Math.max(3, px(val) - pad.l);
            const by = gy + di * barH;
            const bh = Math.max(3, barH - 2);
            const color = Array.isArray(ds.backgroundColor) ? ds.backgroundColor[i] : ds.backgroundColor;
            ctx.fillStyle = color;
            roundBar(pad.l, by, bw, bh, 3);
            if (hoverHit && hoverHit.kind === 'rect' && hoverHit.index === i && hoverHit.datasetIndex === di) {
              ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 1.4; ctx.strokeRect(pad.l, by, bw, bh);
            }
            if (dlFmt && !ds.hideDataLabels) {
              ctx.fillStyle = '#E2E8F0'; ctx.textAlign = 'left'; ctx.font = '600 10.5px Inter, sans-serif';
              ctx.fillText(dlFmt(val, i), pad.l + bw + 6, by + bh / 2);
            }
            hits.push({
              kind: 'rect', x: pad.l, y: by, w: bw + 26, h: Math.max(barH, 10), index: i, datasetIndex: di,
              title: String(lbl),
              rows: evalTooltipRows(ds, di, i, lbl, val, color, dlFmt)
            });
          });
        });
      } else {
        const py = (v) => pad.t + ch - ((v - vMin) / (vMax - vMin)) * ch;
        ticks.forEach((t) => {
          const y = py(t);
          if (y < pad.t - 1 || y > pad.t + ch + 1) return;
          ctx.strokeStyle = COLORS.grid; ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(pad.l + cw, y); ctx.stroke();
          ctx.fillStyle = COLORS.tick; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
          ctx.fillText(scaleVal.ticks?.callback ? scaleVal.ticks.callback(t) : String(t), pad.l - 7, y);
        });
        const slot = cw / Math.max(labels.length, 1);
        const groupW = Math.min(slot * 0.72, datasets.length * 64);
        const barW = groupW / Math.max(datasets.length, 1);
        labels.forEach((lbl, i) => {
          const gx = pad.l + i * slot + (slot - groupW) / 2;
          const colHover = hoverHit && hoverHit.kind === 'rect' && hoverHit.index === i;
          ctx.save();
          ctx.translate(pad.l + i * slot + slot / 2, pad.t + ch + 8);
          if (labels.length > 6) { ctx.rotate(-0.42); ctx.textAlign = 'right'; } else ctx.textAlign = 'center';
          ctx.fillStyle = colHover ? '#FFFFFF' : COLORS.tick;
          ctx.textBaseline = 'top'; ctx.font = colHover ? '700 10px Inter, sans-serif' : '500 10px Inter, sans-serif';
          ctx.fillText(truncLabel(lbl, 14), 0, 0);
          ctx.restore();
          datasets.forEach((ds, di) => {
            const val = Number(ds.data[i]);
            if (!Number.isFinite(val)) return;
            const yTop = py(val), bh = Math.max(3, pad.t + ch - yTop);
            const bx = gx + di * barW;
            const bw = Math.max(4, barW - 2);
            const color = Array.isArray(ds.backgroundColor) ? ds.backgroundColor[i] : ds.backgroundColor;
            ctx.fillStyle = color;
            roundBar(bx, yTop, bw, bh, 4);
            if (hoverHit && hoverHit.kind === 'rect' && hoverHit.index === i && hoverHit.datasetIndex === di) {
              ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 1.4; ctx.strokeRect(bx, yTop, bw, bh);
            }
            if (dlFmt && !ds.hideDataLabels) {
              ctx.fillStyle = '#E2E8F0'; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
              ctx.font = '600 10.5px Inter, sans-serif';
              ctx.fillText(dlFmt(val, i), bx + bw / 2, Math.max(pad.t + 10, yTop - 3));
            }
            hits.push({
              kind: 'rect', x: bx, y: yTop - 10, w: Math.max(barW, 12), h: bh + 12, index: i, datasetIndex: di,
              title: String(lbl),
              rows: evalTooltipRows(ds, di, i, lbl, val, color, dlFmt)
            });
          });
        });
      }
    }
    } /* end drawFrame */

    drawFrame(null);
    let lastKey = '';

    function hitTest(mx, my) {
      for (let i = hits.length - 1; i >= 0; i--) {
        const h = hits[i];
        if (h.kind === 'rect') {
          if (mx >= h.x && mx <= h.x + h.w && my >= h.y && my <= h.y + h.h) return h;
        } else if (h.kind === 'circle') {
          if (Math.hypot(mx - h.x, my - h.y) <= h.r) return h;
        } else if (h.kind === 'arc') {
          const dist = Math.hypot(mx - h.cx, my - h.cy);
          if (dist >= h.innerR && dist <= h.outerR) {
            let a = Math.atan2(my - h.cy, mx - h.cx);
            if (a < -Math.PI / 2) a += Math.PI * 2;
            if (a >= h.start && a <= h.end) return h;
          }
        }
      }
      return null;
    }

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const hit = hitTest(e.clientX - rect.left, e.clientY - rect.top);
      const key = hit ? `${hit.kind}:${hit.datasetIndex}:${hit.index}` : '';
      if (key !== lastKey) {
        lastKey = key;
        drawFrame(hit);
      }
      canvas.style.cursor = (hit && typeof options.onClick === 'function') ? 'pointer' : 'default';
      if (hit) showFallbackTooltip(e.clientX, e.clientY, hit.title, hit.rows);
      else hideFallbackTooltip();
    };
    const onLeave = () => {
      if (lastKey !== '') { lastKey = ''; drawFrame(null); }
      hideFallbackTooltip();
      canvas.style.cursor = 'default';
    };
    const onClick = (e) => {
      if (typeof options.onClick !== 'function') return;
      const rect = canvas.getBoundingClientRect();
      const hit = hitTest(e.clientX - rect.left, e.clientY - rect.top);
      if (hit) options.onClick(e, [{ index: hit.index, datasetIndex: hit.datasetIndex }]);
    };

    canvas.addEventListener('mousemove', onMove);
    canvas.addEventListener('mouseleave', onLeave);
    canvas.addEventListener('click', onClick);

    return {
      destroy() {
        canvas.removeEventListener('mousemove', onMove);
        canvas.removeEventListener('mouseleave', onLeave);
        canvas.removeEventListener('click', onClick);
        hideFallbackTooltip();
      }
    };
  }

  function showCanvasMessage(canvasId, message) {
    const canvas = document.getElementById(canvasId);
    if (!canvas || !canvas.parentElement) return;
    canvas.classList.add('hidden');
    let msg = canvas.parentElement.querySelector('.chart-na-message');
    if (!msg) { msg = document.createElement('div'); msg.className = 'chart-na-message'; canvas.parentElement.appendChild(msg); }
    msg.innerHTML = message;
  }

  function restoreCanvas(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas || !canvas.parentElement) return null;
    canvas.classList.remove('hidden');
    const msg = canvas.parentElement.querySelector('.chart-na-message');
    if (msg) msg.remove();
    return canvas;
  }

  function createChart(canvasId, config) {
    if (state.charts[canvasId]) {
      try { state.charts[canvasId].destroy(); } catch (_) { /* ignore */ }
      delete state.charts[canvasId];
    }
    const canvas = restoreCanvas(canvasId);
    if (!canvas) return null;
    if (state.useChartJs) {
      state.charts[canvasId] = new Chart(canvas.getContext('2d'), config);
    } else {
      state.charts[canvasId] = renderBuiltInCanvasChart(canvas, config);
    }
    return state.charts[canvasId];
  }

  function destroyExistingCharts() {
    Object.keys(state.charts).forEach((id) => {
      try { state.charts[id].destroy(); } catch (_) { /* ignore */ }
      delete state.charts[id];
    });
    hideFallbackTooltip();
  }

  function safeRender(canvasId, fn) {
    try { fn(); }
    catch (err) {
      console.error(`Chart render error (${canvasId}):`, err);
      showCanvasMessage(canvasId, '<strong>Chart unavailable</strong><span>Unexpected data format for active filter selection.</span>');
    }
  }

  function setFooter(id, html) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
  }

  function safeHoverCursor(evt, els) {
    if (evt && evt.native && evt.native.target) {
      evt.native.target.style.cursor = els && els.length ? 'pointer' : 'default';
    }
  }

  function buildDensityScatterPoints(records, xCol, yCol, maxRadius = 15, minRadius = 4.5) {
    const buckets = new Map();
    const fieldCol = state.columns.field, idCol = state.columns.studentId;
    records.forEach((row) => {
      const x = toFiniteNumber(row[xCol]);
      const y = toFiniteNumber(row[yCol]);
      if (x === null || y === null) return;
      const key = `${x}|${y}`;
      if (!buckets.has(key)) buckets.set(key, { x, y, count: 0, fields: new Map(), ids: [] });
      const b = buckets.get(key);
      b.count++;
      if (fieldCol && !isMissing(row[fieldCol])) {
        const f = String(row[fieldCol]).trim();
        b.fields.set(f, (b.fields.get(f) || 0) + 1);
      }
      if (idCol && !isMissing(row[idCol]) && b.ids.length < 4) b.ids.push(String(row[idCol]).trim());
    });
    const list = Array.from(buckets.values());
    const maxCount = list.reduce((m, p) => Math.max(m, p.count), 1);
    const totalObs = list.reduce((s, p) => s + p.count, 0);
    list.forEach((p) => {
      const ratio = maxCount > 1 ? Math.sqrt((p.count - 1) / (maxCount - 1)) : 0;
      p.r = minRadius + ratio * (maxRadius - minRadius);
      p.pct = totalObs > 0 ? (p.count / totalObs) * 100 : 0;
      const top = Array.from(p.fields.entries()).sort((a, b) => b[1] - a[1]);
      p.fieldSummary = top.slice(0, 3).map(([f, n]) => `${f} (${n})`).join(', ') + (top.length > 3 ? ` +${top.length - 3} more` : '');
    });
    return { points: list, totalObs };
  }

  function buildDynamicGpaBins(records, gpaCol) {
    const vals = records.map((r) => toFiniteNumber(r[gpaCol])).filter((v) => v !== null);
    if (!vals.length) return [];
    const min = Math.min(...vals), max = Math.max(...vals), span = max - min;
    if (span <= 0) return [{ label: fmtDec(min, 2), lo: min, hi: max + 0.01, rows: records }];
    const n = 4, step = span / n, bins = [];
    for (let i = 0; i < n; i++) {
      const lo = min + i * step;
      const hi = i === n - 1 ? max + 0.0001 : min + (i + 1) * step;
      bins.push({ label: i === n - 1 ? `${fmtDec(lo, 2)}–${fmtDec(max, 2)}` : `${fmtDec(lo, 2)}–${fmtDec(hi - 0.01, 2)}`, lo, hi, rows: [] });
    }
    records.forEach((row) => {
      const v = toFiniteNumber(row[gpaCol]);
      if (v === null) return;
      for (const b of bins) { if (v >= b.lo && v < b.hi) { b.rows.push(row); break; } }
    });
    return bins;
  }

  /* ==========================================================================
     8. RENDER CHARTS FOR ACTIVE PERSPECTIVE
     ========================================================================== */
  function renderCharts() {
    destroyExistingCharts();
    const filtered = state.filteredData;
    const slicerOnly = applySlicersOnly(state.rawData);
    if (state.activePerspective === 'academic') renderAcademicCharts(filtered, slicerOnly);
    else if (state.activePerspective === 'skills') renderSkillsCharts(filtered, slicerOnly);
    else renderCareerCharts(filtered, slicerOnly);
  }

  /* ---------- PERSPECTIVE 1: ACADEMIC PERFORMANCE ---------- */
  function renderAcademicCharts(filtered, slicerOnly) {
    const c = state.columns;
    const fieldPeers = state.crossFilter.dimension === 'field' ? slicerOnly : filtered;
    const activeField = state.crossFilter.dimension === 'field' ? state.crossFilter.value : null;

    /* Chart 1: High School GPA vs University GPA */
    safeRender('chart-acad-hs-uni', () => {
      if (!c.hsGpa || !c.uniGpa) { showCanvasMessage('chart-acad-hs-uni', '<strong>N/A</strong><span>GPA fields missing.</span>'); return; }
      const { points, totalObs } = buildDensityScatterPoints(filtered, c.hsGpa, c.uniGpa, 15, 5);
      if (!points.length) { showCanvasMessage('chart-acad-hs-uni', '<strong>N/A</strong><span>No paired GPA records.</span>'); return; }
      const allV = points.flatMap((p) => [p.x, p.y]);
      const axisMin = Math.floor((Math.min(...allV) - 0.1) * 10) / 10;
      const axisMax = Math.ceil((Math.max(...allV) + 0.1) * 10) / 10;
      let imp = 0, same = 0, low = 0;
      filtered.forEach((r) => {
        const h = toFiniteNumber(r[c.hsGpa]), u = toFiniteNumber(r[c.uniGpa]);
        if (h === null || u === null) return;
        if (u > h + 1e-6) imp++; else if (u < h - 1e-6) low++; else same++;
      });

      createChart('chart-acad-hs-uni', {
        type: 'scatter',
        data: {
          datasets: [{
            label: 'Students',
            data: points,
            backgroundColor: points.map((p) => p.y >= p.x ? 'rgba(53,201,138,0.72)' : 'rgba(77,150,255,0.68)'),
            borderColor: points.map((p) => p.y >= p.x ? COLORS.emerald : COLORS.blue),
            borderWidth: 1.5,
            pointRadius: points.map((p) => p.r),
            pointHitRadius: 10,
            pointHoverRadius: points.map((p) => p.r + 3)
          }]
        },
        options: baseChartOptions({
          scales: {
            x: { min: axisMin, max: axisMax, title: { display: true, text: 'High School GPA', color: COLORS.tick, font: { size: 11, weight: '600' } }, grid: { color: COLORS.grid }, ticks: { color: COLORS.tick, callback: (v) => Number(v).toFixed(1) } },
            y: { min: axisMin, max: axisMax, title: { display: true, text: 'University GPA', color: COLORS.tick, font: { size: 11, weight: '600' } }, grid: { color: COLORS.grid }, ticks: { color: COLORS.tick, callback: (v) => Number(v).toFixed(1) } }
          },
          plugins: {
            diagonalRefLine: { enabled: true },
            tooltip: {
              callbacks: {
                title: (items) => {
                  const p = items[0].raw;
                  const diff = p.y - p.x;
                  return `${p.count} student${p.count > 1 ? 's' : ''} (${p.pct.toFixed(1)}%) · Δ ${diff >= 0 ? '+' : ''}${diff.toFixed(2)}`;
                },
                label: (item) => {
                  const p = item.raw;
                  const lines = [`High School GPA: ${p.x.toFixed(2)}`, `University GPA: ${p.y.toFixed(2)}`];
                  if (p.fieldSummary) lines.push(`Fields: ${p.fieldSummary}`);
                  if (p.ids.length) lines.push(`IDs: ${p.ids.join(', ')}${p.count > p.ids.length ? '…' : ''}`);
                  return lines;
                }
              }
            }
          }
        })
      });
      setFooter('footer-acad-hs-uni', `<span>Up: <strong>${imp}</strong> · Same: <strong>${same}</strong> · Down: <strong>${low}</strong></span><span>${totalObs} students · ${points.length} pairs</span>`);
    });

    /* Chart 2: Average University GPA by Field */
    safeRender('chart-acad-gpa-field', () => {
      if (!c.field || !c.uniGpa) { showCanvasMessage('chart-acad-gpa-field', '<strong>N/A</strong><span>Required fields missing.</span>'); return; }
      const grouped = Array.from(groupByField(fieldPeers, c.field).entries())
        .map(([field, rows]) => ({ field, avg: calculateAverage(rows, c.uniGpa), count: rows.length }))
        .filter((d) => d.avg !== null).sort((a, b) => b.avg - a.avg);
      if (!grouped.length) { showCanvasMessage('chart-acad-gpa-field', '<strong>N/A</strong><span>No data.</span>'); return; }
      const minG = Math.min(...grouped.map((d) => d.avg)), maxG = Math.max(...grouped.map((d) => d.avg));

      createChart('chart-acad-gpa-field', {
        type: 'bar',
        data: {
          labels: grouped.map((d) => d.field),
          datasets: [{
            label: 'Avg University GPA',
            data: grouped.map((d) => Number(d.avg.toFixed(3))),
            backgroundColor: grouped.map((d) => activeField && d.field !== activeField ? hexWithAlpha(COLORS.blue, COLORS.dimAlpha) : (d.field === activeField ? COLORS.orange : COLORS.blue)),
            borderRadius: 4, barPercentage: 0.72
          }]
        },
        options: baseChartOptions({
          indexAxis: 'y',
          layout: { padding: { right: 38 } },
          onClick: (_, els) => { if (els.length) toggleCrossFilter('field', grouped[els[0].index].field); },
          onHover: safeHoverCursor,
          scales: {
            x: { min: Math.max(0, Math.floor((minG - 0.3) * 10) / 10), max: Math.min(4.1, Math.ceil((maxG + 0.15) * 10) / 10), grid: { color: COLORS.grid }, ticks: { color: COLORS.tick, callback: (v) => Number(v).toFixed(1) } },
            y: { grid: { display: false }, ticks: { color: COLORS.text, font: { size: 11, weight: '500' } } }
          },
          plugins: {
            enterpriseDataLabels: { enabled: true, formatter: (v) => v.toFixed(2) },
            tooltip: { callbacks: { label: (it) => [`Avg University GPA: ${grouped[it.dataIndex].avg.toFixed(2)}`, `Students: ${grouped[it.dataIndex].count}`, 'Click bar to cross-filter'] } }
          }
        })
      });
      setFooter('footer-acad-gpa-field', `<span>Highest: <strong>${escapeHtml(grouped[0].field)}</strong> (${grouped[0].avg.toFixed(2)})</span><span>Lowest: <strong>${escapeHtml(grouped[grouped.length - 1].field)}</strong> (${grouped[grouped.length - 1].avg.toFixed(2)})</span>`);
    });

    /* Chart 3: SAT Score vs University GPA (+ OLS trendline) */
    safeRender('chart-acad-sat-gpa', () => {
      if (!c.satScore || !c.uniGpa) { showCanvasMessage('chart-acad-sat-gpa', '<strong>N/A</strong><span>SAT or GPA missing.</span>'); return; }
      const { points, totalObs } = buildDensityScatterPoints(filtered, c.satScore, c.uniGpa, 13, 4.5);
      if (!points.length) { showCanvasMessage('chart-acad-sat-gpa', '<strong>N/A</strong><span>No paired SAT/GPA records.</span>'); return; }
      const reg = computeLinearRegression(points);
      const corr = computePearson(filtered, c.satScore, c.uniGpa);

      createChart('chart-acad-sat-gpa', {
        type: 'scatter',
        data: {
          datasets: [{
            label: 'SAT vs Uni GPA',
            data: points,
            backgroundColor: 'rgba(155,123,255,0.68)', borderColor: COLORS.purple, borderWidth: 1.4,
            pointRadius: points.map((p) => p.r), pointHitRadius: 10, pointHoverRadius: points.map((p) => p.r + 3)
          }]
        },
        options: baseChartOptions({
          scales: {
            x: { title: { display: true, text: 'SAT Score', color: COLORS.tick, font: { size: 11, weight: '600' } }, grid: { color: COLORS.grid }, ticks: { color: COLORS.tick } },
            y: { title: { display: true, text: 'University GPA', color: COLORS.tick, font: { size: 11, weight: '600' } }, grid: { color: COLORS.grid }, ticks: { color: COLORS.tick, callback: (v) => Number(v).toFixed(1) } }
          },
          plugins: {
            olsTrendLine: { enabled: Boolean(reg), reg, color: 'rgba(199,181,255,0.6)' },
            tooltip: {
              callbacks: {
                title: (items) => { const p = items[0].raw; return `${p.count} student${p.count > 1 ? 's' : ''} (${p.pct.toFixed(1)}%)`; },
                label: (item) => {
                  const p = item.raw;
                  return [`SAT Score: ${p.x.toLocaleString('en-US')}`, `University GPA: ${p.y.toFixed(2)}`, ...(p.fieldSummary ? [`Fields: ${p.fieldSummary}`] : [])];
                }
              }
            }
          }
        })
      });
      setFooter('footer-acad-sat-gpa', `<span>Correlation (r): <strong>${corr !== null ? corr.toFixed(2) : 'N/A'}</strong></span><span>${totalObs} students · trendline shown</span>`);
    });

    /* Chart 4: HS GPA vs Uni GPA by Field (Clustered Column) */
    safeRender('chart-acad-cluster-field', () => {
      if (!c.field || !c.hsGpa || !c.uniGpa) { showCanvasMessage('chart-acad-cluster-field', '<strong>N/A</strong><span>Required fields missing.</span>'); return; }
      const grouped = Array.from(groupByField(fieldPeers, c.field).entries())
        .map(([field, rows]) => ({ field, hs: calculateAverage(rows, c.hsGpa), uni: calculateAverage(rows, c.uniGpa), count: rows.length }))
        .sort((a, b) => (b.uni || 0) - (a.uni || 0));
      const allG = grouped.flatMap((d) => [d.hs, d.uni]).filter((v) => v !== null);
      const yMin = allG.length ? Math.max(0, Math.floor((Math.min(...allG) - 0.3) * 10) / 10) : 0;
      const yMax = allG.length ? Math.max(yMin + 0.5, Math.min(4.1, Math.ceil((Math.max(...allG) + 0.2) * 10) / 10)) : 4.1;

      createChart('chart-acad-cluster-field', {
        type: 'bar',
        data: {
          labels: grouped.map((d) => d.field),
          datasets: [
            { label: 'High School GPA', data: grouped.map((d) => d.hs !== null ? Number(d.hs.toFixed(2)) : null), backgroundColor: grouped.map((d) => activeField && d.field !== activeField ? hexWithAlpha(COLORS.cyan, COLORS.dimAlpha) : COLORS.cyan), borderRadius: 4 },
            { label: 'University GPA', data: grouped.map((d) => d.uni !== null ? Number(d.uni.toFixed(2)) : null), backgroundColor: grouped.map((d) => activeField && d.field !== activeField ? hexWithAlpha(COLORS.emerald, COLORS.dimAlpha) : COLORS.emerald), borderRadius: 4 }
          ]
        },
        options: baseChartOptions({
          onClick: (_, els) => { if (els.length) toggleCrossFilter('field', grouped[els[0].index].field); },
          onHover: safeHoverCursor,
          scales: {
            x: { grid: { display: false }, ticks: { color: COLORS.tick, font: { size: 10.5 }, maxRotation: 30 } },
            y: { min: yMin, max: yMax, grid: { color: COLORS.grid }, ticks: { color: COLORS.tick, callback: (v) => Number(v).toFixed(1) } }
          },
          plugins: {
            legend: { display: true, position: 'top', align: 'end' },
            tooltip: {
              mode: 'index', intersect: false,
              callbacks: { afterBody: (items) => { const r = grouped[items[0].dataIndex]; return [`Δ (Uni − HS): ${fmtSignedDec(r.uni - r.hs)}`, `Students: ${r.count}`]; } }
            }
          }
        })
      });
      const best = [...grouped].sort((a, b) => (b.uni - b.hs) - (a.uni - a.hs))[0];
      setFooter('footer-acad-cluster-field', best ? `<span>Smallest GPA gap: <strong>${escapeHtml(best.field)}</strong> (${fmtSignedDec(best.uni - best.hs)})</span><span>Sorted by University GPA</span>` : '—');
    });

    /* Chart 5: University GPA Category (Toggle: Offers | Salary | By Gender) */
    safeRender('chart-acad-offers-gpabin', () => {
      const mode = state.chartModes.acadBin;
      const titleEl = document.getElementById('title-acad-offers-gpabin');
      const subEl = document.getElementById('sub-acad-offers-gpabin');
      if (!c.uniGpa) { showCanvasMessage('chart-acad-offers-gpabin', '<strong>N/A</strong><span>University GPA missing.</span>'); return; }
      const bins = buildDynamicGpaBins(filtered, c.uniGpa);

      if (mode === 'salary' && c.salary) {
        if (titleEl) titleEl.textContent = 'Average Starting Salary by University GPA Category';
        if (subEl) subEl.textContent = 'Annualized units (currency unspecified) across GPA tiers';
        const dataVals = bins.map((b) => calculateAverage(b.rows, c.salary) || 0);
        createChart('chart-acad-offers-gpabin', {
          type: 'bar',
          data: { labels: bins.map((b) => b.label), datasets: [{ label: 'Avg Salary', data: dataVals.map((v) => Math.round(v)), backgroundColor: [COLORS.coral, COLORS.orange, COLORS.blue, COLORS.emerald], borderRadius: 6, maxBarThickness: 78 }] },
          options: baseChartOptions({
            layout: { padding: { top: 20 } },
            scales: {
              x: { title: { display: true, text: 'University GPA Category', color: COLORS.tick, font: { size: 11, weight: '600' } }, grid: { display: false }, ticks: { color: COLORS.text, font: { size: 11, weight: '600' } } },
              y: { beginAtZero: true, suggestedMax: Math.max(...dataVals, 1000) * 1.18, grid: { color: COLORS.grid }, ticks: { color: COLORS.tick, callback: (v) => fmtSalaryCompact(v) } }
            },
            plugins: {
              enterpriseDataLabels: { enabled: true, formatter: (v) => fmtSalaryCompact(v) },
              tooltip: { callbacks: { label: (it) => [`Avg Salary: ${Math.round(dataVals[it.dataIndex]).toLocaleString('en-US')}`, `Students: ${bins[it.dataIndex].rows.length}`] } }
            }
          })
        });
        setFooter('footer-acad-offers-gpabin', `<span>Top tier: <strong>${fmtSalaryCompact(dataVals[dataVals.length - 1])}</strong></span><span>Base tier: <strong>${fmtSalaryCompact(dataVals[0])}</strong></span>`);
        return;
      }

      if (mode === 'gender' && c.gender && c.jobOffers) {
        if (titleEl) titleEl.textContent = 'Average Job Offers by GPA Category & Gender';
        if (subEl) subEl.textContent = 'Comparing employment offers across GPA tiers by gender';
        const genders = getUniqueValues(filtered, c.gender).map((g) => g.value);
        const palette = [COLORS.cyan, COLORS.purple, COLORS.emerald, COLORS.orange];
        const datasets = genders.map((g, gi) => ({
          label: g,
          data: bins.map((b) => {
            const sub = b.rows.filter((r) => String(r[c.gender]).trim() === g);
            const avg = calculateAverage(sub, c.jobOffers);
            return avg !== null ? Number(avg.toFixed(2)) : 0;
          }),
          backgroundColor: palette[gi % palette.length], borderRadius: 5
        }));
        createChart('chart-acad-offers-gpabin', {
          type: 'bar',
          data: { labels: bins.map((b) => b.label), datasets },
          options: baseChartOptions({
            scales: {
              x: { title: { display: true, text: 'University GPA Category', color: COLORS.tick, font: { size: 11, weight: '600' } }, grid: { display: false }, ticks: { color: COLORS.text, font: { size: 11, weight: '600' } } },
              y: { beginAtZero: true, grid: { color: COLORS.grid }, ticks: { color: COLORS.tick } }
            },
            plugins: { legend: { display: true, position: 'top', align: 'end' }, tooltip: { mode: 'index', intersect: false } }
          })
        });
        setFooter('footer-acad-offers-gpabin', `<span>Showing ${genders.length} gender group${genders.length !== 1 ? 's' : ''}</span><span>Dynamic GPA bins</span>`);
        return;
      }

      /* Default: Offers */
      if (titleEl) titleEl.textContent = 'Average Job Offers by University GPA Category';
      if (subEl) subEl.textContent = 'How academic tier aligns with employment offers received';
      if (!c.jobOffers) { showCanvasMessage('chart-acad-offers-gpabin', '<strong>N/A</strong><span>Job Offers missing.</span>'); return; }
      const enriched = bins.map((b) => ({ ...b, avgOffers: calculateAverage(b.rows, c.jobOffers), count: b.rows.length }));
      const maxO = Math.max(...enriched.map((b) => b.avgOffers || 0), 1);

      createChart('chart-acad-offers-gpabin', {
        type: 'bar',
        data: { labels: enriched.map((b) => b.label), datasets: [{ label: 'Avg Job Offers', data: enriched.map((b) => b.avgOffers !== null ? Number(b.avgOffers.toFixed(2)) : 0), backgroundColor: [COLORS.coral, COLORS.orange, COLORS.blue, COLORS.emerald], borderRadius: 6, maxBarThickness: 78 }] },
        options: baseChartOptions({
          layout: { padding: { top: 20 } },
          scales: {
            x: { title: { display: true, text: 'University GPA Category (Dataset Range)', color: COLORS.tick, font: { size: 11, weight: '600' } }, grid: { display: false }, ticks: { color: COLORS.text, font: { size: 11, weight: '600' } } },
            y: { beginAtZero: true, suggestedMax: maxO * 1.2, title: { display: true, text: 'Average Job Offers', color: COLORS.tick, font: { size: 11, weight: '600' } }, grid: { color: COLORS.grid }, ticks: { color: COLORS.tick } }
          },
          plugins: {
            enterpriseDataLabels: { enabled: true, formatter: (v) => v.toFixed(2) },
            tooltip: { callbacks: { label: (it) => { const b = enriched[it.dataIndex]; return [`Avg Job Offers: ${b.avgOffers !== null ? b.avgOffers.toFixed(2) : 'N/A'}`, `Students: ${b.count}`]; } } }
          }
        })
      });
      const valid = enriched.filter((b) => b.avgOffers !== null && b.count > 0);
      setFooter('footer-acad-offers-gpabin', valid.length >= 2 ? `<span>Top tier (${escapeHtml(valid[valid.length - 1].label)}): <strong>${valid[valid.length - 1].avgOffers.toFixed(2)}</strong> offers</span><span>Base tier: <strong>${valid[0].avgOffers.toFixed(2)}</strong> offers</span>` : 'Dynamic equal-width GPA tiers.');
    });
  }

  /* ---------- PERSPECTIVE 2: SKILLS & EMPLOYABILITY ---------- */
  function renderSkillsCharts(filtered, slicerOnly) {
    const c = state.columns;
    const fieldPeers = state.crossFilter.dimension === 'field' ? slicerOnly : filtered;
    const activeField = state.crossFilter.dimension === 'field' ? state.crossFilter.value : null;

    /* Chart 1: Internships Completed vs Job Offers (+ trendline) */
    safeRender('chart-skills-intern-offers', () => {
      if (!c.internships || !c.jobOffers) { showCanvasMessage('chart-skills-intern-offers', '<strong>N/A</strong><span>Required fields missing.</span>'); return; }
      const { points, totalObs } = buildDensityScatterPoints(filtered, c.internships, c.jobOffers, 20, 6);
      const reg = computeLinearRegression(points);
      const corr = computePearson(filtered, c.internships, c.jobOffers);

      createChart('chart-skills-intern-offers', {
        type: 'scatter',
        data: { datasets: [{ label: 'Internships vs Offers', data: points, backgroundColor: 'rgba(54,197,240,0.66)', borderColor: COLORS.cyan, borderWidth: 1.6, pointRadius: points.map((p) => p.r), pointHitRadius: 10, pointHoverRadius: points.map((p) => p.r + 3) }] },
        options: baseChartOptions({
          scales: {
            x: { title: { display: true, text: 'Internships Completed', color: COLORS.tick, font: { size: 11, weight: '600' } }, grid: { color: COLORS.grid }, ticks: { color: COLORS.tick, stepSize: 1 } },
            y: { title: { display: true, text: 'Job Offers Received', color: COLORS.tick, font: { size: 11, weight: '600' } }, grid: { color: COLORS.grid }, ticks: { color: COLORS.tick, stepSize: 1 } }
          },
          plugins: {
            olsTrendLine: { enabled: Boolean(reg), reg, color: 'rgba(54,197,240,0.55)' },
            tooltip: {
              callbacks: {
                title: (items) => { const p = items[0].raw; return `${p.count} student${p.count > 1 ? 's' : ''} (${p.pct.toFixed(1)}%)`; },
                label: (item) => { const p = item.raw; return [`Internships: ${p.x}`, `Job Offers: ${p.y}`, ...(p.fieldSummary ? [`Fields: ${p.fieldSummary}`] : [])]; }
              }
            }
          }
        })
      });
      setFooter('footer-skills-intern-offers', `<span>Correlation (r): <strong>${corr !== null ? corr.toFixed(2) : 'N/A'}</strong></span><span>${totalObs} students · ${points.length} pairs</span>`);
    });

    /* Chart 2: Projects Completed vs Job Offers (Toggle: Projects | Certs vs Salary) */
    safeRender('chart-skills-proj-offers', () => {
      const mode = state.chartModes.skillsProj;
      const titleEl = document.getElementById('title-skills-proj-offers');
      const subEl = document.getElementById('sub-skills-proj-offers');

      if (mode === 'certs' && c.certifications && c.salary) {
        if (titleEl) titleEl.textContent = 'Certifications vs Average Starting Salary';
        if (subEl) subEl.textContent = 'Financial return associated with credentials earned';
        const grouped = Array.from(groupByField(filtered, c.certifications).entries())
          .map(([cert, rows]) => ({ cert: Number(cert), sal: calculateAverage(rows, c.salary) || 0, count: rows.length }))
          .sort((a, b) => a.cert - b.cert);
        createChart('chart-skills-proj-offers', {
          type: 'bar',
          data: { labels: grouped.map((d) => `${d.cert} cert${d.cert === 1 ? '' : 's'}`), datasets: [{ label: 'Avg Salary', data: grouped.map((d) => Math.round(d.sal)), backgroundColor: COLORS.purple, borderRadius: 5, maxBarThickness: 56 }] },
          options: baseChartOptions({
            layout: { padding: { top: 18 } },
            scales: {
              x: { grid: { display: false }, ticks: { color: COLORS.text } },
              y: { beginAtZero: true, suggestedMax: Math.max(...grouped.map((d) => d.sal), 1000) * 1.18, grid: { color: COLORS.grid }, ticks: { color: COLORS.tick, callback: (v) => fmtSalaryCompact(v) } }
            },
            plugins: {
              enterpriseDataLabels: { enabled: true, formatter: (v) => fmtSalaryCompact(v) },
              tooltip: { callbacks: { label: (it) => [`Avg Salary: ${Math.round(grouped[it.dataIndex].sal).toLocaleString('en-US')}`, `Students: ${grouped[it.dataIndex].count}`] } }
            }
          })
        });
        const corr = computePearson(filtered, c.certifications, c.salary);
        setFooter('footer-skills-proj-offers', `<span>Correlation (r): <strong>${corr !== null ? corr.toFixed(2) : 'N/A'}</strong></span><span>Currency unspecified</span>`);
        return;
      }

      if (titleEl) titleEl.textContent = 'Projects Completed vs Job Offers';
      if (subEl) subEl.textContent = 'Average offers alongside internships completed per project tier';
      if (!c.projects || !c.jobOffers) { showCanvasMessage('chart-skills-proj-offers', '<strong>N/A</strong><span>Required fields missing.</span>'); return; }
      const grouped = Array.from(groupByField(filtered, c.projects).entries())
        .map(([proj, rows]) => ({ proj: Number(proj), offers: calculateAverage(rows, c.jobOffers) || 0, interns: c.internships ? (calculateAverage(rows, c.internships) || 0) : null, count: rows.length }))
        .sort((a, b) => a.proj - b.proj);
      const datasets = [{ label: 'Avg Job Offers', data: grouped.map((d) => Number(d.offers.toFixed(2))), backgroundColor: COLORS.emerald, borderRadius: 4 }];
      if (c.internships) datasets.push({ label: 'Avg Internships', data: grouped.map((d) => Number(d.interns.toFixed(2))), backgroundColor: COLORS.blue, borderRadius: 4 });

      createChart('chart-skills-proj-offers', {
        type: 'bar',
        data: { labels: grouped.map((d) => String(d.proj)), datasets },
        options: baseChartOptions({
          scales: {
            x: { title: { display: true, text: 'Projects Completed', color: COLORS.tick, font: { size: 11, weight: '600' } }, grid: { display: false }, ticks: { color: COLORS.text } },
            y: { beginAtZero: true, title: { display: true, text: 'Average Count', color: COLORS.tick, font: { size: 11, weight: '600' } }, grid: { color: COLORS.grid }, ticks: { color: COLORS.tick } }
          },
          plugins: {
            legend: { display: true, position: 'top', align: 'end' },
            tooltip: { mode: 'index', intersect: false, callbacks: { title: (items) => `${items[0].label} Projects Completed`, afterBody: (items) => [`Students: ${grouped[items[0].dataIndex].count}`] } }
          }
        })
      });
      const best = [...grouped].sort((a, b) => b.offers - a.offers)[0];
      setFooter('footer-skills-proj-offers', best ? `<span>Peak at <strong>${best.proj} projects</strong> (${best.offers.toFixed(2)} avg offers)</span><span>${grouped.length} tiers</span>` : '—');
    });

    /* Chart 3: Soft Skills vs Networking Score by Field */
    safeRender('chart-skills-soft-net', () => {
      if (!c.field || (!c.softSkills && !c.networking)) { showCanvasMessage('chart-skills-soft-net', '<strong>N/A</strong><span>Required fields missing.</span>'); return; }
      const grouped = Array.from(groupByField(fieldPeers, c.field).entries())
        .map(([field, rows]) => ({ field, soft: c.softSkills ? calculateAverage(rows, c.softSkills) : null, net: c.networking ? calculateAverage(rows, c.networking) : null, count: rows.length }))
        .sort((a, b) => ((b.soft || 0) + (b.net || 0)) - ((a.soft || 0) + (a.net || 0)));
      const datasets = [];
      if (c.softSkills) datasets.push({ label: 'Soft Skills Score', data: grouped.map((d) => d.soft !== null ? Number(d.soft.toFixed(2)) : null), backgroundColor: grouped.map((d) => activeField && d.field !== activeField ? hexWithAlpha(COLORS.purple, COLORS.dimAlpha) : COLORS.purple), borderRadius: 3 });
      if (c.networking) datasets.push({ label: 'Networking Score', data: grouped.map((d) => d.net !== null ? Number(d.net.toFixed(2)) : null), backgroundColor: grouped.map((d) => activeField && d.field !== activeField ? hexWithAlpha(COLORS.cyan, COLORS.dimAlpha) : COLORS.cyan), borderRadius: 3 });

      createChart('chart-skills-soft-net', {
        type: 'bar',
        data: { labels: grouped.map((d) => d.field), datasets },
        options: baseChartOptions({
          indexAxis: 'y',
          onClick: (_, els) => { if (els.length) toggleCrossFilter('field', grouped[els[0].index].field); },
          onHover: safeHoverCursor,
          scales: { x: { beginAtZero: true, suggestedMax: 10, grid: { color: COLORS.grid }, ticks: { color: COLORS.tick } }, y: { grid: { display: false }, ticks: { color: COLORS.text, font: { size: 10.5 } } } },
          plugins: {
            legend: { display: true, position: 'top', align: 'end' },
            tooltip: { mode: 'index', intersect: false, callbacks: { afterBody: (items) => [`Students: ${grouped[items[0].dataIndex].count}`] } }
          }
        })
      });
      setFooter('footer-skills-soft-net', grouped.length ? `<span>Top combined: <strong>${escapeHtml(grouped[0].field)}</strong></span><span>Click bar to cross-filter</span>` : '—');
    });

    /* Chart 4: Average Certifications by Field */
    safeRender('chart-skills-certs-field', () => {
      if (!c.field || !c.certifications) { showCanvasMessage('chart-skills-certs-field', '<strong>N/A</strong><span>Required fields missing.</span>'); return; }
      const grouped = Array.from(groupByField(fieldPeers, c.field).entries())
        .map(([field, rows]) => ({ field, avg: calculateAverage(rows, c.certifications), count: rows.length }))
        .filter((d) => d.avg !== null).sort((a, b) => b.avg - a.avg);
      if (!grouped.length) { showCanvasMessage('chart-skills-certs-field', '<strong>N/A</strong><span>No data.</span>'); return; }

      createChart('chart-skills-certs-field', {
        type: 'bar',
        data: {
          labels: grouped.map((d) => d.field),
          datasets: [{
            label: 'Avg Certifications',
            data: grouped.map((d) => Number(d.avg.toFixed(2))),
            backgroundColor: grouped.map((d) => activeField && d.field !== activeField ? hexWithAlpha(COLORS.emerald, COLORS.dimAlpha) : (d.field === activeField ? COLORS.orange : COLORS.emerald)),
            borderRadius: 4, barPercentage: 0.72
          }]
        },
        options: baseChartOptions({
          indexAxis: 'y', layout: { padding: { right: 38 } },
          onClick: (_, els) => { if (els.length) toggleCrossFilter('field', grouped[els[0].index].field); },
          onHover: safeHoverCursor,
          scales: { x: { beginAtZero: true, suggestedMax: Math.max(...grouped.map((d) => d.avg), 1) * 1.15, grid: { color: COLORS.grid }, ticks: { color: COLORS.tick } }, y: { grid: { display: false }, ticks: { color: COLORS.text, font: { size: 11, weight: '500' } } } },
          plugins: {
            enterpriseDataLabels: { enabled: true, formatter: (v) => v.toFixed(2) },
            tooltip: { callbacks: { label: (it) => [`Avg Certifications: ${grouped[it.dataIndex].avg.toFixed(2)}`, `Students: ${grouped[it.dataIndex].count}`, 'Click bar to cross-filter'] } }
          }
        })
      });
      setFooter('footer-skills-certs-field', `<span>Leader: <strong>${escapeHtml(grouped[0].field)}</strong> (${grouped[0].avg.toFixed(2)} avg)</span><span>${grouped.length} fields</span>`);
    });

    /* Chart 5: Sortable Employability Skills Matrix Heatmap */
    renderSkillsMatrix(fieldPeers, activeField);
  }

  function heatColor(norm) {
    const t = Math.max(0, Math.min(1, norm));
    let r, g, b, a;
    if (t < 0.35) { const u = t / 0.35; r = 255; g = Math.round(107 + 63 * u); b = Math.round(107 - 31 * u); a = 0.38; }
    else if (t < 0.68) { const u = (t - 0.35) / 0.33; r = Math.round(255 - 201 * u); g = Math.round(170 + 27 * u); b = Math.round(76 + 164 * u); a = 0.44; }
    else { const u = (t - 0.68) / 0.32; r = Math.round(54 - u); g = Math.round(197 + 4 * u); b = Math.round(240 - 102 * u); a = 0.52 + u * 0.2; }
    return `rgba(${r},${g},${b},${a.toFixed(2)})`;
  }

  function renderSkillsMatrix(records, activeField) {
    const c = state.columns;
    const metrics = [
      { id: 'soft', key: c.softSkills, label: 'Soft Skills' },
      { id: 'net', key: c.networking, label: 'Networking' },
      { id: 'proj', key: c.projects, label: 'Projects' },
      { id: 'intern', key: c.internships, label: 'Internships' },
      { id: 'cert', key: c.certifications, label: 'Certifications' }
    ].filter((m) => Boolean(m.key));

    if (!c.field || !metrics.length) {
      dom.skillsMatrixContainer.innerHTML = '<div class="chart-na-message" style="position:static;min-height:260px;"><strong>N/A</strong><span>Required skill columns missing.</span></div>';
      setFooter('footer-skills-matrix', 'Matrix unavailable.');
      return;
    }

    const rows = Array.from(groupByField(records, c.field).entries()).map(([field, list]) => ({
      field, count: list.length, vals: metrics.map((m) => calculateAverage(list, m.key))
    }));
    const bounds = metrics.map((m, i) => {
      const vs = rows.map((r) => r.vals[i]).filter((v) => v !== null);
      return { min: vs.length ? Math.min(...vs) : 0, max: vs.length ? Math.max(...vs) : 1, cohortAvg: calculateAverage(records, m.key) };
    });
    rows.forEach((r) => {
      const norms = r.vals.map((v, i) => v === null ? 0 : (bounds[i].max > bounds[i].min ? (v - bounds[i].min) / (bounds[i].max - bounds[i].min) : 0.5));
      r.composite = norms.reduce((s, x) => s + x, 0) / norms.length;
    });

    const { col: sCol, dir: sDir } = state.matrixSort;
    const mult = sDir === 'asc' ? 1 : -1;
    rows.sort((a, b) => {
      if (sCol === 'field') return a.field.localeCompare(b.field) * mult;
      if (sCol === 'composite') return (a.composite - b.composite) * mult;
      const idx = metrics.findIndex((m) => m.id === sCol);
      return idx >= 0 ? ((a.vals[idx] ?? -Infinity) - (b.vals[idx] ?? -Infinity)) * mult : 0;
    });

    const arrow = (id) => sCol === id ? `<span class="sort-indicator">${sDir === 'asc' ? '▲' : '▼'}</span>` : '';
    const thead = `<thead><tr>
      <th class="sortable ${sCol === 'field' ? 'sorted-col' : ''}" data-sort-col="field">Field of Study${arrow('field')}</th>
      ${metrics.map((m) => `<th class="sortable ${sCol === m.id ? 'sorted-col' : ''}" data-sort-col="${m.id}">${escapeHtml(m.label)}${arrow(m.id)}</th>`).join('')}
    </tr></thead>`;
    const tbody = rows.map((r) => {
      const cls = activeField ? (r.field === activeField ? 'matrix-row-active' : 'matrix-row-dim') : '';
      const cells = r.vals.map((v, i) => {
        if (v === null) return '<td class="matrix-val-cell" style="background:rgba(255,255,255,0.04);">N/A</td>';
        const { min, max, cohortAvg } = bounds[i];
        const norm = max > min ? (v - min) / (max - min) : 0.5;
        const delta = cohortAvg !== null ? v - cohortAvg : null;
        const tip = `${r.field} · ${metrics[i].label}: ${v.toFixed(2)}` + (delta !== null ? ` (${fmtSignedDec(delta)} vs avg ${cohortAvg.toFixed(2)})` : '') + ` · n=${r.count}`;
        return `<td class="matrix-val-cell" style="background:${heatColor(norm)};" title="${escapeHtml(tip)}">${v.toFixed(2)}</td>`;
      }).join('');
      return `<tr class="${cls}" data-matrix-field="${escapeHtml(r.field)}"><td><div class="matrix-field-cell"><span>${escapeHtml(r.field)}</span><span class="matrix-field-count">n=${r.count}</span></div></td>${cells}</tr>`;
    }).join('');

    dom.skillsMatrixContainer.innerHTML = `<table class="matrix-table" aria-label="Employability Skills Matrix">${thead}<tbody>${tbody}</tbody></table>`;
    dom.skillsMatrixContainer.querySelectorAll('th.sortable').forEach((th) => {
      th.addEventListener('click', () => {
        const col = th.dataset.sortCol;
        if (state.matrixSort.col === col) state.matrixSort.dir = state.matrixSort.dir === 'desc' ? 'asc' : 'desc';
        else state.matrixSort = { col, dir: col === 'field' ? 'asc' : 'desc' };
        renderSkillsMatrix(records, activeField);
      });
    });
    dom.skillsMatrixContainer.querySelectorAll('tbody tr').forEach((tr) => {
      tr.addEventListener('click', () => toggleCrossFilter('field', tr.dataset.matrixField));
    });
    const leader = [...rows].sort((a, b) => b.composite - a.composite)[0];
    setFooter('footer-skills-matrix', leader ? `<span>Highest overall: <strong>${escapeHtml(leader.field)}</strong></span><span>Click column headers to sort · click row to filter</span>` : '—');
  }

  /* ---------- PERSPECTIVE 3: CAREER OUTCOMES ---------- */
  function renderCareerCharts(filtered, slicerOnly) {
    const c = state.columns;
    const fieldPeers = state.crossFilter.dimension === 'field' ? slicerOnly : filtered;
    const levelPeers = state.crossFilter.dimension === 'level' ? slicerOnly : filtered;
    const activeField = state.crossFilter.dimension === 'field' ? state.crossFilter.value : null;
    const activeLevel = state.crossFilter.dimension === 'level' ? state.crossFilter.value : null;

    /* Chart 1: Average Starting Salary by Field */
    safeRender('chart-career-salary-field', () => {
      if (!c.field || !c.salary) { showCanvasMessage('chart-career-salary-field', '<strong>N/A</strong><span>Required fields missing.</span>'); return; }
      const grouped = Array.from(groupByField(fieldPeers, c.field).entries())
        .map(([field, rows]) => ({ field, avg: calculateAverage(rows, c.salary), count: rows.length }))
        .filter((d) => d.avg !== null).sort((a, b) => b.avg - a.avg);
      if (!grouped.length) { showCanvasMessage('chart-career-salary-field', '<strong>N/A</strong><span>No data.</span>'); return; }

      createChart('chart-career-salary-field', {
        type: 'bar',
        data: {
          labels: grouped.map((d) => d.field),
          datasets: [{
            label: 'Avg Starting Salary', data: grouped.map((d) => Math.round(d.avg)),
            backgroundColor: grouped.map((d) => activeField && d.field !== activeField ? hexWithAlpha(COLORS.emerald, COLORS.dimAlpha) : (d.field === activeField ? COLORS.orange : COLORS.emerald)),
            borderRadius: 4, barPercentage: 0.72
          }]
        },
        options: baseChartOptions({
          indexAxis: 'y', layout: { padding: { right: 44 } },
          onClick: (_, els) => { if (els.length) toggleCrossFilter('field', grouped[els[0].index].field); },
          onHover: safeHoverCursor,
          scales: { x: { beginAtZero: true, suggestedMax: Math.max(...grouped.map((d) => d.avg), 1000) * 1.15, grid: { color: COLORS.grid }, ticks: { color: COLORS.tick, callback: (v) => fmtSalaryCompact(v) } }, y: { grid: { display: false }, ticks: { color: COLORS.text, font: { size: 10.5, weight: '500' } } } },
          plugins: {
            enterpriseDataLabels: { enabled: true, formatter: (v) => fmtSalaryCompact(v) },
            tooltip: { callbacks: { label: (it) => [`Avg Salary: ${Math.round(grouped[it.dataIndex].avg).toLocaleString('en-US')} (currency unspecified)`, `Students: ${grouped[it.dataIndex].count}`, 'Click bar to cross-filter'] } }
          }
        })
      });
      setFooter('footer-career-salary-field', `<span>Highest: <strong>${escapeHtml(grouped[0].field)}</strong> (${Math.round(grouped[0].avg).toLocaleString('en-US')})</span><span>Spread: ${Math.round(grouped[0].avg - grouped[grouped.length - 1].avg).toLocaleString('en-US')}</span>`);
    });

    /* Chart 2: Average Job Offers by Field */
    safeRender('chart-career-offers-field', () => {
      if (!c.field || !c.jobOffers) { showCanvasMessage('chart-career-offers-field', '<strong>N/A</strong><span>Required fields missing.</span>'); return; }
      const grouped = Array.from(groupByField(fieldPeers, c.field).entries())
        .map(([field, rows]) => ({ field, avg: calculateAverage(rows, c.jobOffers), count: rows.length }))
        .filter((d) => d.avg !== null).sort((a, b) => b.avg - a.avg);
      if (!grouped.length) { showCanvasMessage('chart-career-offers-field', '<strong>N/A</strong><span>No data.</span>'); return; }

      createChart('chart-career-offers-field', {
        type: 'bar',
        data: {
          labels: grouped.map((d) => d.field),
          datasets: [{
            label: 'Avg Job Offers', data: grouped.map((d) => Number(d.avg.toFixed(2))),
            backgroundColor: grouped.map((d) => activeField && d.field !== activeField ? hexWithAlpha(COLORS.blue, COLORS.dimAlpha) : (d.field === activeField ? COLORS.orange : COLORS.blue)),
            borderRadius: 4
          }]
        },
        options: baseChartOptions({
          layout: { padding: { top: 20 } },
          onClick: (_, els) => { if (els.length) toggleCrossFilter('field', grouped[els[0].index].field); },
          onHover: safeHoverCursor,
          scales: { x: { grid: { display: false }, ticks: { color: COLORS.tick, font: { size: 10 }, maxRotation: 38 } }, y: { beginAtZero: true, suggestedMax: Math.max(...grouped.map((d) => d.avg), 1) * 1.18, grid: { color: COLORS.grid }, ticks: { color: COLORS.tick } } },
          plugins: {
            enterpriseDataLabels: { enabled: true, formatter: (v) => v.toFixed(1) },
            tooltip: { callbacks: { label: (it) => [`Avg Job Offers: ${grouped[it.dataIndex].avg.toFixed(2)}`, `Students: ${grouped[it.dataIndex].count}`, 'Click bar to cross-filter'] } }
          }
        })
      });
      setFooter('footer-career-offers-field', `<span>Highest demand: <strong>${escapeHtml(grouped[0].field)}</strong> (${grouped[0].avg.toFixed(2)})</span><span>Sorted high to low</span>`);
    });

    /* Chart 3: Current Job Level Distribution (Donut) */
    safeRender('chart-career-level-donut', () => {
      if (!c.jobLevel) { showCanvasMessage('chart-career-level-donut', '<strong>N/A</strong><span>Current Job Level missing.</span>'); return; }
      const grouped = Array.from(groupByField(levelPeers, c.jobLevel).entries()).map(([level, rows]) => ({ level, count: rows.length }));
      const rank = (l) => { const s = l.toLowerCase(); return s.includes('entry') ? 0 : s.includes('mid') ? 1 : s.includes('senior') ? 2 : 3; };
      grouped.sort((a, b) => rank(a.level) - rank(b.level) || b.count - a.count);
      const total = grouped.reduce((s, d) => s + d.count, 0) || 1;
      const palette = [COLORS.cyan, COLORS.blue, COLORS.purple, COLORS.emerald, COLORS.orange, COLORS.coral];

      createChart('chart-career-level-donut', {
        type: 'doughnut',
        data: {
          labels: grouped.map((d) => `${d.level} (${((d.count / total) * 100).toFixed(1)}%)`),
          datasets: [{
            data: grouped.map((d) => d.count),
            backgroundColor: grouped.map((d, i) => activeLevel && d.level !== activeLevel ? hexWithAlpha(palette[i % palette.length], COLORS.dimAlpha) : palette[i % palette.length]),
            borderColor: '#1D293B', borderWidth: 3, hoverOffset: 7
          }]
        },
        options: baseChartOptions({
          cutout: '64%',
          onClick: (_, els) => { if (els.length) toggleCrossFilter('level', grouped[els[0].index].level); },
          onHover: safeHoverCursor,
          plugins: {
            donutCenterText: { enabled: true, value: activeLevel ? `${grouped.find((d) => d.level === activeLevel)?.count || 0}` : `${total}`, label: activeLevel || 'Students' },
            legend: { display: true, position: 'bottom', labels: { color: COLORS.text, padding: 12 } },
            tooltip: { callbacks: { label: (it) => { const r = grouped[it.dataIndex]; return `${r.level}: ${r.count} students (${((r.count / total) * 100).toFixed(1)}%)`; } } }
          }
        })
      });
      const largest = [...grouped].sort((a, b) => b.count - a.count)[0];
      setFooter('footer-career-level-donut', largest ? `<span>Largest group: <strong>${escapeHtml(largest.level)}</strong> (${((largest.count / total) * 100).toFixed(1)}%)</span><span>Click slice to filter</span>` : '—');
    });

    /* Chart 4: Years to Promotion (Toggle: By Level | By Field | Age vs Salary) */
    safeRender('chart-career-promo-level', () => {
      const mode = state.chartModes.careerPromo;
      const titleEl = document.getElementById('title-career-promo-level');
      const subEl = document.getElementById('sub-career-promo-level');

      if (mode === 'age' && c.age && c.salary) {
        if (titleEl) titleEl.textContent = 'Average Starting Salary by Student Age';
        if (subEl) subEl.textContent = 'Exploring earnings profile across observed student ages';
        const grouped = Array.from(groupByField(filtered, c.age).entries())
          .map(([age, rows]) => ({ age: Number(age), sal: calculateAverage(rows, c.salary) || 0, count: rows.length }))
          .sort((a, b) => a.age - b.age);
        createChart('chart-career-promo-level', {
          type: 'bar',
          data: { labels: grouped.map((d) => `Age ${d.age}`), datasets: [{ label: 'Avg Salary', data: grouped.map((d) => Math.round(d.sal)), backgroundColor: COLORS.cyan, borderRadius: 6, maxBarThickness: 64 }] },
          options: baseChartOptions({
            layout: { padding: { top: 20 } },
            scales: { x: { grid: { display: false }, ticks: { color: COLORS.text, font: { size: 11.5, weight: '600' } } }, y: { beginAtZero: true, suggestedMax: Math.max(...grouped.map((d) => d.sal), 1000) * 1.18, grid: { color: COLORS.grid }, ticks: { color: COLORS.tick, callback: (v) => fmtSalaryCompact(v) } } },
            plugins: {
              enterpriseDataLabels: { enabled: true, formatter: (v) => fmtSalaryCompact(v) },
              tooltip: { callbacks: { label: (it) => [`Avg Salary: ${Math.round(grouped[it.dataIndex].sal).toLocaleString('en-US')}`, `Students: ${grouped[it.dataIndex].count}`] } }
            }
          })
        });
        const best = [...grouped].sort((a, b) => b.sal - a.sal)[0];
        setFooter('footer-career-promo-level', best ? `<span>Peak average at <strong>Age ${best.age}</strong> (${Math.round(best.sal).toLocaleString('en-US')})</span><span>Currency unspecified</span>` : '—');
        return;
      }

      if (mode === 'field' && c.field && c.yearsToPromotion) {
        if (titleEl) titleEl.textContent = 'Average Years to Promotion by Field';
        if (subEl) subEl.textContent = 'Lower years indicate faster advancement · click bar to filter';
        const grouped = Array.from(groupByField(fieldPeers, c.field).entries())
          .map(([field, rows]) => ({ field, avg: calculateAverage(rows, c.yearsToPromotion), count: rows.length }))
          .filter((d) => d.avg !== null).sort((a, b) => a.avg - b.avg);
        createChart('chart-career-promo-level', {
          type: 'bar',
          data: { labels: grouped.map((d) => d.field), datasets: [{ label: 'Avg Years', data: grouped.map((d) => Number(d.avg.toFixed(2))), backgroundColor: grouped.map((d) => activeField && d.field !== activeField ? hexWithAlpha(COLORS.cyan, COLORS.dimAlpha) : (d.field === activeField ? COLORS.orange : COLORS.cyan)), borderRadius: 4, barPercentage: 0.72 }] },
          options: baseChartOptions({
            indexAxis: 'y', layout: { padding: { right: 54 } },
            onClick: (_, els) => { if (els.length) toggleCrossFilter('field', grouped[els[0].index].field); },
            onHover: safeHoverCursor,
            scales: { x: { beginAtZero: true, suggestedMax: Math.max(...grouped.map((d) => d.avg), 1) * 1.18, grid: { color: COLORS.grid }, ticks: { color: COLORS.tick } }, y: { grid: { display: false }, ticks: { color: COLORS.text, font: { size: 10.5 } } } },
            plugins: {
              enterpriseDataLabels: { enabled: true, formatter: (v) => `${v.toFixed(2)} yrs` },
              tooltip: { callbacks: { label: (it) => [`Avg Years to Promotion: ${grouped[it.dataIndex].avg.toFixed(2)}`, `Students: ${grouped[it.dataIndex].count}`] } }
            }
          })
        });
        setFooter('footer-career-promo-level', grouped.length ? `<span>Fastest field: <strong>${escapeHtml(grouped[0].field)}</strong> (${grouped[0].avg.toFixed(2)} yrs)</span><span>${grouped.length} fields</span>` : '—');
        return;
      }

      if (titleEl) titleEl.textContent = 'Average Years to Promotion by Job Level';
      if (subEl) subEl.textContent = 'Lower years indicate faster advancement · click bar to filter';
      if (!c.jobLevel || !c.yearsToPromotion) { showCanvasMessage('chart-career-promo-level', '<strong>N/A</strong><span>Required fields missing.</span>'); return; }
      const grouped = Array.from(groupByField(levelPeers, c.jobLevel).entries())
        .map(([level, rows]) => ({ level, avg: calculateAverage(rows, c.yearsToPromotion), count: rows.length }))
        .filter((d) => d.avg !== null).sort((a, b) => a.avg - b.avg);

      createChart('chart-career-promo-level', {
        type: 'bar',
        data: {
          labels: grouped.map((d) => d.level),
          datasets: [{
            label: 'Avg Years to Promotion', data: grouped.map((d) => Number(d.avg.toFixed(2))),
            backgroundColor: grouped.map((d, i) => { const base = i === 0 ? COLORS.emerald : (i === 1 ? COLORS.blue : COLORS.coral); return activeLevel && d.level !== activeLevel ? hexWithAlpha(base, COLORS.dimAlpha) : (d.level === activeLevel ? COLORS.orange : base); }),
            borderRadius: 6, maxBarThickness: 54
          }]
        },
        options: baseChartOptions({
          indexAxis: 'y', layout: { padding: { right: 58 } },
          onClick: (_, els) => { if (els.length) toggleCrossFilter('level', grouped[els[0].index].level); },
          onHover: safeHoverCursor,
          scales: { x: { beginAtZero: true, suggestedMax: Math.max(...grouped.map((d) => d.avg), 1) * 1.2, title: { display: true, text: 'Average Years to Promotion', color: COLORS.tick, font: { size: 11, weight: '600' } }, grid: { color: COLORS.grid }, ticks: { color: COLORS.tick } }, y: { grid: { display: false }, ticks: { color: COLORS.text, font: { size: 12, weight: '600' } } } },
          plugins: {
            enterpriseDataLabels: { enabled: true, formatter: (v) => `${v.toFixed(2)} yrs` },
            tooltip: { callbacks: { label: (it) => [`Avg Years to Promotion: ${grouped[it.dataIndex].avg.toFixed(2)}`, `Students: ${grouped[it.dataIndex].count}`, 'Click bar to cross-filter'] } }
          }
        })
      });
      setFooter('footer-career-promo-level', grouped.length ? `<span>Fastest progression: <strong>${escapeHtml(grouped[0].level)}</strong> (${grouped[0].avg.toFixed(2)} yrs)</span><span>${grouped.length} levels</span>` : '—');
    });

    /* Chart 5: Career Satisfaction vs Work-Life Balance (+ trendline) */
    safeRender('chart-career-sat-wlb', () => {
      if (!c.satisfaction || !c.workLifeBalance) { showCanvasMessage('chart-career-sat-wlb', '<strong>N/A</strong><span>Required fields missing.</span>'); return; }
      const { points, totalObs } = buildDensityScatterPoints(filtered, c.satisfaction, c.workLifeBalance, 20, 6);
      const reg = computeLinearRegression(points);
      const corr = computePearson(filtered, c.satisfaction, c.workLifeBalance);

      createChart('chart-career-sat-wlb', {
        type: 'scatter',
        data: { datasets: [{ label: 'Satisfaction vs Work-Life Balance', data: points, backgroundColor: 'rgba(255,170,76,0.65)', borderColor: COLORS.orange, borderWidth: 1.6, pointRadius: points.map((p) => p.r), pointHitRadius: 10, pointHoverRadius: points.map((p) => p.r + 3) }] },
        options: baseChartOptions({
          scales: {
            x: { title: { display: true, text: 'Career Satisfaction Score', color: COLORS.tick, font: { size: 11, weight: '600' } }, grid: { color: COLORS.grid }, ticks: { color: COLORS.tick, stepSize: 1 } },
            y: { title: { display: true, text: 'Work-Life Balance Score', color: COLORS.tick, font: { size: 11, weight: '600' } }, grid: { color: COLORS.grid }, ticks: { color: COLORS.tick, stepSize: 1 } }
          },
          plugins: {
            olsTrendLine: { enabled: Boolean(reg), reg, color: 'rgba(255,107,107,0.68)' },
            tooltip: {
              callbacks: {
                title: (items) => { const p = items[0].raw; return `${p.count} student${p.count > 1 ? 's' : ''} (${p.pct.toFixed(1)}%)`; },
                label: (item) => { const p = item.raw; return [`Career Satisfaction: ${p.x}`, `Work-Life Balance: ${p.y}`, ...(p.fieldSummary ? [`Fields: ${p.fieldSummary}`] : [])]; }
              }
            }
          }
        })
      });
      setFooter('footer-career-sat-wlb', `<span>Correlation (r): <strong>${corr !== null ? corr.toFixed(2) : 'N/A'}</strong></span><span>${totalObs} students · inverse trade-off trendline</span>`);
    });
  }

  /* ==========================================================================
     9. PROJECT INFO MODAL
     ========================================================================== */
  function renderInfoModal() {
    const missing = state.columnProfiles.reduce((s, p) => s + p.missing, 0);
    const numCols = state.columnProfiles.filter((p) => p.type === 'Numeric').length;
    dom.modalDatasetProfile.innerHTML = [
      { label: 'Records', value: state.rawData.length.toLocaleString('en-US') },
      { label: 'Columns', value: `${state.columnProfiles.length} (${numCols} num / ${state.columnProfiles.length - numCols} cat)` },
      { label: 'Missing Cells', value: missing.toLocaleString('en-US') },
      { label: 'Chart Engine', value: state.useChartJs ? 'Chart.js 4.4' : 'Offline Canvas' }
    ].map((s) => `<div class="modal-stat"><div class="modal-stat-label">${escapeHtml(s.label)}</div><div class="modal-stat-value">${escapeHtml(s.value)}</div></div>`).join('');

    dom.modalColumnTableBody.innerHTML = state.columnProfiles
      .map((p) => `<tr><td><code>${escapeHtml(p.name)}</code></td><td>${escapeHtml(p.type)}</td><td>${p.missing}</td><td style="color:var(--text-secondary);">${escapeHtml(p.summary)}</td></tr>`)
      .join('');
  }

  /* ==========================================================================
     10. EVENT WIRING & RESPONSIVE RESIZE
     ========================================================================== */
  function closeAllSlicerPanels() {
    document.querySelectorAll('.slicer-panel').forEach((p) => p.classList.add('hidden'));
    document.querySelectorAll('.slicer-trigger').forEach((t) => t.setAttribute('aria-expanded', 'false'));
  }

  function bindEvents() {
    document.querySelectorAll('.nav-tab').forEach((t) => t.addEventListener('click', () => updatePerspective(t.dataset.perspective)));

    /* Compact chart view toggles */
    document.querySelectorAll('.chart-toggle-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const group = btn.dataset.chartMode, mode = btn.dataset.mode;
        if (!group || state.chartModes[group] === mode) return;
        state.chartModes[group] = mode;
        document.querySelectorAll(`.chart-toggle-btn[data-chart-mode="${group}"]`).forEach((b) => b.classList.toggle('active', b === btn));
        if (state.rawData.length && state.filteredData.length) renderCharts();
      });
    });

    document.querySelectorAll('.slicer-trigger').forEach((trigger) => {
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const key = trigger.closest('.slicer-dropdown').dataset.slicer;
        const panel = document.getElementById(`slicerPanel-${key}`);
        const open = !panel.classList.contains('hidden');
        closeAllSlicerPanels();
        if (!open) {
          panel.classList.remove('hidden');
          trigger.setAttribute('aria-expanded', 'true');
          const s = document.getElementById(`slicerSearch-${key}`);
          if (s) setTimeout(() => s.focus(), 20);
        }
      });
    });
    document.querySelectorAll('.slicer-panel').forEach((p) => p.addEventListener('click', (e) => e.stopPropagation()));
    document.addEventListener('click', closeAllSlicerPanels);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeAllSlicerPanels(); dom.infoModal.classList.add('hidden'); } });

    const fieldSearch = document.getElementById('slicerSearch-fields');
    if (fieldSearch) fieldSearch.addEventListener('input', () => renderSlicerList('fields', fieldSearch.value));

    document.querySelectorAll('[data-slicer-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.target;
        state.filters[k].clear();
        const s = document.getElementById(`slicerSearch-${k}`);
        if (s) s.value = '';
        renderSlicerList(k, ''); updateSlicerTriggerText(k); updateDashboard();
      });
    });

    dom.clearFiltersBtn.addEventListener('click', clearAllFilters);
    dom.emptyClearBtn.addEventListener('click', clearAllFilters);
    dom.refreshBtn.addEventListener('click', () => {
      ['fields', 'genders', 'levels'].forEach((k) => state.filters[k].clear());
      state.crossFilter = { dimension: null, value: null };
      loadData();
    });
    dom.retryLoadBtn.addEventListener('click', loadData);
    dom.infoBtn.addEventListener('click', () => dom.infoModal.classList.remove('hidden'));
    dom.closeModalBtn.addEventListener('click', () => dom.infoModal.classList.add('hidden'));
    dom.infoModal.addEventListener('click', (e) => { if (e.target === dom.infoModal) dom.infoModal.classList.add('hidden'); });

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      if (state.useChartJs) return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => { if (state.filteredData.length > 0) renderCharts(); }, 160);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    cacheDom();
    state.useChartJs = typeof window.Chart !== 'undefined';
    if (state.useChartJs) initChartDefaults();
    bindEvents();
    loadData();
  });
})();
