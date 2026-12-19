// Ripen store art: string helpers, the brand mark and the app's screens, drawn from the app's own words
// (store-images-app-strings.js) and the marketing copy of the language (store-copy/<lang>.js).
// Screens follow lib/features/** of the app in its default dark theme (夜の庭); sizes are in dp.
const LANG = window.LANG;
const S = window.APP_STRINGS[LANG];
const C = window.STORE_COPY[LANG];
if (!S) throw new Error(`No app strings for ${LANG}: run node ripen/store-images-strings.mjs`);
if (!C) throw new Error(`No copy for ${LANG}: add ripen/store-copy/${LANG}.js`);

// App string with ARB placeholders: t('focusEarnChip', {min: 5}).
function t(key, args = {}) {
  const v = S[key];
  if (typeof v !== 'string') throw new Error(`Missing app string ${key} (${LANG})`);
  return v.replace(/\{(\w+)\}/g, (m, k) => (k in args ? args[k] : m));
}
// Android string with %1$d placeholders: a('block_btn_quiz', 10, 5).
function a(key, ...args) {
  const v = S['android.' + key];
  if (typeof v !== 'string') throw new Error(`Missing Android string ${key} (${LANG})`);
  return v.replace(/%(\d)\$[sd]/g, (m, i) => args[i - 1]);
}
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const mi = (name, style = '', cls = 'material-icons') => `<span class="${cls}" style="${style}">${name}</span>`;
// lib/core/format.dart formatMinutes (not localized in the app either).
const fm = m => { const h = Math.floor(m / 60), r = m % 60; return h && r ? `${h}h ${r}m` : h ? `${h}h` : `${r}m`; };
const plusMin = n => '+' + t('sliderMinutes', { min: n });

// The brand mark: android/app/src/main/res/drawable/ic_launcher_foreground.xml (108 viewport).
const LOGO = (size, vb = '26 18 64 70') => `<svg class="mark" width="${size}" height="${size}" viewBox="${vb}">
  <defs><radialGradient id="fruitG" cx="66.5" cy="56.5" r="21.7" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#FFD60A"/><stop offset="1" stop-color="#FF9F0A"/></radialGradient></defs>
  <path d="M40,84 C43,70 46,56 56.5,41.5" stroke="#2E9E4F" stroke-width="6" stroke-linecap="round" fill="none"/>
  <path fill="#34C759" d="M44,72.5 C45.3,69.25 38.36,64.86 29,66.5 C34.64,74.14 42.7,75.75 44,72.5 Z"/>
  <path d="M49,57 C56,53 63,49 69.5,49.5" stroke="#2E9E4F" stroke-width="4" stroke-linecap="round" fill="none"/>
  <path fill="#34C759" d="M70,48.5 C71.63,50.95 76.83,48.99 79,42.5 C72.17,42.01 68.37,46.05 70,48.5 Z"/>
  <path fill="url(#fruitG)" d="M70.5,47.5 C78.23,47.5 84.5,53.77 84.5,61.5 C84.5,69.23 78.23,75.5 70.5,75.5 C62.77,75.5 56.5,69.23 56.5,61.5 C56.5,53.77 62.77,47.5 70.5,47.5 Z"/>
  <path fill="#fff" fill-opacity=".55" d="M63.3,56.3 C61.9,59.3 62.3,63.1 64.3,65.5 C61.1,63.5 60.3,58.7 63.3,56.3 Z"/>
  <g fill="#F9C9D8"><path d="M56.5,33 C51.1,30.25 52.61,21.78 56.5,22 C60.39,21.78 61.9,30.25 56.5,33 Z"/>
  <path d="M58.88,34.73 C59.82,28.74 68.35,27.56 69.34,31.33 C70.75,34.96 63.16,39.01 58.88,34.73 Z"/>
  <path d="M57.97,37.52 C63.95,36.57 67.71,44.31 64.44,46.42 C61.42,48.89 55.22,42.92 57.97,37.52 Z"/>
  <path d="M55.03,37.52 C57.78,42.92 51.58,48.89 48.56,46.42 C45.29,44.31 49.05,36.57 55.03,37.52 Z"/>
  <path d="M54.12,34.73 C49.84,39.01 42.25,34.96 43.66,31.33 C44.65,27.56 53.18,28.74 54.12,34.73 Z"/></g>
  <path fill="#FFD60A" d="M56.5,31.5 C58.71,31.5 60.5,33.29 60.5,35.5 C60.5,37.71 58.71,39.5 56.5,39.5 C54.29,39.5 52.5,37.71 52.5,35.5 C52.5,33.29 54.29,31.5 56.5,31.5 Z"/>
  <path fill="#F2A9C0" d="M80,33.5 C83.02,31.16 87.51,34.3 86.34,36.46 C85.44,38.74 80.15,37.32 80,33.5 Z"/></svg>`;

