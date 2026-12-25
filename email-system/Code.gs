/**
 * M&N – מערכת הזמנות ומיילים (Google Apps Script)
 * מדביקים את כל הקובץ ב: Google Sheets > תוספים > Apps Script. ההוראות בקובץ "הוראות התקנה".
 */
const OWNER_EMAIL = 'msnhelpcontact@gmail.com'; // לכאן מגיע מייל על כל הזמנה
const SITE_URL = '';                            // כתובת האתר, למשל https://mn-store.co.il/ (לקישור המעקב במייל)

// פרטי העסק, מופיעים בכל מייל ללקוח. אותם פרטים כמו ב-config.js של האתר.
const BUSINESS = { name: '', id: '', address: '', phone: '' };

const SH_ORDERS = 'הזמנות', SH_CATALOG = 'קטלוג', SH_CANCELS = 'ביטולים';
const COLS = ['מספר הזמנה', 'תאריך', 'סטטוס', 'מספר מעקב', 'לקוח', 'טלפון', 'אימייל', 'עיר', 'רחוב ובית', 'פרטי כתובת', 'מיקוד', 'פריטים', 'סה״כ ₪', 'לבדיקה', 'הערת לקוח', 'מספר הזמנה באליאקספרס', 'שפה', 'עדכון אחרון שנשלח', 'נתונים'];
const C = COLS.reduce((o, n, i) => { o[n] = i; return o; }, {});
const ST = { NEW: 'חדשה', PAID: 'שולמה', SHIPPED: 'נשלחה', DONE: 'הושלמה', CANCELLED: 'בוטלה' };

