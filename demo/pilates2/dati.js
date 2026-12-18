/* Equilibrio · Reformer & Pilates Studio — dati condivisi tra sito e gestionale (demo Central Court).
   Tutto resta nel browser di chi prova la demo (localStorage). */
(function () {
  var K = 'eq_pilates2_demo_v1';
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
  var NOMI = ['Giulia', 'Francesca', 'Alessia', 'Valentina', 'Chiara', 'Federica', 'Roberta', 'Ilaria', 'Serena', 'Marta', 'Elena', 'Anna', 'Paola', 'Simona', 'Teresa', 'Raffaella', 'Lucia', 'Carmela', 'Rosa', 'Sofia', 'Noemi', 'Giorgia', 'Antonio', 'Luca', 'Marco', 'Davide', 'Emanuela', 'Daniela', 'Angela', 'Mariarosaria'];
  var COGNOMI = ['Esposito', 'Russo', 'Ferrara', 'Romano', 'Annunziata', 'Sorrentino', 'Cirillo', 'Vitale', 'Califano', 'Ruggiero', 'Grimaldi', 'Senatore', 'Pagano', 'Iovino', 'Della Monica', 'Amato', 'Coppola', 'Napoli', 'Alfano', 'Siano', 'Pepe', 'Cascone'];
  var LISTINO = [
    { id: 'L1', nome: 'Lezione singola Reformer', tipo: 'reformer', ingressi: 1, giorni: 30, prezzo: 25 },
    { id: 'L2', nome: 'Carnet 10 Reformer', tipo: 'reformer', ingressi: 10, giorni: 90, prezzo: 220 },
    { id: 'L3', nome: 'Lezione singola Pilates', tipo: 'pilates', ingressi: 1, giorni: 30, prezzo: 15 },
    { id: 'L4', nome: 'Carnet 10 Pilates', tipo: 'pilates', ingressi: 10, giorni: 90, prezzo: 130 },
    { id: 'L5', nome: 'Mensile Pilates illimitato', tipo: 'pilates', ingressi: 99, giorni: 30, prezzo: 75 },
    { id: 'L6', nome: 'Carnet 20 Open (Reformer e Pilates)', tipo: 'open', ingressi: 20, giorni: 120, prezzo: 380 }
  ];
  var QUOTA_TESSERA = 30;
  var MSG = {
    conferma: 'Ciao {nome}! Ti confermiamo la tua classe di {classe} di {giorno} alle {ora}. Ti aspettiamo da Equilibrio, in Via Flaminia 128. A presto!',
    promemoria: 'Ciao {nome}, ti ricordiamo la tua classe di {classe} di domani, {giorno}, alle {ora}. Se non puoi venire avvisaci, così liberiamo il posto. Grazie!',
    annullo: 'Ciao {nome}, la tua prenotazione per {classe} di {giorno} alle {ora} è stata annullata. Se vuoi, scegli un altro orario sul nostro sito.',
    attesa: 'Ciao {nome}! Si è liberato un posto nella classe di {classe} di {giorno} alle {ora}. Ti va di prenderlo? Rispondi a questo messaggio e te lo confermiamo.',
    tessera: 'Ciao {nome}, la tua tessera socio Equilibrio n. {tessera} scade il {scadenza}. Puoi rinnovarla in studio alla prossima lezione. Grazie!',
    certificato: 'Ciao {nome}, il tuo certificato medico scade il {scadenza}. Ricordati di portarci quello nuovo alla prossima lezione. Grazie!'
  };

  function pad(n, l) { n = String(n); while (n.length < (l || 2)) n = '0' + n; return n; }
  function ds(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parse(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2], 12); }
  function oggi() { return ds(new Date()); }
  function addDays(s, n) { var d = parse(s); d.setDate(d.getDate() + n); return ds(d); }
  function diffGiorni(a, b) { return Math.round((parse(b) - parse(a)) / 864e5); }
  function dow(s) { return parse(s).getDay(); }
  function fmtData(s, breve) {
    if (!s) return '—';
    var d = parse(s);
    return breve ? GIORNI_BREVI[d.getDay()] + ' ' + d.getDate() + ' ' + MESI[d.getMonth()].slice(0, 3)
      : GIORNI[d.getDay()] + ' ' + d.getDate() + ' ' + MESI[d.getMonth()];
  }
  function fmtDataCorta(s) { if (!s) return '—'; var p = s.split('-'); return p[2] + '/' + p[1] + '/' + p[0]; }
  function euro(n) { return '€ ' + Number(n || 0).toLocaleString('it-IT', { minimumFractionDigits: 0, maximumFractionDigits: 2 }); }
  function passata(data, ora) { var p = ora.split(':'), d = parse(data); d.setHours(+p[0], +p[1], 0, 0); return d.getTime() < Date.now(); }
  function oraFine(ora, min) { var p = ora.split(':'), m = +p[0] * 60 + +p[1] + min; return pad(Math.floor(m / 60)) + ':' + pad(m % 60); }
  function normTel(t) { return String(t || '').replace(/\D/g, '').replace(/^(00)?39(?=3\d{8,9}$)/, ''); }
  function rng(seed) {
    var h = 2166136261; for (var i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function () { h += 0x6D2B79F5; var t = h; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  function pick(r, a) { return a[Math.floor(r() * a.length)]; }
  function slug(s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z]/g, ''); }

  function templateBase() {
    var t = [], i = 0;
    for (var g = 1; g <= 6; g++) {
      var ore = g === 6 ? ORE_MATTINA : ORE_MATTINA.concat(ORE_POMERIGGIO);
      ore.forEach(function (ora) {
        ['reformer', 'pilates'].forEach(function (tipo) {
          t.push({ id: g + '-' + ora + '-' + tipo, giorno: g, ora: ora, tipo: tipo, cap: TIPI[tipo].cap, istr: ISTRUTTORI[(i++) % 3], livello: LIVELLI[tipo][ora], attiva: true });
        });
      });
    }
    return t;
  }

  function nuovoNumeroTessera(st) { st.seqTessera = (st.seqTessera || 0) + 1; return 'EQ-' + new Date().getFullYear() + '-' + pad(st.seqTessera, 4); }

  function creaCliente(st, o) {
    var c = { id: st.seq++, nome: String(o.nome || '').trim(), cognome: String(o.cognome || '').trim(), email: String(o.email || '').trim().toLowerCase(), tel: String(o.tel || '').trim(),
      nascita: o.nascita || '', indirizzo: o.indirizzo || '', cf: o.cf || '', note: o.note || '', creato: o.creato || oggi(), origine: o.origine || 'gestionale',
      tessera: { numero: nuovoNumeroTessera(st), emessa: o.emessa || oggi(), scadenza: o.scadenzaTessera || addDays(o.emessa || oggi(), 365), pagata: !!o.tesseraPagata },
      certificato: o.certificato || '', privacy: true };
    st.clienti.push(c);
    return c;
  }

  function seedClienti(st) {
    var r = rng('clienti-equilibrio'), oggiS = oggi(), usati = {};
    for (var i = 0; i < 92; i++) {
      var n, c, g = 0; do { n = pick(r, NOMI); c = pick(r, COGNOMI); g++; } while (usati[n + c] && g < 50); usati[n + c] = 1;
      var emessa = addDays(oggiS, -Math.floor(r() * 340) - 5);
      var cert = r() < 0.12 ? '' : addDays(oggiS, Math.floor(r() * 330) - 25);
      var cl = creaCliente(st, { nome: n, cognome: c, email: slug(n) + '.' + slug(c) + (r() > 0.5 ? '' : Math.floor(r() * 90 + 10)) + '@' + pick(r, ['gmail.com', 'libero.it', 'hotmail.it', 'icloud.com']),
        tel: '3' + pick(r, ['33', '34', '38', '39', '47', '66', '20', '28']) + ' ' + Math.floor(100 + r() * 899) + ' ' + Math.floor(1000 + r() * 8999),
        nascita: (1962 + Math.floor(r() * 40)) + '-' + pad(1 + Math.floor(r() * 12)) + '-' + pad(1 + Math.floor(r() * 28)),
        indirizzo: pick(r, ['Roma · Flaminio', 'Roma · Parioli', 'Roma · Prati', 'Roma · Trieste', 'Roma · Ponte Milvio', 'Roma · Salario', 'Roma · Monteverde']),
        emessa: emessa, tesseraPagata: true, certificato: cert, creato: emessa, origine: r() > 0.5 ? 'sito' : 'gestionale' });
      registraPagamento(st, { clienteId: cl.id, data: emessa, importo: QUOTA_TESSERA, metodo: pick(r, ['Contanti', 'Carta', 'Satispay']), tipo: 'quota', causale: 'Quota associativa annuale · tessera ' + cl.tessera.numero, demo: true });
      var l = pick(r, LISTINO.filter(function (x) { return x.ingressi > 1; }));
      var dal = addDays(oggiS, -Math.floor(r() * 50));
      vendiPacchetto(st, cl.id, l.id, dal, pick(r, ['Contanti', 'Carta', 'Satispay', 'Bonifico']), true);
    }
    // numerazione ricevute in ordine di data
    st.seqRicevuta = {};
    st.pagamenti.sort(function (x, y) { return x.data < y.data ? -1 : x.data > y.data ? 1 : x.id - y.id; }).forEach(function (p) { var an = p.data.slice(0, 4); st.seqRicevuta[an] = (st.seqRicevuta[an] || 0) + 1; p.ricevuta = st.seqRicevuta[an] + '/' + an; });
  }

  function statoBase() {
    var st = { v: 2, template: templateBase(), pren: [], clienti: [], pacchetti: [], pagamenti: [], attesa: [], seeded: {}, chiuse: {}, seq: 1, seqTessera: 0,
      listino: JSON.parse(JSON.stringify(LISTINO)), msg: JSON.parse(JSON.stringify(MSG)), quotaTessera: QUOTA_TESSERA,
      istruttori: ISTRUTTORI.map(function (n, i) { return { nome: n, tel: ['347 210 4455', '338 902 1177', '329 554 8820'][i], discipline: i === 1 ? 'Pilates Matwork · Reformer' : 'Reformer · Pilates Matwork' }; }),
      asd: { denominazione: 'A.S.D. Equilibrio Movimento', sede: 'Via Flaminia 128 – 00196 Roma (RM)', cf: '99999990580', rasd: 'RASD n. 000000 (dato di esempio)', affiliazione: 'Affiliata a ente di promozione sportiva (dato di esempio)', presidente: 'Laura Bianchi', email: 'segreteria@equilibrio-demo.it', telefono: '379 320 2704',
        dicituraQuota: 'Quota associativa: operazione fuori campo IVA ai sensi dell\'art. 4 del D.P.R. 633/1972.',
        dicituraCorrispettivo: 'Corrispettivo specifico versato da socio per attività sportiva dilettantistica, secondo il regime fiscale applicabile all\'associazione (dicitura da verificare con il proprio commercialista).',
        bollo: true },
      seqRicevuta: {},
      studio: { nome: 'Equilibrio', sottotitolo: 'Reformer & Pilates Studio', indirizzo: 'Via Flaminia 128', citta: '00196 Roma (RM)', telefono: '379 320 2704', whatsapp: '393793202704', email: 'info@equilibrio-demo.it' } };
    seedClienti(st);
    return st;
  }
  function load() {
    var st = null;
    try { st = JSON.parse(localStorage.getItem(K)); } catch (e) {}
    if (!st || st.v !== 2) { st = statoBase(); save(st); }
    return st;
  }
  function save(st) { try { localStorage.setItem(K, JSON.stringify(st)); } catch (e) {} }
  function reset() { try { localStorage.removeItem(K); } catch (e) {} return load(); }

  function cliente(st, id) { for (var i = 0; i < st.clienti.length; i++) if (st.clienti[i].id == id) return st.clienti[i]; return null; }
  function nomeCompleto(c) { return c ? (c.nome + ' ' + c.cognome).trim() : '—'; }
  function trovaCliente(st, tel, email) {
    var t = normTel(tel), e = String(email || '').trim().toLowerCase();
    for (var i = 0; i < st.clienti.length; i++) { var c = st.clienti[i]; if ((t && normTel(c.tel) === t) || (e && c.email === e)) return c; }
    return null;
  }
  function trovaTemplate(st, cid) { for (var i = 0; i < st.template.length; i++) if (st.template[i].id === cid) return st.template[i]; return null; }
  function listino(st, id) { for (var i = 0; i < st.listino.length; i++) if (st.listino[i].id === id) return st.listino[i]; return null; }

  function vendiPacchetto(st, clienteId, listinoId, dal, metodo, demo) {
    var l = listino(st, listinoId); if (!l) return null;
    dal = dal || oggi();
    var p = { id: st.seq++, clienteId: clienteId, listinoId: l.id, nome: l.nome, tipo: l.tipo, ingressi: l.ingressi, usati: 0, dal: dal, al: addDays(dal, l.giorni), prezzo: l.prezzo };
    st.pacchetti.push(p);
    if (metodo) registraPagamento(st, { clienteId: clienteId, data: dal, importo: l.prezzo, metodo: metodo, tipo: 'corrispettivo', causale: l.nome, pacchettoId: p.id, demo: !!demo });
    return p;
  }
  // Ogni pagamento genera una ricevuta numerata per anno (es. 12/2026)
  function registraPagamento(st, o) {
    var anno = String(o.data || oggi()).slice(0, 4);
    st.seqRicevuta = st.seqRicevuta || {};
    st.seqRicevuta[anno] = (st.seqRicevuta[anno] || 0) + 1;
    var p = { id: st.seq++, clienteId: o.clienteId, data: o.data || oggi(), importo: Math.round(Number(o.importo) * 100) / 100, metodo: o.metodo || 'Contanti',
      tipo: o.tipo || 'corrispettivo', causale: o.causale || 'Pagamento', note: o.note || '', pacchettoId: o.pacchettoId || null, prenId: o.prenId || null,
      demo: !!o.demo, ricevuta: st.seqRicevuta[anno] + '/' + anno, bollo: !!(st.asd && st.asd.bollo) && Number(o.importo) > 77.47, annullata: false, ts: Date.now() };
    st.pagamenti.push(p);
    return p;
  }
  function rinumeraDemo(st) {
    if (st.pagamenti.some(function (p) { return !p.demo; })) return;
    st.seqRicevuta = {};
    st.pagamenti.sort(function (x, y) { return x.data < y.data ? -1 : x.data > y.data ? 1 : x.id - y.id; }).forEach(function (p) { var an = p.data.slice(0, 4); st.seqRicevuta[an] = (st.seqRicevuta[an] || 0) + 1; p.ricevuta = st.seqRicevuta[an] + '/' + an; });
  }
  function inLettere(n) {
    var u = ['', 'uno', 'due', 'tre', 'quattro', 'cinque', 'sei', 'sette', 'otto', 'nove', 'dieci', 'undici', 'dodici', 'tredici', 'quattordici', 'quindici', 'sedici', 'diciassette', 'diciotto', 'diciannove'];
    var d = ['', '', 'venti', 'trenta', 'quaranta', 'cinquanta', 'sessanta', 'settanta', 'ottanta', 'novanta'];
    function sotto100(x) { if (x < 20) return u[x]; var t = d[Math.floor(x / 10)], r = x % 10; if (r === 1 || r === 8) t = t.slice(0, -1); return t + u[r]; }
    function sotto1000(x) { var c = Math.floor(x / 100), r = x % 100, s = c ? (c === 1 ? 'cento' : u[c] + 'cento') : ''; if (c && Math.floor(r / 10) === 8) s = s.slice(0, -1); return s + sotto100(r); }
    var int = Math.floor(n + 1e-9), cent = Math.round((n - int) * 100), out;
    if (int === 0) out = 'zero';
    else { var m = Math.floor(int / 1000), r = int % 1000; out = (m ? (m === 1 ? 'mille' : sotto1000(m) + 'mila') : '') + sotto1000(r); }
    return out + '/' + (cent < 10 ? '0' : '') + cent;
  }
  function pacchettoAttivo(st, clienteId, tipo, data) {
    var best = null;
    st.pacchetti.forEach(function (p) {
      if (p.clienteId != clienteId || p.annullato) return;
      if (p.tipo !== tipo && p.tipo !== 'open') return;
      if (data < p.dal || data > p.al || p.usati >= p.ingressi) return;
      if (!best || p.al < best.al) best = p;
    });
    return best;
  }
  function pacchetti(st, clienteId) { return st.pacchetti.filter(function (p) { return p.clienteId == clienteId; }).sort(function (a, b) { return a.dal < b.dal ? 1 : -1; }); }
  function residuo(p) { return p.ingressi >= 99 ? 'illimitato' : (p.ingressi - p.usati); }

  function statoScadenza(data) {
    if (!data) return { k: 'manca', t: 'Mancante' };
    var g = diffGiorni(oggi(), data);
    if (g < 0) return { k: 'scaduto', t: 'Scaduto il ' + fmtDataCorta(data) };
    if (g <= 30) return { k: 'scade', t: 'Scade tra ' + g + (g === 1 ? ' giorno' : ' giorni') };
    return { k: 'ok', t: 'Valido fino al ' + fmtDataCorta(data) };
  }

  // Prenotazioni di esempio per i giorni da 7 giorni fa a 13 giorni avanti (una volta per giorno).
  function ensureSeed(st, data) {
    if (st.seeded[data]) return false;
    var diff = diffGiorni(oggi(), data);
    if (diff < -7 || diff > 13) return false;
    var r = rng('eq2' + data), g = dow(data);
    var vicino = diff <= 2 ? 1 : diff <= 6 ? 0.75 : 0.45;
    st.template.forEach(function (t) {
      if (t.giorno !== g || !t.attiva) return;
      var n = Math.min(t.cap, Math.floor(t.cap * vicino * (0.3 + r() * 0.85))), presi = {};
      for (var k = 0; k < n; k++) {
        var c, tent = 0; do { c = pick(r, st.clienti); tent++; } while (presi[c.id] && tent < 30);
        if (presi[c.id]) continue; presi[c.id] = 1;
        var pk = pacchettoAttivo(st, c.id, t.tipo, data); if (pk) pk.usati++;
        var pg = null;
        if (!pk && (diff < 0 || (diff === 0 && r() < 0.6))) { var lz = LISTINO.filter(function (x) { return x.ingressi === 1 && x.tipo === t.tipo; })[0];
          pg = registraPagamento(st, { clienteId: c.id, data: data, importo: lz.prezzo, metodo: pick(r, ['Contanti', 'Carta', 'Satispay']), tipo: 'corrispettivo', causale: 'Lezione di ' + TIPI[t.tipo].nome + ' del ' + fmtDataCorta(data) + ' ore ' + t.ora, demo: true }); }
        st.pren.push({ id: st.seq++, data: data, cid: t.id, clienteId: c.id, stato: 'confermata', presente: diff < 0 ? r() > 0.1 : false, origine: r() > 0.4 ? 'sito' : 'gestionale',
          ts: Math.min(Date.now() - Math.floor(r() * 36e6), parse(data).getTime() - Math.floor(r() * 7 * 864e5)), pacchettoId: pk ? pk.id : null, pagamentoId: pg ? pg.id : null, waConferma: true, waPromemoria: r() > 0.2, demo: true });
      }
      if (n === t.cap && diff >= 0 && r() > 0.5) {
        var w = pick(r, st.clienti);
        if (!presi[w.id]) st.attesa.push({ id: st.seq++, data: data, cid: t.id, clienteId: w.id, ts: Date.now() - Math.floor(r() * 2e8), stato: 'in attesa' });
      }
    });
    st.pren.forEach(function (p) { if (p.pagamentoId) st.pagamenti.forEach(function (g) { if (g.id === p.pagamentoId) g.prenId = p.id; }); });
    rinumeraDemo(st);
    st.seeded[data] = 1;
    return true;
  }

  function prenotati(st, data, cid) { var n = 0; st.pren.forEach(function (p) { if (p.data === data && p.cid === cid && p.stato !== 'annullata') n++; }); return n; }
  function inAttesa(st, data, cid) { return st.attesa.filter(function (a) { return a.data === data && a.cid === cid && a.stato === 'in attesa'; }).sort(function (a, b) { return a.ts - b.ts; }); }
  function classi(st, data) {
    var g = dow(data);
    return st.template.filter(function (t) { return t.giorno === g && t.attiva; }).map(function (t) {
      var n = prenotati(st, data, t.id);
      return { key: data + '|' + t.id, data: data, id: t.id, ora: t.ora, fine: oraFine(t.ora, TIPI[t.tipo].durata), tipo: t.tipo, nomeTipo: TIPI[t.tipo].nome, sala: TIPI[t.tipo].sala, cap: t.cap,
        istr: t.istr, livello: t.livello, prenotati: n, liberi: Math.max(0, t.cap - n), chiusa: !!st.chiuse[data + '|' + t.id], passata: passata(data, t.ora), attesa: inAttesa(st, data, t.id).length };
    }).sort(function (a, b) { return a.ora < b.ora ? -1 : a.ora > b.ora ? 1 : a.tipo < b.tipo ? 1 : -1; });
  }

  // Trova o crea la scheda cliente (dal sito o dalla segreteria).
  function clientePer(st, o) {
    if (o.clienteId) return cliente(st, o.clienteId);
    var nome = String(o.nome || '').trim().replace(/\s+/g, ' '), cognome = String(o.cognome || '').trim().replace(/\s+/g, ' ');
    if (!o.cognome && nome.indexOf(' ') > 0) { cognome = nome.split(' ').slice(1).join(' '); nome = nome.split(' ')[0]; }
    if (nome.length < 2 || cognome.length < 2) return { err: 'Scrivi nome e cognome.' };
    if (normTel(o.tel).length < 9) return { err: 'Scrivi un numero di cellulare valido.' };
    if (o.richiediEmail && !/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(String(o.email || '').trim())) return { err: 'Scrivi un indirizzo email valido.' };
    var c = trovaCliente(st, o.tel, o.email);
    if (c) { if (o.email && !c.email) c.email = String(o.email).trim().toLowerCase(); return c; }
    return creaCliente(st, { nome: nome, cognome: cognome, email: o.email, tel: o.tel, origine: o.origine });
  }

  function prenota(st, o) {
    var t = trovaTemplate(st, o.cid);
    if (!t || !t.attiva) return { ok: false, err: 'Questa classe non è disponibile.' };
    if (st.chiuse[o.data + '|' + o.cid]) return { ok: false, err: 'Questa classe è stata annullata dallo studio.' };
    if (passata(o.data, t.ora) && o.origine === 'sito') return { ok: false, err: 'La classe è già iniziata.' };
    var c = clientePer(st, o); if (!c || c.err) return { ok: false, err: c ? c.err : 'Cliente non trovato.' };
    if (prenotati(st, o.data, o.cid) >= t.cap) return { ok: false, err: 'La classe è al completo.', completo: true, cliente: c };
    var doppia = st.pren.some(function (p) { return p.data === o.data && p.cid === o.cid && p.stato !== 'annullata' && p.clienteId == c.id; });
    if (doppia) return { ok: false, err: 'Risulta già una prenotazione per questa classe.' };
    var pk = pacchettoAttivo(st, c.id, t.tipo, o.data); if (pk) pk.usati++;
    var p = { id: st.seq++, data: o.data, cid: o.cid, clienteId: c.id, stato: 'confermata', presente: false, origine: o.origine || 'sito', ts: Date.now(), pacchettoId: pk ? pk.id : null, waConferma: false };
    st.pren.push(p);
    st.attesa.forEach(function (a) { if (a.data === o.data && a.cid === o.cid && a.clienteId == c.id && a.stato === 'in attesa') a.stato = 'prenotata'; });
    save(st);
    return { ok: true, pren: p, cliente: c, pacchetto: pk };
  }
  function mettiInAttesa(st, o) {
    var c = clientePer(st, o); if (!c || c.err) return { ok: false, err: c ? c.err : 'Cliente non trovato.' };
    if (st.attesa.some(function (a) { return a.data === o.data && a.cid === o.cid && a.clienteId == c.id && a.stato === 'in attesa'; })) return { ok: false, err: 'Sei già in lista d\'attesa per questa classe.' };
    var a = { id: st.seq++, data: o.data, cid: o.cid, clienteId: c.id, ts: Date.now(), stato: 'in attesa', origine: o.origine || 'sito' };
    st.attesa.push(a); save(st);
    return { ok: true, attesa: a, cliente: c, posizione: inAttesa(st, o.data, o.cid).length };
  }
  function annulla(st, prenId) {
    var p = null; st.pren.forEach(function (x) { if (x.id == prenId) p = x; }); if (!p || p.stato === 'annullata') return null;
    p.stato = 'annullata'; p.annullataTs = Date.now();
    if (p.pacchettoId) st.pacchetti.forEach(function (k) { if (k.id === p.pacchettoId && k.usati > 0) k.usati--; });
    save(st);
    var primo = inAttesa(st, p.data, p.cid)[0] || null;
    return { pren: p, primoInAttesa: primo };
  }

  function testo(st, chiave, v) {
    return String(st.msg[chiave] || MSG[chiave] || '').replace(/\{(\w+)\}/g, function (m, k) { return v[k] != null ? v[k] : m; });
  }
  function varsPren(st, p) {
    var c = cliente(st, p.clienteId), t = trovaTemplate(st, p.cid);
    return { nome: c ? c.nome : '', classe: t ? TIPI[t.tipo].nome : '', giorno: fmtData(p.data), ora: t ? t.ora : '' };
  }
  function waUrl(tel, txt) { var n = normTel(tel); return 'https://wa.me/39' + n + (txt ? '?text=' + encodeURIComponent(txt) : ''); }

  window.EQ = { K: K, TIPI: TIPI, ISTRUTTORI: ISTRUTTORI, ORE_MATTINA: ORE_MATTINA, ORE_POMERIGGIO: ORE_POMERIGGIO, GIORNI: GIORNI, GIORNI_BREVI: GIORNI_BREVI, MESI: MESI, MSG: MSG,
    load: load, save: save, reset: reset, oggi: oggi, addDays: addDays, diffGiorni: diffGiorni, dow: dow, fmtData: fmtData, fmtDataCorta: fmtDataCorta, euro: euro, passata: passata,
    ensureSeed: ensureSeed, classi: classi, prenotati: prenotati, inAttesa: inAttesa, prenota: prenota, mettiInAttesa: mettiInAttesa, annulla: annulla, trovaTemplate: trovaTemplate,
    normTel: normTel, oraFine: oraFine, cliente: cliente, nomeCompleto: nomeCompleto, trovaCliente: trovaCliente, creaCliente: creaCliente, clientePer: clientePer,
    listino: listino, vendiPacchetto: vendiPacchetto, registraPagamento: registraPagamento, inLettere: inLettere, pacchettoAttivo: pacchettoAttivo, pacchetti: pacchetti, residuo: residuo, statoScadenza: statoScadenza,
    nuovoNumeroTessera: nuovoNumeroTessera, testo: testo, varsPren: varsPren, waUrl: waUrl };
})();