// A drifting blossom petal for the canvases' background.
const PETAL = (x, y, s, r, c = '#F9C9D8') => `<svg class="petal" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px;transform:rotate(${r}deg)" viewBox="0 0 20 20">
  <path fill="${c}" d="M10 1 C4 5 4 13 10 19 C16 13 16 5 10 1 Z"/></svg>`;

// The person in the front camera: an illustration (no photo), lit by a desk lamp, eyes down on the work.
const FACE = `<svg viewBox="0 0 84 84" width="100%" height="100%">
  <defs><linearGradient id="roomG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d4b52"/><stop offset="1" stop-color="#161d21"/></linearGradient>
  <radialGradient id="lampG" cx=".85" cy=".1" r=".7"><stop offset="0" stop-color="#ffd59a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd59a" stop-opacity="0"/></radialGradient>
  <radialGradient id="skinG" cx=".62" cy=".3" r=".85"><stop offset="0" stop-color="#f3cdb0"/><stop offset="1" stop-color="#c78d6c"/></radialGradient>
  <linearGradient id="hairG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a22"/><stop offset="1" stop-color="#1f1612"/></linearGradient></defs>
  <rect width="84" height="84" fill="url(#roomG)"/><rect width="84" height="84" fill="url(#lampG)"/>
  <path d="M6 84 C8 68 24 62 42 62 C60 62 76 68 78 84 Z" fill="#2f6b4c"/>
  <path d="M33 62 Q42 70 51 62" fill="#25573d"/>
  <rect x="36" y="50" width="12" height="15" rx="5" fill="#bf8463"/>
  <ellipse cx="27.3" cy="41" rx="2.6" ry="4" fill="#c88e6d"/><ellipse cx="56.7" cy="41" rx="2.6" ry="4" fill="#e2b090"/>
  <ellipse cx="42" cy="39.5" rx="14.5" ry="17.5" fill="url(#skinG)"/>
  <path d="M26 41 C23 24 31 15 42.5 15 C54 15 61.5 24 58 41 C57.5 34 56 30 53 28 C47 31 37 31 31 27.5 C28.5 30 27 35 26 41 Z" fill="url(#hairG)"/>
  <path d="M34.5 36.6 q3 -1.4 6 -.2 M44 36.4 q3 -1.2 6 .2" stroke="#3a2a22" stroke-width="1.1" fill="none" stroke-linecap="round"/>
  <path d="M35 42 q2.8 1.5 5.6 0 M44 42 q2.8 1.5 5.6 0" stroke="#5a3a2c" stroke-width="1.3" fill="none" stroke-linecap="round"/>
  <path d="M39.3 50.2 q2.7 1.3 5.4 0" stroke="#a5654c" stroke-width="1.2" fill="none" stroke-linecap="round"/></svg>`;