/** מריצים פעם אחת. אפשר להריץ שוב בלי למחוק נתונים. */
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  PropertiesService.getScriptProperties().setProperty('SS', ss.getId());
  sheet_(ss, SH_ORDERS, COLS);
  sheet_(ss, SH_CANCELS, ['מספר', 'תאריך', 'שם', 'טלפון', 'אימייל', 'מספר הזמנה', 'פירוט', 'טופל?']);
  const cat = sheet_(ss, SH_CATALOG, ['מזהה', 'שם מוצר', 'צבע', 'מחיר ₪', 'קישור לאליאקספרס', 'וריאציה אצל המוכר']);
  if (cat.getLastRow() < 2) cat.getRange(2, 1, CATALOG.length, 4).setValues(CATALOG);
  const orders = ss.getSheetByName(SH_ORDERS);
  const rule = SpreadsheetApp.newDataValidation().requireValueInList(Object.keys(ST).map(k => ST[k]), true).build();
  orders.getRange(2, C['סטטוס'] + 1, 999, 1).setDataValidation(rule);
  orders.getRange(2, C['מספר מעקב'] + 1, 999, 1).setNumberFormat('@');
  orders.hideColumns(C['שפה'] + 1, 3);
  ScriptApp.getProjectTriggers().forEach(t => { if (t.getHandlerFunction() === 'onSheetEdit') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('onSheetEdit').forSpreadsheet(ss).onEdit().create();
  mail_(OWNER_EMAIL, 'M&N – מערכת המיילים מחוברת', 'he', 'המערכת מחוברת', '<p>מעכשיו כל הזמנה מהאתר תגיע לכאן.</p>');
}
function sheet_(ss, name, head) {
  let s = ss.getSheetByName(name);
  if (!s) { s = ss.insertSheet(name); s.setRightToLeft(true); }
  s.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold');
  s.setFrozenRows(1);
  return s;
}
/** תפריט M&N בגיליון */
function onOpen() { SpreadsheetApp.getUi().createMenu('M&N').addItem('סנכרון קטלוג מהאתר', 'syncCatalog').addToUi(); }
/** מעדכן שמות, צבעים ומחירים לפי products.js שבאתר. קישורי הספק שמילאתם נשמרים. */
function syncCatalog() {
  const say = m => SpreadsheetApp.getActiveSpreadsheet().toast(m, 'M&N', 15);
  if (!/^https:\/\//.test(SITE_URL)) return say('צריך למלא את SITE_URL בקוד, עם https.');
  let rows;
  try {
    const txt = UrlFetchApp.fetch(SITE_URL.replace(/\/?$/, '/') + 'products.js?t=' + Date.now()).getContentText('UTF-8');
    rows = catalogRows_(JSON.parse(txt.slice(txt.indexOf('['), txt.lastIndexOf('];') + 1)));
  } catch (err) { console.error(err); return say('לא הצלחתי לקרוא את products.js מהאתר. הקטלוג לא השתנה.'); }
  if (!rows.length) return say('לא נמצאו מוצרים. הקטלוג לא השתנה.');
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const s = ss_().getSheetByName(SH_CATALOG), old = catalog_(), key = (id, c) => id + '|' + c;
    const was = old.reduce((o, r) => { o[key(r.id, r.color)] = r; return o; }, {}), seen = {};
    const out = rows.map(r => { const k = key(r[0], r[2]), w = was[k]; seen[k] = 1; return r.concat(w ? [w.url, w.variant] : ['', '']).map(cell_); });
    // מוצר שירד מהאתר נשאר רק אם מילאתם לו קישור, כדי לא לאבד אותו
    const kept = old.filter(r => !seen[key(r.id, r.color)] && r.url).map(r => [r.id, r.name, r.color, r.price, r.url, r.variant].map(cell_));
    const all = out.concat(kept);
    while (all.length < old.length) all.push(['', '', '', '', '', '']);
    s.getRange(2, 1, all.length, 6).setValues(all);
    say(rows.length + ' שורות סונכרנו מהאתר' + (kept.length ? ', ' + kept.length + ' שירדו מהאתר נשמרו בסוף' : '') + '.');
  } finally { lock.releaseLock(); }
}
const catalogRows_ = list => list.reduce((a, p) => a.concat(((p.colors && p.colors.length) ? p.colors : [{ he: p.color }]).map(c => [txt_(p.id, 60), txt_(p.name, 90), txt_(c.he, 60), Number(p.price)])), []).filter(r => r[0] && r[3] > 0);
const ss_ = () => SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SS'));

/* ---------- בקשות מהאתר ---------- */
function doGet() { return json_({ ok: true, service: 'M&N' }); }
function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) || '';
    if (!raw || raw.length > 20000) return json_({ ok: false, error: 'bad_request' });
    const d = JSON.parse(raw);
    if (d.website) return json_({ ok: false, error: 'bad_request' }); // שדה מלכודת לבוטים
    if (d.action === 'order') return json_(order_(d));
    if (d.action === 'cancel') return json_(cancel_(d));
    if (d.action === 'track') return json_(track_(d));
    return json_({ ok: false, error: 'bad_request' });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'server' });
  }
}
const json_ = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
// מנקה קלט: בלי תגיות, בלי קישורים, באורך מוגבל
const txt_ = (v, n) => String(v == null ? '' : v).replace(/[<>\u0000-\u001f]/g, ' ').replace(/https?:\/\/|www\./gi, '').trim().slice(0, n || 80);
// מונע הרצת נוסחאות בגיליון
const cell_ = v => (typeof v === 'string' && /^[=+\-@]/.test(v)) ? "'" + v : v;
const esc_ = s => String(s == null ? '' : s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const okEmail_ = v => /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(v) && v.length < 120;
const money_ = n => '₪' + (Math.round(Number(n) * 100) / 100).toFixed(2);
function limit_(key, max) {
  const c = CacheService.getScriptCache(), k = 'rl_' + key, n = Number(c.get(k) || 0) + 1;
  c.put(k, String(n), 3600);
  return n <= max;
}

function order_(d) {
  const o = { first: txt_(d.first, 40), last: txt_(d.last, 40), phone: txt_(d.phone, 20), email: txt_(d.email, 120).toLowerCase(), city: txt_(d.city, 60), street: txt_(d.street, 80), house: txt_(d.house, 12), entrance: txt_(d.entrance, 12), floor: txt_(d.floor, 12), apt: txt_(d.apt, 12), zip: txt_(d.zip, 12), note: txt_(d.note, 300), lang: d.lang === 'en' ? 'en' : 'he' };
  const reqId = txt_(d.reqId, 60);
  if (!o.first || !o.last || !o.city || !o.street || !o.house || !reqId || !okEmail_(o.email) || !/^(0|\+?972)[\d\- ]{8,13}$/.test(o.phone)) return { ok: false, error: 'invalid' };
  if (!Array.isArray(d.items) || !d.items.length || d.items.length > 30) return { ok: false, error: 'invalid' };

  const cache = CacheService.getScriptCache(), lock = LockService.getScriptLock();
  lock.waitLock(20000);
  let id, items, total, flags;
  try {
    const prev = cache.get('rq_' + reqId); // לחיצה כפולה לא יוצרת הזמנה כפולה
    if (prev) return JSON.parse(prev);
    if (!limit_('o_' + o.email, 6) || !limit_('all', 60)) return { ok: false, error: 'busy' };
    const cat = catalog_();
    flags = [];
    items = d.items.map(it => {
      const pid = txt_(it.id, 60), color = txt_(it.color, 60), qty = Math.min(20, Math.max(1, Math.floor(Number(it.qty)) || 1));
      const row = cat.find(r => r.id === pid && r.color === color) || cat.find(r => r.id === pid);
      const sent = Number(it.price) || 0;
      if (!row) flags.push('מוצר לא בקטלוג: ' + pid);
      else if (Math.abs(row.price - sent) > 0.01) flags.push('מחיר שונה בקטלוג: ' + row.name);
      return { id: pid, name: row ? row.name : txt_(it.name, 90), color: color, size: txt_(it.size, 30), qty: qty, price: row ? row.price : sent };
    });
    total = Math.round(items.reduce((s, i) => s + i.price * i.qty, 0) * 100) / 100;
    id = 'MN-' + Utilities.getUuid().replace(/-/g, '').slice(0, 8).toUpperCase();
    const r = COLS.map(() => '');
    const set = (k, v) => { r[C[k]] = cell_(v); };
    set('מספר הזמנה', id); set('תאריך', new Date()); set('סטטוס', ST.NEW);
    set('לקוח', o.first + ' ' + o.last); set('טלפון', "'" + o.phone); set('אימייל', o.email);
    set('עיר', o.city); set('רחוב ובית', o.street + ' ' + o.house); set('פרטי כתובת', extra_(o)); set('מיקוד', o.zip ? "'" + o.zip : '');
    set('פריטים', items.map(line_).join('\n')); set('סה״כ ₪', total); set('לבדיקה', flags.join(' | ')); set('הערת לקוח', o.note);
    set('שפה', o.lang); set('נתונים', JSON.stringify(items));
    ss_().getSheetByName(SH_ORDERS).appendRow(r);
    SpreadsheetApp.flush();
    cache.put('rq_' + reqId, JSON.stringify({ ok: true, id: id, total: total, mailed: true }), 21600);
  } finally { lock.releaseLock(); }

  const addr = o.street + ' ' + o.house + ', ' + o.city + (extra_(o) ? ', ' + extra_(o) : '') + (o.zip ? ', מיקוד ' + o.zip : '');
  safeMail_(OWNER_EMAIL, `הזמנה חדשה ${id} – ${money_(total)}`, 'he', 'הזמנה חדשה באתר',
    (flags.length ? `<p style="background:#fff3cd;padding:10px;border-radius:6px"><b>לבדיקה לפני אישור:</b> ${esc_(flags.join(' | '))}</p>` : '') +
    info_([['מספר הזמנה', id], ['לקוח', o.first + ' ' + o.last], ['טלפון', o.phone], ['אימייל', o.email], ['כתובת', addr], ['הערה', o.note]]) + table_(items, total, 'he') +
    `<p>אחרי שהלקוח שילם, משנים בגיליון את הסטטוס ל"${ST.PAID}". הלקוח יקבל עדכון, ואליכם יגיע מייל עם פרטי ההזמנה מהספק.</p>` + btn_(ss_().getUrl(), 'פתיחת הגיליון'), o.email);
  const en = o.lang === 'en';
  const mailed = safeMail_(o.email, en ? `We received your order ${id}` : `קיבלנו את ההזמנה שלך ${id}`, o.lang, en ? `Thanks, ${o.first}!` : `תודה, ${o.first}!`,
    (en ? '<p>We received your order. We will contact you to arrange payment, and email you again when it ships.</p>' : '<p>קיבלנו את ההזמנה. ניצור איתך קשר לתיאום התשלום, ונעדכן במייל כשהחבילה יוצאת לדרך.</p>') +
    info_(en ? [['Order number', id], ['Address', addr]] : [['מספר הזמנה', id], ['כתובת למשלוח', addr]]) + table_(items, total, o.lang) + terms_(o.lang) + trackBtn_(id, o.lang), OWNER_EMAIL);
  const res = { ok: true, id: id, total: total, mailed: mailed };
  cache.put('rq_' + reqId, JSON.stringify(res), 21600);
  return res;
}
const extra_ = o => [o.entrance && 'כניסה ' + o.entrance, o.floor && 'קומה ' + o.floor, o.apt && 'דירה ' + o.apt].filter(Boolean).join(', ');
const line_ = i => `${i.name} | ${i.color} | ${i.size} | ×${i.qty}`;
function catalog_() {
  const s = ss_().getSheetByName(SH_CATALOG), n = s.getLastRow() - 1;
  return n < 1 ? [] : s.getRange(2, 1, n, 6).getValues().map(r => ({ id: String(r[0]), name: String(r[1]), color: String(r[2]), price: Number(r[3]), url: String(r[4]), variant: String(r[5]) }));
}

function cancel_(d) {
  const x = { name: txt_(d.name, 80), phone: txt_(d.phone, 20), email: txt_(d.email, 120).toLowerCase(), order: txt_(d.order, 20), reason: txt_(d.reason, 500) };
  if (!x.name || !x.phone || (x.email && !okEmail_(x.email))) return { ok: false, error: 'invalid' };
  if (!limit_('c_' + x.phone, 5) || (x.email && !limit_('ce_' + x.email, 3)) || !limit_('call', 15)) return { ok: false, error: 'busy' };
  const id = 'CN-' + Utilities.getUuid().slice(0, 6).toUpperCase();
  ss_().getSheetByName(SH_CANCELS).appendRow([id, new Date(), x.name, "'" + x.phone, x.email, x.order, x.reason, ''].map(cell_));
  safeMail_(OWNER_EMAIL, `בקשת ביטול ${id}` + (x.order ? ` להזמנה ${x.order}` : ''), 'he', 'בקשת ביטול עסקה', info_([['מספר בקשה', id], ['שם', x.name], ['טלפון', x.phone], ['אימייל', x.email], ['מספר הזמנה', x.order], ['פירוט', x.reason]]), x.email);
  const en = d.lang === 'en';
  if (x.email) safeMail_(x.email, en ? `Cancellation request ${id} received` : `בקשת הביטול ${id} התקבלה`, en ? 'en' : 'he', en ? 'We received your request' : 'קיבלנו את הבקשה שלך', en ? '<p>Your cancellation request was received. We will get back to you soon.</p>' : '<p>בקשת הביטול התקבלה. נחזור אליך בהקדם.</p>', OWNER_EMAIL);
  return { ok: true, id: id };
}

function track_(d) {
  const id = txt_(d.id, 20).toUpperCase(), email = txt_(d.email, 120).toLowerCase();
  if (!limit_('t_' + email, 20) || !limit_('tall', 600)) return { ok: false, error: 'busy' };
  const s = ss_().getSheetByName(SH_ORDERS), n = s.getLastRow() - 1;
  const r = n < 1 ? null : s.getRange(2, 1, n, COLS.length).getValues().find(v => v[C['מספר הזמנה']] === id && String(v[C['אימייל']]).toLowerCase() === email);
  if (!r) return { ok: false, error: 'not_found' };
  const key = Object.keys(ST).find(k => ST[k] === r[C['סטטוס']]) || 'NEW', no = String(r[C['מספר מעקב']] || '');
  return { ok: true, id: id, status: key, tracking: no, trackUrl: no ? trackUrl_(no) : '' };
}
const trackUrl_ = no => 'https://t.17track.net/en#nums=' + encodeURIComponent(no);

/* ---------- עדכונים מתוך הגיליון ---------- */
function onSheetEdit(e) {
  const s = e.range.getSheet();
  if (s.getName() !== SH_ORDERS) return;
  const c1 = e.range.getColumn(), c2 = c1 + e.range.getNumColumns() - 1, has = k => C[k] + 1 >= c1 && C[k] + 1 <= c2;
  if (!has('סטטוס') && !has('מספר מעקב')) return;
  for (let i = 0; i < e.range.getNumRows(); i++) if (e.range.getRow() + i > 1) notify_(s, e.range.getRow() + i, has('מספר מעקב'));
}
function notify_(s, row, trackingEdited) {
  const v = s.getRange(row, 1, 1, COLS.length).getValues()[0], id = v[C['מספר הזמנה']], no = String(v[C['מספר מעקב']] || '').trim();
  if (!id) return;
  let st = v[C['סטטוס']];
  if (trackingEdited && no && (st === ST.NEW || st === ST.PAID)) { st = ST.SHIPPED; s.getRange(row, C['סטטוס'] + 1).setValue(st); }
  const mark = st === ST.SHIPPED ? st + '|' + no : st, last = C['עדכון אחרון שנשלח'];
  if (st === ST.NEW || v[last] === mark) return; // לא שולחים את אותו עדכון פעמיים
  const lang = v[C['שפה']] === 'en' ? 'en' : 'he', en = lang === 'en';
  const M = {
    [ST.PAID]: en ? ['Payment confirmed', 'Your payment was received and we are preparing your order.'] : ['התשלום התקבל', 'התשלום התקבל ואנחנו מכינים את ההזמנה שלך.'],
    [ST.SHIPPED]: en ? ['Your order is on its way', 'Your order has shipped.'] : ['ההזמנה בדרך אליך', 'ההזמנה שלך נשלחה.'],
    [ST.DONE]: en ? ['Order completed', 'Your order is complete. Thanks for shopping with M&N!'] : ['ההזמנה הושלמה', 'ההזמנה הושלמה. תודה שקנית ב־M&N!'],
    [ST.CANCELLED]: en ? ['Order cancelled', 'Your order was cancelled. Questions? Just reply to this email.'] : ['ההזמנה בוטלה', 'ההזמנה שלך בוטלה. יש שאלות? אפשר להשיב למייל הזה.']
  }[st];
  if (!M) return;
  const sent = safeMail_(v[C['אימייל']], `${M[0]} – ${id}`, lang, M[0], `<p>${esc_(M[1])}</p>` + info_([[en ? 'Order number' : 'מספר הזמנה', id], [en ? 'Tracking number' : 'מספר מעקב', st === ST.SHIPPED ? no : '']]) +
    (st === ST.SHIPPED && no ? btn_(trackUrl_(no), en ? 'Track package' : 'מעקב אחרי החבילה') : '') + (st === ST.CANCELLED ? '' : trackBtn_(id, lang)), OWNER_EMAIL);
  if (sent) s.getRange(row, last + 1).setValue(mark);
  else SpreadsheetApp.getActiveSpreadsheet().toast('המייל ללקוח לא נשלח. ייתכן שנגמרה המכסה היומית.', String(id), 10);
  if (st === ST.PAID && sent) supplierMail_(v);
}
/** מייל לבעל החנות עם כל מה שצריך כדי להזמין מאליאקספרס */
function supplierMail_(v) {
  const cat = catalog_(), items = JSON.parse(v[C['נתונים']] || '[]');
  const rows = items.map(i => {
    const r = cat.find(x => x.id === i.id && x.color === i.color);
    const link = r && /^https:\/\/([a-z]+\.)*aliexpress\.(com|us)\//i.test(r.url) ? btn_(r.url, 'פתיחת המוצר באליאקספרס') : '<p style="color:#a3002b">חסר קישור לאליאקספרס בלשונית "קטלוג"</p>';
    return `<div style="border:1px solid #ddd;border-radius:6px;padding:12px;margin:10px 0"><b>${esc_(i.name)}</b><br>צבע: ${esc_(i.color)} | מידה: ${esc_(i.size)} | כמות: <b>${i.qty}</b>${r && r.variant ? '<br>וריאציה אצל המוכר: ' + esc_(r.variant) : ''}${link}</div>`;
  }).join('');
  safeMail_(OWNER_EMAIL, `להזמין מהספק: ${v[C['מספר הזמנה']]}`, 'he', 'להזמין מאליאקספרס', rows + info_([['שם הנמען', v[C['לקוח']]], ['טלפון', v[C['טלפון']]], ['עיר', v[C['עיר']]], ['רחוב ובית', v[C['רחוב ובית']]], ['פרטי כתובת', v[C['פרטי כתובת']]], ['מיקוד', v[C['מיקוד']]]]) +
    '<p>כשהמוכר נותן מספר מעקב, מדביקים אותו בגיליון בעמודה "מספר מעקב", והלקוח יקבל אותו במייל.</p>' + btn_(ss_().getUrl(), 'פתיחת הגיליון'));
}

/* ---------- עיצוב ושליחה ---------- */
const info_ = rows => '<table style="width:100%;border-collapse:collapse;margin:12px 0">' + rows.filter(r => r[1]).map(r => `<tr><td style="padding:5px 0;color:#776d71;width:120px;vertical-align:top">${esc_(r[0])}</td><td style="padding:5px 0;font-weight:bold">${esc_(r[1])}</td></tr>`).join('') + '</table>';
const table_ = (items, total, lang) => '<table style="width:100%;border-collapse:collapse;margin:16px 0">' + items.map(i => `<tr><td style="padding:10px 0;border-top:1px solid #e4e0e1"><b>${esc_(i.name)}</b><br><span style="color:#776d71;font-size:13px">${esc_(i.color)} | ${esc_(i.size)} | ×${i.qty}</span></td><td style="padding:10px 0;border-top:1px solid #e4e0e1;text-align:end;white-space:nowrap">${money_(i.price * i.qty)}</td></tr>`).join('') + `<tr><td style="padding:12px 0;border-top:2px solid #141112"><b>${lang === 'en' ? 'Total' : 'סה״כ לתשלום'}</b></td><td style="padding:12px 0;border-top:2px solid #141112;text-align:end"><b>${money_(total)}</b></td></tr></table>`;
// מסמך פרטי העסקה שנשלח ללקוח
const terms_ = lang => lang === 'en'
  ? '<h3>Delivery and cancellation</h3><p>Delivery: up to 21 days from order and payment confirmation.</p><p>You may cancel until 14 days after you receive the item or this document, whichever is later, by replying to this email or with the "Cancel Order" button on the site. Seniors, people with disabilities and new immigrants may have up to 4 months under the law.</p><p>Change of mind: return the item unused at your expense. A fee of 5% or ₪100, whichever is lower, may apply. Faulty, not as described or late: full refund with no fee. Refunds are made within 14 days of your notice.</p>'
  : '<h3>אספקה וביטול</h3><p>אספקה: עד 21 יום מאישור ההזמנה והתשלום.</p><p>אפשר לבטל עד 14 ימים מקבלת הפריט או מקבלת המסמך הזה, לפי המאוחר, בתשובה למייל הזה או בכפתור "ביטול עסקה" באתר. אזרחים ותיקים, אנשים עם מוגבלות ועולים חדשים עשויים להיות זכאים לעד 4 חודשים לפי החוק.</p><p>חרטה: מחזירים את הפריט בלי סימני שימוש ועל חשבונכם. ייתכנו דמי ביטול של 5% או 100 ₪, הנמוך מביניהם. פגם, אי־התאמה או איחור: החזר מלא בלי דמי ביטול. ההחזר נעשה תוך 14 ימים מהודעת הביטול.</p>';
const biz_ = () => [BUSINESS.name, BUSINESS.id, BUSINESS.address, BUSINESS.phone].filter(Boolean).map(esc_).join(' | ');
const btn_ = (url, label) => `<p style="margin:16px 0"><a href="${esc_(url)}" style="background:#d99bb0;color:#0a0a0a;padding:12px 22px;border-radius:4px;text-decoration:none;font-weight:bold;display:inline-block">${esc_(label)}</a></p>`;
const trackBtn_ = (id, lang) => SITE_URL ? btn_(SITE_URL + '#track=' + id, lang === 'en' ? 'Order status' : 'בדיקת סטטוס ההזמנה') : '';
function mail_(to, subject, lang, title, body, replyTo) {
  const en = lang === 'en';
  const html = `<div dir="${en ? 'ltr' : 'rtl'}" style="background:#f3f0f1;padding:20px 10px;font-family:Arial,sans-serif;color:#141112;font-size:15px;line-height:1.6"><div style="max-width:560px;margin:auto;background:#fff;border-radius:8px;overflow:hidden"><div style="background:#0a0a0a;color:#fff;text-align:center;padding:20px;font-size:26px;font-weight:900" dir="ltr">M<span style="color:#d99bb0">&amp;</span>N</div><div style="padding:24px"><h2 style="margin:0 0 12px">${esc_(title)}</h2>${body}</div><div style="padding:16px 24px;background:#faf9f8;color:#776d71;font-size:12px">M&amp;N | ${esc_(OWNER_EMAIL)}${biz_() ? '<br>' + biz_() : ''}</div></div></div>`;
  const plain = title + '\n\n' + body.replace(/<a href="([^"]+)"[^>]*>([^<]*)<\/a>/g, '$2: $1').replace(/<\/(p|tr|div)>|<br>/g, '\n').replace(/<[^>]+>/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
  const o = { to: to, subject: subject, htmlBody: html, body: plain, name: 'M&N' };
  if (replyTo) o.replyTo = replyTo;
  MailApp.sendEmail(o);
}
function safeMail_() { try { mail_.apply(null, arguments); return true; } catch (err) { console.error(err); return false; } }

