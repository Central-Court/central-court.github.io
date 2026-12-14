/* Equilibrio · Reformer & Pilates Studio — dati condivisi tra sito e gestionale (demo Central Court).
   I dati restano nel browser di chi prova la demo (localStorage). */
(function () {
  var K = 'eq_pilates_demo_v1';
  var ORE_MATTINA = ['09:00', '10:00', '11:00'];
  var ORE_POMERIGGIO = ['15:00', '16:00', '17:00', '18:00'];
  var TIPI = {
    reformer: { nome: 'Reformer', sala: 'Sala Reformer', cap: 6, durata: 50, sigla: 'R' },
    pilates: { nome: 'Pilates Matwork', sala: 'Sala Pilates', cap: 10, durata: 50, sigla: 'P' }
  };
  var ISTRUTTORI = ['Chiara Esposito', 'Martina Russo', 'Sara De Luca'];
  var LIVELLI = {
    reformer: { '09:00': 'Base', '10:00': 'Intermedio', '11:00': 'Avanzato', '15:00': 'Base', '16:00': 'Intermedio', '17:00': 'Avanzato', '18:00': 'Tutti i livelli' },
    pilates: { '09:00': 'Posturale', '10:00': 'Tutti i livelli', '11:00': 'Dolce', '15:00': 'Posturale', '16:00': 'Tutti i livelli', '17:00': 'Intermedio', '18:00': 'Tutti i livelli' }
  };
  var GIORNI = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
  var GIORNI_BREVI = ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'];
  var MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
  var NOMI = ['Giulia', 'Francesca', 'Alessia', 'Valentina', 'Chiara', 'Federica', 'Roberta', 'Ilaria', 'Serena', 'Marta', 'Elena', 'Anna', 'Paola', 'Simona', 'Teresa', 'Raffaella', 'Lucia', 'Carmela', 'Rosa', 'Sofia', 'Noemi', 'Giorgia', 'Antonio', 'Luca', 'Marco', 'Davide'];
  var COGNOMI = ['Esposito', 'Russo', 'Ferrara', 'Romano', 'Annunziata', 'Sorrentino', 'Cirillo', 'Vitale', 'Califano', 'Ruggiero', 'Grimaldi', 'Senatore', 'Pagano', 'Iovino', 'Della Monica', 'Amato', 'Coppola', 'Napoli', 'Alfano', 'Siano'];

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function ds(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parse(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2], 12); }
  function oggi() { return ds(new Date()); }
  function addDays(s, n) { var d = parse(s); d.setDate(d.getDate() + n); return ds(d); }
  function dow(s) { return parse(s).getDay(); }
  function fmtData(s, breve) {
    var d = parse(s);
    return breve ? GIORNI_BREVI[d.getDay()] + ' ' + d.getDate() + ' ' + MESI[d.getMonth()].slice(0, 3)
      : GIORNI[d.getDay()] + ' ' + d.getDate() + ' ' + MESI[d.getMonth()];
  }
  function passata(data, ora) {
    var p = ora.split(':'), d = parse(data); d.setHours(+p[0], +p[1], 0, 0);
    return d.getTime() < Date.now();
  }
  function oraFine(ora, min) { var p = ora.split(':'), m = +p[0] * 60 + +p[1] + min; return pad(Math.floor(m / 60)) + ':' + pad(m % 60); }

  function templateBase() {
    var t = [], i = 0;
    for (var g = 1; g <= 6; g++) {
      var ore = g === 6 ? ORE_MATTINA : ORE_MATTINA.concat(ORE_POMERIGGIO);
      ore.forEach(function (ora) {
        ['reformer', 'pilates'].forEach(function (tipo) {
          t.push({ id: g + '-' + ora + '-' + tipo, giorno: g, ora: ora, tipo: tipo, cap: TIPI[tipo].cap,
            istr: ISTRUTTORI[(i++) % 3], livello: LIVELLI[tipo][ora], attiva: true });
        });
      });
    }
    return t;
  }
  function statoBase() {
    return {
      v: 1, template: templateBase(), pren: [], seeded: {}, chiuse: {}, seq: 1,
      studio: { nome: 'Equilibrio', sottotitolo: 'Reformer & Pilates Studio', indirizzo: 'Via Pendino 17', citta: '84010 San Marzano sul Sarno (SA)', telefono: '379 320 2704', whatsapp: '393793202704' }
    };
  }
  function load() {
    var st = null;
    try { st = JSON.parse(localStorage.getItem(K)); } catch (e) {}
    if (!st || st.v !== 1) st = statoBase();
    return st;
  }
  function save(st) { try { localStorage.setItem(K, JSON.stringify(st)); } catch (e) {} }
  function reset() { try { localStorage.removeItem(K); } catch (e) {} return load(); }

  function rng(seed) {
    var h = 2166136261; for (var i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function () { h += 0x6D2B79F5; var t = h; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  function tel(r) { return '3' + (Math.floor(r() * 4) + 3) + Math.floor(r() * 10) + ' ' + Math.floor(1000000 + r() * 8999999); }

  // Riempie con prenotazioni di esempio i giorni da 7 giorni fa a 13 giorni avanti (una sola volta per giorno).
  function ensureSeed(st, data) {
    if (st.seeded[data]) return false;
    var diff = Math.round((parse(data) - parse(oggi())) / 864e5);
    if (diff < -7 || diff > 13) return false;
    var r = rng('eq' + data), g = dow(data);
    var vicino = diff <= 2 ? 1 : diff <= 6 ? 0.75 : 0.45; // più si va avanti, meno prenotazioni
    st.template.forEach(function (t) {
      if (t.giorno !== g || !t.attiva) return;
      var n = Math.min(t.cap, Math.floor(t.cap * vicino * (0.3 + r() * 0.85)));
      for (var k = 0; k < n; k++) {
        st.pren.push({ id: st.seq++, data: data, cid: t.id, nome: NOMI[Math.floor(r() * NOMI.length)] + ' ' + COGNOMI[Math.floor(r() * COGNOMI.length)],
          tel: tel(r), stato: 'confermata', presente: diff < 0 ? r() > 0.1 : false, origine: r() > 0.4 ? 'sito' : 'gestionale', ts: Math.min(Date.now() - Math.floor(r() * 36e6), parse(data).getTime() - Math.floor(r() * 7 * 864e5)), demo: true });
      }
    });
    st.seeded[data] = 1;
    return true;
  }

  function prenotati(st, data, cid) {
    var n = 0; st.pren.forEach(function (p) { if (p.data === data && p.cid === cid && p.stato !== 'annullata') n++; }); return n;
  }
  function classi(st, data) {
    var g = dow(data);
    return st.template.filter(function (t) { return t.giorno === g && t.attiva; }).map(function (t) {
      var n = prenotati(st, data, t.id), chiusa = !!st.chiuse[data + '|' + t.id];
      return { key: data + '|' + t.id, data: data, id: t.id, ora: t.ora, fine: oraFine(t.ora, TIPI[t.tipo].durata), tipo: t.tipo, nomeTipo: TIPI[t.tipo].nome,
        sala: TIPI[t.tipo].sala, cap: t.cap, istr: t.istr, livello: t.livello, prenotati: n, liberi: Math.max(0, t.cap - n), chiusa: chiusa, passata: passata(data, t.ora) };
    }).sort(function (a, b) { return a.ora < b.ora ? -1 : a.ora > b.ora ? 1 : a.tipo < b.tipo ? 1 : -1; });
  }
  function trovaTemplate(st, cid) { for (var i = 0; i < st.template.length; i++) if (st.template[i].id === cid) return st.template[i]; return null; }
  function normTel(t) { return String(t || '').replace(/\D/g, '').replace(/^39(?=3\d{8,9}$)/, ''); }

  function prenota(st, o) {
    var t = trovaTemplate(st, o.cid);
    if (!t || !t.attiva) return { ok: false, err: 'Questa classe non è disponibile.' };
    if (st.chiuse[o.data + '|' + o.cid]) return { ok: false, err: 'Questa classe è stata annullata dallo studio.' };
    if (passata(o.data, t.ora) && o.origine === 'sito') return { ok: false, err: 'La classe è già iniziata.' };
    var nome = String(o.nome || '').trim().replace(/\s+/g, ' ');
    if (nome.length < 3) return { ok: false, err: 'Scrivi nome e cognome.' };
    if (normTel(o.tel).length < 9) return { ok: false, err: 'Scrivi un numero di telefono valido.' };
    if (prenotati(st, o.data, o.cid) >= t.cap) return { ok: false, err: 'Mi dispiace, la classe è al completo.' };
    var doppia = st.pren.some(function (p) { return p.data === o.data && p.cid === o.cid && p.stato !== 'annullata' && normTel(p.tel) === normTel(o.tel); });
    if (doppia) return { ok: false, err: 'Risulta già una prenotazione con questo numero per questa classe.' };
    var p = { id: st.seq++, data: o.data, cid: o.cid, nome: nome, tel: String(o.tel).trim(), stato: 'confermata', presente: false, origine: o.origine || 'sito', ts: Date.now() };
    st.pren.push(p); save(st);
    return { ok: true, pren: p };
  }

  window.EQ = { K: K, TIPI: TIPI, ISTRUTTORI: ISTRUTTORI, ORE_MATTINA: ORE_MATTINA, ORE_POMERIGGIO: ORE_POMERIGGIO, GIORNI: GIORNI, GIORNI_BREVI: GIORNI_BREVI, MESI: MESI,
    load: load, save: save, reset: reset, oggi: oggi, addDays: addDays, dow: dow, fmtData: fmtData, passata: passata, ensureSeed: ensureSeed,
    classi: classi, prenotati: prenotati, prenota: prenota, trovaTemplate: trovaTemplate, normTel: normTel, oraFine: oraFine };
})();