// ───────────── phone chrome ─────────────
const statusBar = (time = '20:15') => `<div class="sb"><span>${time}</span><span class="r">${mi('signal_cellular_alt')}${mi('wifi')}${mi('battery_full', 'transform:rotate(90deg)')}</span></div>`;
const appBar = (title, act = '') => `<div class="ab"><span class="ttl">${LOGO(22)}<span>${esc(title)}</span></span>${act ? `<span class="act">${mi(act)}</span>` : ''}</div>`;
const navBar = sel => `<div class="nav">${[['bar_chart', t('navDashboard')], ['center_focus_strong', t('navFocus')], ['settings', t('navSettings')]]
  .map(([i, l], n) => `<div class="${n === sel ? 'on' : ''}"><i>${mi(i)}</i>${esc(l)}</div>`).join('')}</div>`;
const shell = (h, body) => `<div class="ui" style="height:${h}px">${body}</div>`;

// The phone, zoomed so its dp layout fills `w` canvas pixels; `h` dp tall (it may run off the canvas).
function device(inner, { w = 780, top = 640, h = 900, left } = {}) {
  const z = w / 412;
  const pos = left == null ? '' : `left:${left}px;transform:none;`;
  return `<div class="device" style="top:${top}px;${pos}"><div class="scr" style="width:${w}px;height:${Math.round(h * z)}px">
    <div class="cam"></div><div style="zoom:${z}">${inner}</div></div></div>`;
}

// ───────────── the scenario ─────────────
// A Tuesday evening inside "weekday evening study" 19:00–22:00 (focus 25 min or 10 words → +5 min, up to 6 rounds:
// the app's defaults). The other windows come from the editor's templates.
const FOCUS_MIN = 25, REWARD = 5, CARDS = 10, ROUNDS = 6;
const WINDOWS = [
  { start: '06:00', end: '09:00', s: 6, e: 9, days: 0x7F, name: t('templateMorning'), color: '#FFCA28', earn: [t('blockCardEarnFocus', { focus: 25 })], reward: 5, rounds: 3, blocked: 12 },
  { start: '09:00', end: '17:00', s: 9, e: 17, days: 0x1F, name: t('templateWorkHours'), color: '#66BB6A', earn: [t('blockCardEarnFocus', { focus: 50 })], reward: 10, rounds: 6, blocked: 9 },
  { start: '19:00', end: '22:00', s: 19, e: 22, days: 0x1F, name: t('templateWeekdayStudy'), color: '#42A5F5',
    earn: [t('blockCardEarnFocus', { focus: FOCUS_MIN }), t('blockCardEarnQuiz', { cards: CARDS })], reward: REWARD, rounds: ROUNDS, blocked: 12 },
  { start: '10:00', end: '18:00', s: 10, e: 18, days: 0x60, name: t('templateWeekend'), color: '#AB47BC', earn: [t('blockCardEarnFocus', { focus: 25 })], reward: 15, rounds: 4, blocked: 10 },
];
const WEEKDAYS = ['weekdayMon', 'weekdayTue', 'weekdayWed', 'weekdayThu', 'weekdayFri', 'weekdaySat', 'weekdaySun'].map(k => t(k));
const TODAY = 1; // Tuesday

// ───────────── screens ─────────────
// Focus tab, running with camera presence on (focus_screen.dart _ActiveView). 15 of 25 minutes done.
function focusActive(h = 900) {
  const left = 9 * 60 + 48, done = FOCUS_MIN * 60 - left, p = done / (FOCUS_MIN * 60);
  const r = 123, c = 2 * Math.PI * r;
  return shell(h, `${statusBar()}${appBar(t('appTitle'), 'screen_rotation')}
    <div style="padding:0 24px">
      <div class="camc"><div class="face">${FACE}</div></div>
      <div class="stat">${mi('circle')}<span>${esc(t('focusStatusPresent'))}</span></div>
      <div class="ring" style="margin-top:34px"><svg viewBox="0 0 260 260"><circle cx="130" cy="130" r="${r}" fill="none" stroke="var(--on12)" stroke-width="14"/>
        <circle cx="130" cy="130" r="${r}" fill="none" stroke="var(--success)" stroke-width="14" stroke-linecap="round"
          stroke-dasharray="${c * p} ${c}" transform="rotate(-90 130 130)" style="filter:drop-shadow(0 0 6px rgba(105,240,174,.55))"/></svg>
        <div class="in"><span class="lbl">${esc(t('focusRemainingLabel'))}</span><span class="num">09:48</span>
          <span class="det">${esc(t('focusProgressDetail', { focused: fm(Math.floor(done / 60)), target: FOCUS_MIN }))}</span></div></div>
      <div style="text-align:center;margin:34px 0 12px"><span class="chip">${mi('savings', 'color:var(--success)')}${esc(t('focusEarnChip', { min: REWARD }))}</span></div>
      <div class="btn filled">${mi('pause')}${esc(t('commonPause'))}</div>
      <div style="text-align:center;color:var(--on38);padding:18px 0;font-size:14px;font-weight:500">${esc(t('focusStopReset'))}</div>
    </div>${navBar(1)}`);
}