/* קטלוג התחלתי – setup() מעתיק אותו ללשונית "קטלוג" */
const CATALOG = [
  ["wt-paazomu-main","שעון PAAZOMU מתומן מפלדת אל-חלד","שחור מלא",229.9],
  ["wt-paazomu-main","שעון PAAZOMU מתומן מפלדת אל-חלד","רוז גולד / לוח שחור",229.9],
  ["wt-paazomu-main","שעון PAAZOMU מתומן מפלדת אל-חלד","רוז גולד / לוח לבן",229.9],
  ["wt-paazomu-main","שעון PAAZOMU מתומן מפלדת אל-חלד","רוז גולד / לוח כחול",229.9],
  ["wt-paazomu-main","שעון PAAZOMU מתומן מפלדת אל-חלד","כסוף / לוח שחור",229.9],
  ["wt-paazomu-main","שעון PAAZOMU מתומן מפלדת אל-חלד","כסוף / לוח לבן",229.9],
  ["wt-poedagar-square","שעון POEDAGAR מרובע","כסף / לוח לבן",169.9],
  ["wt-poedagar-square","שעון POEDAGAR מרובע","כסף / לוח ירוק",169.9],
  ["wt-poedagar-square","שעון POEDAGAR מרובע","כסף / לוח כחול",169.9],
  ["wt-poedagar-square","שעון POEDAGAR מרובע","כסף / לוח טורקיז-ירוק",169.9],
  ["wt-poedagar-square","שעון POEDAGAR מרובע","כסף / לוח שחור",169.9],
  ["wt-poedagar-square","שעון POEDAGAR מרובע","זהב אדום / לוח לבן",169.9],
  ["wt-poedagar-square","שעון POEDAGAR מרובע","זהב אדום / לוח שחור",169.9],
  ["wt-longlux-skeleton","שעון שלד אוטומטי LONGLUX 40 מ״מ","כסף / כחול",229.9],
  ["wt-longlux-skeleton","שעון שלד אוטומטי LONGLUX 40 מ״מ","זהב / לבן",229.9],
  ["wt-longlux-skeleton","שעון שלד אוטומטי LONGLUX 40 מ״מ","זהב מלא",229.9],
  ["wt-longlux-skeleton","שעון שלד אוטומטי LONGLUX 40 מ״מ","זהב / שחור",229.9],
  ["wt-longlux-skeleton","שעון שלד אוטומטי LONGLUX 40 מ״מ","שחור מלא",229.9],
  ["wt-longlux-iced","שעון שלד משובץ LONGLUX 8057ZK","זהב מלא",269.9],
  ["wt-longlux-iced","שעון שלד משובץ LONGLUX 8057ZK","כסף–זהב / שחור",269.9],
  ["wt-longlux-iced","שעון שלד משובץ LONGLUX 8057ZK","כסף–זהב / לבן",269.9],
  ["wt-matte-duo","סט 2 שעוני קוורץ מתומנים מט (שחור + לבן)","שחור מט + לבן מט",169.9],
  ["hat-na-wings","כובע NA סגור מאחורה – מצחייה שטוחה","שחור",129.9],
  ["hat-na-wings","כובע NA סגור מאחורה – מצחייה שטוחה","קאמו (הסוואה)",129.9],
  ["hat-na-wings","כובע NA סגור מאחורה – מצחייה שטוחה","כחול נייבי",129.9],
  ["hat-reaper-crew","כובע REAPER CREW רקום","שחור",129.9],
  ["hat-plain-closed","כובע בייסבול חלק סגור מאחורה (57-58CM)","שחור חלק",99.9],
  ["hat-asher-distressed","כובע קרוע Asher / LoL עם סיכות ביטחון","לבן",119.9],
  ["hat-asher-distressed","כובע קרוע Asher / LoL עם סיכות ביטחון","ירוק מרווה",119.9],
  ["hat-asher-distressed","כובע קרוע Asher / LoL עם סיכות ביטחון","בז׳ / חאקי",119.9],
  ["hat-star-trucker","כובע רשת טראקר כוכבים וספינה","שחור",119.9],
  ["hat-star-trucker","כובע רשת טראקר כוכבים וספינה","אפור",119.9],
  ["jw-flame-necklace","שרשרת להבה משובצת זירקונים","זהב ורוד",129.9],
  ["jw-flame-necklace","שרשרת להבה משובצת זירקונים","זהב",129.9],
  ["jw-flame-necklace","שרשרת להבה משובצת זירקונים","כסף",129.9],
  ["jw-hamsa-necklace","שרשרת חמסה משובצת זירקונים","כסף",129.9],
  ["jw-hamsa-necklace","שרשרת חמסה משובצת זירקונים","זהב",129.9],
  ["jw-hamsa-necklace","שרשרת חמסה משובצת זירקונים","זהב ורוד",129.9],
  ["jw-chai-necklace","שרשרת ״חי״ משובצת זירקונים","זהב",129.9],
  ["jw-chai-necklace","שרשרת ״חי״ משובצת זירקונים","כסף",129.9],
  ["jw-chai-necklace","שרשרת ״חי״ משובצת זירקונים","זהב ורוד",129.9],
  ["wt-tomi-giftbox","שעון עסקים TOMI מפלדת אל-חלד","שחור מלא",349.9],
  ["wt-tomi-giftbox","שעון עסקים TOMI מפלדת אל-חלד","כסף / זהב",349.9],
  ["wt-tomi-giftbox","שעון עסקים TOMI מפלדת אל-חלד","כסף / כחול",349.9],
  ["wt-tomi-giftbox","שעון עסקים TOMI מפלדת אל-חלד","שחור / זהב ורוד",349.9],
  ["wt-tomi-giftbox","שעון עסקים TOMI מפלדת אל-חלד","זהב מלא",349.9],
  ["wt-sport-skeleton","שעון שלד ספורטיבי (רצועת סיליקון)","שחור מלא",189.9],
  ["wt-sport-skeleton","שעון שלד ספורטיבי (רצועת סיליקון)","זהב ורוד / שחור",189.9],
  ["wt-poedagar-893-chrono","שעון כרונוגרף POEDAGAR 893 (רצועת סיליקון)","כסף / כחול",199.9],
  ["wt-poedagar-893-chrono","שעון כרונוגרף POEDAGAR 893 (רצועת סיליקון)","שחור / זהב",199.9],
  ["wt-poedagar-893-chrono","שעון כרונוגרף POEDAGAR 893 (רצועת סיליקון)","זהב / ירוק",199.9],
  ["wt-poedagar-893-chrono","שעון כרונוגרף POEDAGAR 893 (רצועת סיליקון)","כסף / לבן",199.9],
  ["wt-poedagar-leather","שעון POEDAGAR קלאסי (רצועת עור)","כסף / כחול",179.9],
  ["wt-poedagar-leather","שעון POEDAGAR קלאסי (רצועת עור)","כסף / ירוק",179.9],
  ["wt-poedagar-leather","שעון POEDAGAR קלאסי (רצועת עור)","זהב ורוד / שחור",179.9],
  ["hat-flame-kippah","כיפה להבה בסטייל","שחור",49.9],
  ["hat-flame-kippah","כיפה להבה בסטייל","לבן",49.9],
  ["hat-flame-kippah","כיפה להבה בסטייל","אפור",49.9],
  ["hat-flame-kippah","כיפה להבה בסטייל","תכלת / כחול מעושן",49.9],
  ["hat-flame-kippah","כיפה להבה בסטייל","סגול",49.9],
  ["hat-flame-kippah","כיפה להבה בסטייל","צהוב / זהב",49.9],
  ["jw-cuban-chain","שרשרת קובנית מיאמי משובצת 14 מ״מ","זהב",119.9],
  ["jw-cuban-chain","שרשרת קובנית מיאמי משובצת 14 מ״מ","כסף (קלאסי)",119.9],
  ["jw-cuban-chain","שרשרת קובנית מיאמי משובצת 14 מ״מ","כסף (סוגר מרובע)",119.9],
  ["jw-cuban-bracelet","צמיד קובני מיאמי משובץ","כסף",99.9],
  ["jw-cuban-bracelet","צמיד קובני מיאמי משובץ","זהב",99.9],
  ["jw-cuban-set","סט קובני מיאמי (שרשרת + צמיד)","זהב (שרשרת + צמיד)",199.9],
  ["jw-cuban-set","סט קובני מיאמי (שרשרת + צמיד)","כסף (שרשרת + צמיד)",199.9],
  ["jw-tennis-necklace","שרשרת טניס משובצת 20 אינץ׳","זהב",169.9],
  ["jw-tennis-necklace","שרשרת טניס משובצת 20 אינץ׳","כסף",169.9],
  ["jw-tennis-bracelet","צמיד טניס 4 מ״מ משובץ זירקון","כסף / לבן",119.9],
  ["jw-tennis-bracelet","צמיד טניס 4 מ״מ משובץ זירקון","זהב",119.9],
  ["jw-tennis-bracelet","צמיד טניס 4 מ״מ משובץ זירקון","שחור",119.9],
  ["jw-tennis-bracelet","צמיד טניס 4 מ״מ משובץ זירקון","אדום",119.9],
  ["jw-tennis-bracelet","צמיד טניס 4 מ״מ משובץ זירקון","תכלת",119.9],
  ["jw-tennis-bracelet","צמיד טניס 4 מ״מ משובץ זירקון","ירוק",119.9],
  ["jw-tennis-bracelet","צמיד טניס 4 מ״מ משובץ זירקון","כחול כהה",119.9],
  ["jw-tennis-bracelet","צמיד טניס 4 מ״מ משובץ זירקון","ורוד",119.9],
  ["jw-tennis-set","סט טניס (שרשרת + צמיד)","זהב (שרשרת + צמיד)",249.9],
  ["jw-tennis-set","סט טניס (שרשרת + צמיד)","כסף (שרשרת + צמיד)",249.9],
  ["jw-round-chain","שרשרת עגולה מפלדת אל-חלד","כסף (2 מ״מ / 3 מ״מ)",69.9],
  ["jw-round-chain","שרשרת עגולה מפלדת אל-חלד","זהב (2 מ״מ / 3 מ״מ)",69.9],
  ["jw-snake-bracelet","צמיד נחש אלגנטי (17 ס״מ)","כסוף",59.9],
  ["jw-clover-tennis-bracelet","צמיד טניס תלתן משובץ TOPGRILLZ","כסף / שחור",149.9]
];