// Focus tab, just finished (focus_screen.dart _FinishedView) with its confetti. The reward is drawn large so the
// hero reads at thumbnail size: the app's own label and minutes, in the cards' unit ("+5 min").
function focusDone(h = 900) {
  const bits = [];
  const cols = ['#34C759', '#FFD60A', '#FF9F8E', '#C9A7FF', '#F9C9D8', '#FF9F0A', '#69F0AE'];
  for (let i = 0; i < 90; i++) {
    const x = (i * 97) % 400, y = 104 + ((i * 53) % 400), rot = (i * 37) % 180, col = cols[i % cols.length];
    if (x > 40 && x < 360 && y > 120 && y < 470) continue; // keep the words clear
    bits.push(`<i style="position:absolute;left:${x}px;top:${y}px;width:${6 + (i % 3) * 2}px;height:${10 + (i % 4) * 2}px;background:${col};border-radius:2px;transform:rotate(${rot}deg);opacity:.9"></i>`);
  }
  return shell(h, `${statusBar()}${appBar(t('appTitle'), 'screen_rotation')}${bits.join('')}
    <div style="display:flex;flex-direction:column;align-items:center;padding:26px 24px 0;text-align:center;position:relative">
      ${mi('celebration', 'font-size:64px;color:var(--amber)')}
      <div style="font-size:26px;font-weight:600;margin-top:10px">${esc(t('focusDoneTitle'))}</div>
      <div style="font-size:15px;color:var(--on70);margin-top:8px">${esc(t('focusFocusedTime', { time: '25:00' }))}</div>
      <div class="reward" style="margin-top:22px;width:100%;padding:18px 16px 22px;border-radius:24px;background:radial-gradient(120% 140% at 50% 0%, rgba(255,214,10,.16), rgba(255,214,10,.03) 70%);border:1px solid rgba(255,214,10,.35)">
        <div style="display:flex;align-items:center;justify-content:center;gap:6px;font-size:16px;font-weight:600;color:var(--on)">${mi('hourglass_bottom', 'font-size:20px;color:var(--amber)')}<span>${esc(t('statusUsableTime'))}</span></div>
        <div class="rnum" style="font-size:76px;font-weight:800;line-height:1.05;letter-spacing:-.03em;margin-top:6px;white-space:nowrap"><span class="em gold-em">${esc(plusMin(REWARD))}</span></div>
      </div>
    </div>
    <div style="position:absolute;left:24px;right:24px;bottom:104px"><div class="btn filled">${esc(t('commonDone'))}</div></div>${navBar(1)}`);
}

// Earn with words, the 7th right answer just given (quiz_screen.dart _AskingView).
function quiz(h = 900) {
  const [word, ...wrong] = S.quizWords;
  const options = [wrong[0], word, wrong[1], wrong[2]];
  return shell(h, `${statusBar()}<div class="ab left">${mi('close')}<span>${esc(t('quizTitle'))}</span></div>
    <div style="padding:16px 24px 24px">
      <div style="display:flex;align-items:center;gap:12px"><b style="font-size:14px">${esc(t('quizProgress', { done: 7, total: CARDS }))}</b><span style="flex:1"></span>
        <span class="chip" style="padding:0 12px;font-size:12px;color:var(--success)">${esc(t('quizEarnChip', { minutes: REWARD }))}</span></div>
      <div class="lp" style="margin-top:8px"><b style="width:70%"></b></div>
      <div style="text-align:center;color:var(--on54);margin-top:22px">${esc(t('quizPickMeaning'))}</div>
      <div style="text-align:center;font-size:28px;font-weight:700;margin-top:12px">${esc(word.word)}</div>
      <div style="text-align:center;color:var(--on54);font-size:13px;margin-top:6px">${esc(t('posVerb'))} · A${word.level}</div>
      <div style="margin-top:20px">${options.map(o => o === word
        ? `<div class="opt ok"><span>${esc(o.meaning)}</span>${mi('check_circle')}</div>`
        : `<div class="opt dim"><span>${esc(o.meaning)}</span></div>`).join('')}</div>
      <div style="display:flex;margin-top:2px">${[['star_border', t('quizAddToReview')], ['check_circle_outline', t('quizMarkLearned')]]
        .map(([i, l]) => `<div style="flex:1;display:flex;align-items:center;justify-content:center;gap:8px;color:var(--primary);font-size:14px;font-weight:500;height:40px;text-align:center">${mi(i, 'font-size:18px')}<span>${esc(l)}</span></div>`).join('')}</div>
      <div class="btn filled" style="margin-top:8px">${esc(t('quizNext'))}</div>
    </div>`);
}

// The block screen over a blocked app (android BlockActivity.kt), out of time in a window that allows words.
function blockScreen(h = 900) {
  return shell(h, `<div class="block" style="height:${h}px"><div style="position:absolute;top:0;left:0;right:0">${statusBar('20:31')}</div>
    <div class="badge"><span style="margin:-18px;display:block">${LOGO(132, '0 0 108 108')}</span></div>
    <div class="brand">RIPEN</div>
    <div class="title">${esc(a('block_title_no_time'))}</div>
    <div class="msg">${esc(a('block_body_no_time_quiz'))}</div>
    <div class="b1">${esc(a('block_btn_quiz', CARDS, REWARD))}</div>
    <div class="b2">${esc(a('block_btn_start_focus'))}</div>
    <div class="b2">${esc(a('block_btn_home'))}</div></div>`);
}

// The "Current status" card (current_status_card.dart).
function statusCard({ usable = 10, focus = 75, earned = 20, done = 4, left = 4, streak = 14 } = {}) {
  const tiles = [['hourglass_bottom', 'var(--amber)', fm(usable), t('statusUsableTime')], ['timer', 'var(--primary)', fm(focus), t('statusTodayFocus')],
    ['savings', 'var(--success)', fm(earned), t('statusTodayEarned')], ['task_alt', 'var(--success)', t('statusCount', { count: done }), t('statusTodayCompleted')],
    ['repeat', 'var(--info)', t('statusRoundsValue', { remaining: left, max: ROUNDS }), t('statusWindowRounds')],
    ['local_fire_department', 'var(--warning)', t('statusDays', { days: streak }), t('statusStreak')]];
  return `<div class="card" style="padding:14px 16px 16px">
    <div style="display:flex;align-items:center;gap:6px;font-size:14px;font-weight:500">${mi('insights', 'font-size:18px;color:var(--primary)')}${esc(t('statusCardTitle'))}</div>
    <div class="tiles">${tiles.map(([i, c, v, l]) => `<div class="tile">${mi(i, `color:${c}`)}<div><b>${esc(v)}</b><small>${esc(l)} ${mi('info_outline', 'font-size:12px;color:var(--on38)', 'material-icons')}</small></div></div>`).join('')}</div></div>`;
}

// Dashboard tab (dashboard_screen.dart): status, the window countdown, the weekly focus chart.
function dashboard(h = 900) {
  const week = [[50, 2], [75, 3], [100, 4], [25, 5], [125, 6], [150, 0], [75, 1]];
  const max = 150;
  return shell(h, `${statusBar()}${appBar(t('navDashboard'))}
    <div style="padding:8px 20px 20px">
      ${statusCard()}
      <div style="text-align:center;margin-top:12px;font-size:13px;color:var(--on70)">${esc(t('dashWindowEndsIn', { time: '1:44:51' }))}</div>
      <div style="text-align:center;margin-top:4px;font-size:12px;color:var(--on54)">${esc(t('dashBlockRounds', { name: WINDOWS[2].name, remaining: 4, max: ROUNDS }))}</div>
      <div style="display:flex;align-items:center;gap:6px;margin-top:24px;font-size:22px">${esc(t('dashFocusTrendTitle'))}${mi('info_outline', 'font-size:18px;color:var(--on38)')}</div>
      <div class="card" style="margin-top:12px;padding:16px 16px 12px">
        <div style="display:flex;justify-content:space-between;align-items:center"><span style="font-size:13px;color:var(--on70)">${esc(t('dashChartTotal', { value: fm(600) }))}</span>
          <span class="seg"><span class="on">${mi('check', 'font-size:16px')}${esc(t('commonWeek'))}</span><span>${esc(t('commonMonth'))}</span></span></div>
        <div class="bars" style="margin-top:12px">${week.map(([m, d]) => `<div><em>${fm(m)}</em><b style="height:${Math.round(96 * m / max)}px;${d === TODAY ? 'box-shadow:0 0 12px rgba(52,199,89,.6)' : 'opacity:.8'}"></b><small style="${d === TODAY ? 'color:var(--primary);font-weight:700' : ''}">${esc(WEEKDAYS[d])}</small></div>`).join('')}</div>
      </div></div>${navBar(0)}`);
}

// The week grid of the Settings tab (week_schedule_grid.dart): 0–24 h down, Mon–Sun across, one colour per window.
function weekGrid(width = 372, height = 260) {
  const L = 26, T = 20, cw = (width - L) / 7, rh = (height - T) / 24;
  let g = `<rect x="${L + TODAY * cw}" y="${T}" width="${cw}" height="${height - T}" fill="var(--on12)" opacity=".5"/>`;
  for (let hh = 0; hh <= 24; hh += 6) {
    const y = T + hh * rh;
    g += `<line x1="${L}" x2="${width}" y1="${y}" y2="${y}" stroke="rgba(227,227,222,.10)"/>
      <text x="${L - 4}" y="${hh === 0 ? y + 9 : hh === 24 ? y - 1 : y + 3.5}" text-anchor="end" font-size="10" fill="var(--on54)">${hh}</text>`;
  }
  for (let d = 0; d <= 7; d++) g += `<line x1="${L + d * cw}" x2="${L + d * cw}" y1="${T}" y2="${height}" stroke="rgba(227,227,222,.10)"/>`;
  WEEKDAYS.forEach((w, d) => { g += `<text x="${L + d * cw + cw / 2}" y="13" text-anchor="middle" font-size="11" ${d === TODAY ? 'font-weight="700" fill="var(--primary)"' : 'fill="var(--on54)"'}>${esc(w)}</text>`; });
  for (const w of WINDOWS) for (let d = 0; d < 7; d++) if (w.days & (1 << d))
    g += `<rect x="${L + d * cw + 2}" y="${T + w.s * rh}" width="${cw - 4}" height="${(w.e - w.s) * rh}" rx="3" fill="${w.color}" fill-opacity=".85"/>`;
  return `<svg class="grid" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" style="font-family:Roboto,var(--uiFont),sans-serif">${g}</svg>`;
}
const daysLabel = mask => WEEKDAYS.filter((_, d) => mask & (1 << d)).join(' ');
// One window's card under the grid (settings_screen.dart _TimeBlockCard).
const windowCard = w => `<div class="card tb"><span class="dot" style="background:${w.color}"></span><div class="tx">
  <b>${w.start}–${w.end}&nbsp;&nbsp;${esc(w.name)}</b><small>${w.days === 0x7F ? '' : esc(daysLabel(w.days)) + '\n'}${esc(t('blockCardSubtitleEarn',
    { earn: w.earn.join(' / '), reward: w.reward, rounds: w.rounds, total: w.reward * w.rounds, blocked: w.blocked }))}</small></div>
  ${mi('delete', '', 'material-icons-outlined')}</div>`;

// Settings › Focus settings: the windows on the week grid and their cards.
function settingsWindows(h = 900) {
  return shell(h, `${statusBar()}${appBar(t('navSettings'))}
    <div class="tabs"><div class="on">${esc(t('settingsGroupFocus'))}</div><div>${esc(t('settingsGroupOther'))}</div></div>
    <div style="padding:20px">
      <div style="font-size:22px">${esc(t('settingsWindowsTitle'))}</div>
      <div style="font-size:12px;color:var(--on54);margin-top:4px;line-height:1.45">${esc(t('settingsBlockedAppsPerWindowDesc'))}</div>
      <div style="margin-top:12px">${weekGrid()}</div>
      <div style="margin-top:4px">${[2, 0, 1, 3].map(i => windowCard(WINDOWS[i])).join('')}</div>
    </div>${navBar(2)}`);
}

// Settings › Focus settings, scrolled to a locked settings lock (the windows above are dimmed: _Lockable).
// scrollTo() moves the list so the lock card sits `data-at` dp below the tabs, whatever the language's line count.
function settingsLock(h = 900, days = 3) {
  return shell(h, `${statusBar()}${appBar(t('navSettings'))}
    <div class="tabs"><div class="on">${esc(t('settingsGroupFocus'))}</div><div>${esc(t('settingsGroupOther'))}</div></div>
    <div style="height:${h - 148}px;overflow:hidden"><div class="scroller" data-at="20" style="padding:16px 20px 20px">
      <div style="opacity:.45">${weekGrid(372, 260)}${windowCard(WINDOWS[2])}</div>
      <div class="card" style="margin-top:16px;padding:16px;display:flex;gap:16px;align-items:center">${mi('translate')}<div style="flex:1">
        <div style="font-size:16px">${esc(t('vocabDecksTitle'))}</div><div style="font-size:12px;color:var(--on54)">${esc(t('vocabDecksEntryDesc'))}</div></div>${mi('chevron_right')}</div>
      <div class="card anchor" style="margin-top:24px;padding:16px">
        <div style="display:flex;align-items:center;gap:6px;font-weight:700;font-size:14px">${mi('lock_clock', 'font-size:18px;color:var(--primary)')}<span>${esc(t('commitmentTitle'))}</span>${mi('info_outline', 'font-size:16px;color:var(--on38)')}</div>
        <div style="display:flex;gap:8px;margin-top:10px">${mi('lock', 'font-size:18px;color:var(--warning)')}<div style="flex:1;font-size:13px;line-height:1.4;color:var(--on70)">${esc(t('commitmentLockedStatus', { days }))}</div></div>
        <div class="btn filled" style="margin-top:12px">${mi('lock_open')}${esc(t('commitmentRequestUnlock'))}</div>
        <div style="font-size:11px;color:var(--on38);margin-top:6px;line-height:1.4">${esc(t('commitmentOffNote'))}</div>
      </div></div></div>${navBar(2)}`);
}

// The word decks (vocab_decks_screen.dart), as a list for a floating card.
const DECKS = [['vocabDeckGeneral', 'vocabDeckGeneralDesc'], ['vocabDeckToeic', 'vocabDeckToeicDesc'], ['vocabDeckBusiness', 'vocabDeckBusinessDesc'], ['vocabDeckAcademic', 'vocabDeckAcademicDesc']];

// Scrolls each .scroller so its .anchor sits data-at dp from the top of its viewport (call after fonts load).
function scrollTo() {
  for (const el of document.querySelectorAll('.scroller')) {
    el.style.marginTop = '0px';
    const anchor = el.querySelector('.anchor');
    el.style.marginTop = -(anchor.offsetTop - el.offsetTop - Number(el.dataset.at)) + 'px';
  }
}
