/* Equilibrio · Reformer & Pilates Studio — dati condivisi tra sito e gestionale (demo Central Court).
   Tutto resta nel browser di chi prova la demo (localStorage). */
(function () {
  var K = 'eq_pilates2_demo_v3';
  var ORE_MATTINA = ['09:00', '10:00', '11:00'];
  var ORE_POMERIGGIO = ['15:00', '16:00', '17:00', '18:00'];
  var TIPI = {
    reformer: { nome: 'Reformer', sala: 'Sala Reformer', cap: 6, durata: 50, sigla: 'R' },
    pilates: { nome: 'Pilates Matwork', sala: 'Sala Pilates', cap: 10, durata: 50, sigla: 'P' }
  };
  var DISCIPLINE = [
    { id: 'reformer', nome: 'Reformer', sala: 'Sala Reformer', cap: 6, durata: 50, sigla: 'R', colore: '#6b1a2b' },
    { id: 'pilates', nome: 'Pilates Matwork', sala: 'Sala Pilates', cap: 10, durata: 50, sigla: 'P', colore: '#8d8687' }
  ];
  function syncTipi(st) { (st.discipline || DISCIPLINE).forEach(function (x) { TIPI[x.id] = { nome: x.nome, sala: x.sala, cap: x.cap, durata: x.durata || 50, sigla: x.sigla, colore: x.colore }; }); }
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
    { id: 'L5', nome: 'Mensile Pilates illimitato', tipo: 'pilates', ingressi: 99, giorni: 30, prezzo: 75, mensile: true },
    { id: 'L7', nome: 'Mensile Reformer 8 lezioni', tipo: 'reformer', ingressi: 8, giorni: 30, prezzo: 170, mensile: true },
    { id: 'L6', nome: 'Carnet 20 Open (Reformer e Pilates)', tipo: 'open', ingressi: 20, giorni: 120, prezzo: 380 }
  ];
  var QUOTA_TESSERA = 30;
  var MSG = {
    conferma: 'Ciao {nome}! Ti confermiamo la tua classe di {classe} di {giorno} alle {ora}. Ti aspettiamo da Equilibrio, in Via Flaminia 128. A presto!',
    promemoria: 'Ciao {nome}, ti ricordiamo la tua classe di {classe} di domani, {giorno}, alle {ora}. Se non puoi venire avvisaci, così liberiamo il posto. Grazie!',
    annullo: 'Ciao {nome}, la tua prenotazione per {classe} di {giorno} alle {ora} è stata annullata. Se vuoi, scegli un altro orario sul nostro sito.',
    attesa: 'Ciao {nome}! Si è liberato un posto nella classe di {classe} di {giorno} alle {ora}. Ti va di prenderlo? Rispondi a questo messaggio e te lo confermiamo.',
    tessera: 'Ciao {nome}, la tua tessera socio Equilibrio n. {tessera} scade il {scadenza}. Puoi rinnovarla in studio alla prossima lezione. Grazie!',
    certificato: 'Ciao {nome}, il tuo certificato medico scade il {scadenza}. Ricordati di portarci quello nuovo alla prossima lezione. Grazie!',
    abbonamento: 'Ciao {nome}, ti ricordiamo che il tuo {descrizione} scade il {scadenza}. Puoi rinnovarlo in studio alla prossima lezione. Grazie!',
    pagamento: 'Ciao {nome}, ti ricordiamo il pagamento di {importo} per {descrizione}, con scadenza {scadenza}. Puoi saldare in studio in contanti, con carta (POS) o con bonifico. Grazie!',
    scaduto: 'Ciao {nome}, risulta ancora da saldare il pagamento di {importo} per {descrizione}, scaduto il {scadenza}. Puoi passare in studio quando vuoi. Grazie!'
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
          t.push({ id: g + '-' + ora + '-' + tipo, ripeti: 'settimanale', giorno: g, ora: ora, durata: 50, fissi: [], fissiDal: {}, dal: addDays(oggi(), -150), tipo: tipo, cap: TIPI[tipo].cap, istr: ISTRUTTORI[(i++) % 3], livello: LIVELLI[tipo][ora], attiva: true });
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
      registraPagamento(st, { clienteId: cl.id, data: emessa, importo: QUOTA_TESSERA, metodo: pick(r, ['Contanti', 'Carta POS', 'Contanti']), tipo: 'quota', causale: 'Quota associativa annuale · tessera ' + cl.tessera.numero, demo: true });
      var l = pick(r, LISTINO.filter(function (x) { return x.ingressi > 1; }));
      var dal = addDays(oggiS, -Math.floor(r() * 50));
      vendiPacchetto(st, cl.id, l.id, dal, pick(r, ['Contanti', 'Carta POS', 'Bonifico']), true);
    }
    // numerazione ricevute in ordine di data
    st.seqRicevuta = {};
    st.pagamenti.sort(function (x, y) { return x.data < y.data ? -1 : x.data > y.data ? 1 : x.id - y.id; }).forEach(function (p) { var an = p.data.slice(0, 4); st.seqRicevuta[an] = (st.seqRicevuta[an] || 0) + 1; p.ricevuta = st.seqRicevuta[an] + '/' + an; });
  }

  function statoBase() {
    var st = { v: 3, discipline: JSON.parse(JSON.stringify(DISCIPLINE)), scadExtra: [], template: templateBase(), pren: [], clienti: [], pacchetti: [], pagamenti: [], attesa: [], seeded: {}, chiuse: {}, seq: 1, seqTessera: 0,
      listino: JSON.parse(JSON.stringify(LISTINO)), msg: JSON.parse(JSON.stringify(MSG)), quotaTessera: QUOTA_TESSERA, scadenze: [], abbonamenti: [], preavviso: 7,
      istruttori: ISTRUTTORI.map(function (n, i) { return { nome: n, tel: ['347 210 4455', '338 902 1177', '329 554 8820'][i], discipline: i === 1 ? 'Pilates Matwork · Reformer' : 'Reformer · Pilates Matwork' }; }),
      asd: { denominazione: 'A.S.D. Equilibrio Movimento', sede: 'Via Flaminia 128 – 00196 Roma (RM)', cf: '99999990580', rasd: 'RASD n. 000000 (dato di esempio)', affiliazione: 'Affiliata a ente di promozione sportiva (dato di esempio)', presidente: 'Laura Bianchi', email: 'segreteria@equilibrio-demo.it', telefono: '379 320 2704',
        dicituraQuota: 'Quota associativa: operazione fuori campo IVA ai sensi dell\'art. 4 del D.P.R. 633/1972.',
        dicituraCorrispettivo: 'Corrispettivo specifico versato da socio per attività sportiva dilettantistica, secondo il regime fiscale applicabile all\'associazione (dicitura da verificare con il proprio commercialista).',
        bollo: true },
      seqRicevuta: {},
      studio: { nome: 'Equilibrio', sottotitolo: 'Reformer & Pilates Studio', indirizzo: 'Via Flaminia 128', citta: '00196 Roma (RM)', telefono: '379 320 2704', whatsapp: '393793202704', email: 'info@equilibrio-demo.it' } };
    seedClienti(st);
    seedFissi(st);
    seedPagamenti(st);
    return st;
  }
  function load() {
    var st = null;
    try { st = JSON.parse(localStorage.getItem(K)); } catch (e) {}
    if (!st || st.v !== 3) { st = statoBase(); save(st); }
    syncTipi(st);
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

  /* ---------- SCADENZE DI PAGAMENTO, RATE, ABBONAMENTI ---------- */
  function addMese(s, giorno) { var d = parse(s); var m = d.getMonth() + 1, y = d.getFullYear(); if (m > 11) { m = 0; y++; } return y + '-' + pad(m + 1) + '-' + pad(Math.min(giorno || d.getDate(), 28)); }
  function creaScadenza(st, o) {
    st.scadenze = st.scadenze || [];
    var s = { id: st.seq++, clienteId: o.clienteId, descrizione: o.descrizione, importo: Math.round(Number(o.importo) * 100) / 100, scadenza: o.scadenza, stato: 'da pagare',
      tipo: o.tipo || 'corrispettivo', pacchettoId: o.pacchettoId || null, abbonamentoId: o.abbonamentoId || null, listinoId: o.listinoId || null, rata: o.rata || null, pagamentoId: null, ts: Date.now() };
    st.scadenze.push(s); return s;
  }
  function statoScadenzaPag(st, s) {
    if (s.stato !== 'da pagare') return { k: s.stato, t: s.stato === 'pagata' ? 'Pagata' : 'Annullata' };
    var g = diffGiorni(oggi(), s.scadenza), pv = st.preavviso || 7;
    if (g < 0) return { k: 'scaduta', t: 'Scaduta da ' + (-g) + (g === -1 ? ' giorno' : ' giorni'), g: g };
    if (g === 0) return { k: 'oggi', t: 'Scade oggi', g: 0 };
    if (g <= pv) return { k: 'presto', t: 'Scade tra ' + g + (g === 1 ? ' giorno' : ' giorni'), g: g };
    return { k: 'futura', t: 'Scade il ' + fmtDataCorta(s.scadenza), g: g };
  }
  // Vende un pacchetto: subito pagato, da pagare entro una data, oppure a rate
  function vendi(st, o) {
    var l = listino(st, o.listinoId); if (!l) return null;
    var dal = o.dal || oggi(), prezzo = o.prezzo != null ? Number(o.prezzo) : l.prezzo;
    var pk = vendiPacchetto(st, o.clienteId, l.id, dal, null); pk.prezzo = prezzo;
    var descr = l.nome + ' (dal ' + fmtDataCorta(pk.dal) + ' al ' + fmtDataCorta(pk.al) + ')', out = { pacchetto: pk, pagamento: null, scadenze: [] };
    if (o.modo === 'subito') out.pagamento = registraPagamento(st, { clienteId: o.clienteId, data: o.data || oggi(), importo: prezzo, metodo: o.metodo, tipo: 'corrispettivo', causale: descr, pacchettoId: pk.id, demo: o.demo });
    else if (o.modo === 'dopo') out.scadenze.push(creaScadenza(st, { clienteId: o.clienteId, descrizione: descr, importo: prezzo, scadenza: o.entro, pacchettoId: pk.id }));
    else (o.rate || []).forEach(function (r, i, a) {
      if (r.pagaOra) { out.pagamento = registraPagamento(st, { clienteId: o.clienteId, data: o.data || oggi(), importo: r.importo, metodo: o.metodo, tipo: 'corrispettivo', causale: descr + ' · rata ' + (i + 1) + ' di ' + a.length, pacchettoId: pk.id, demo: o.demo }); }
      else out.scadenze.push(creaScadenza(st, { clienteId: o.clienteId, descrizione: descr + ' · rata ' + (i + 1) + ' di ' + a.length, importo: r.importo, scadenza: r.data, pacchettoId: pk.id, rata: (i + 1) + '/' + a.length }));
    });
    return out;
  }
  // Abbonamento mensile: ogni mese crea da solo la scadenza del mese dopo
  function creaAbbonamento(st, o) {
    var l = listino(st, o.listinoId); st.abbonamenti = st.abbonamenti || [];
    var a = { id: st.seq++, clienteId: o.clienteId, listinoId: l.id, nome: l.nome, importo: o.importo != null ? Number(o.importo) : l.prezzo, giorno: Math.min(28, Math.max(1, o.giorno || 1)), attivo: true, dal: o.inizio || oggi(), prossima: o.inizio || oggi() };
    st.abbonamenti.push(a); generaAutomatiche(st); return a;
  }
  function meseNome(s) { var d = parse(s); return MESI[d.getMonth()] + ' ' + d.getFullYear(); }
  function clienteAttivo(st, c) {
    var limite = addDays(oggi(), -90);
    return st.pren.some(function (p) { return p.clienteId === c.id && p.stato === 'confermata' && p.data >= limite; }) || st.pacchetti.some(function (p) { return p.clienteId === c.id && !p.annullato && p.al >= oggi(); }) || (st.abbonamenti || []).some(function (a) { return a.clienteId === c.id && a.attivo; });
  }
  function generaAutomatiche(st) {
    st.scadenze = st.scadenze || []; st.abbonamenti = st.abbonamenti || [];
    var limite = addDays(oggi(), st.preavviso || 7), nuove = 0;
    st.abbonamenti.forEach(function (a) {
      var giri = 0;
      while (a.attivo && a.prossima <= limite && giri++ < 24) {
        creaScadenza(st, { clienteId: a.clienteId, descrizione: a.nome + ' · ' + meseNome(a.prossima), importo: a.importo, scadenza: a.prossima, abbonamentoId: a.id, listinoId: a.listinoId }); nuove++;
        a.prossima = addMese(a.prossima, a.giorno);
      }
    });
    st.clienti.forEach(function (c) {
      if (!c.tessera || c.tessera.scadenza > limite) return;
      if (st.scadenze.some(function (s) { return s.clienteId === c.id && s.tipo === 'quota' && s.stato === 'da pagare'; })) return;
      if (c.quotaGenerata === c.tessera.scadenza || !clienteAttivo(st, c)) return;
      creaScadenza(st, { clienteId: c.id, descrizione: 'Quota associativa annuale (rinnovo tessera ' + c.tessera.numero + ')', importo: st.quotaTessera, scadenza: c.tessera.scadenza, tipo: 'quota' });
      c.quotaGenerata = c.tessera.scadenza; nuove++;
    });
    return nuove;
  }
  // Incassa una scadenza: emette la ricevuta e fa da solo il resto (rinnovo tessera, mese di abbonamento)
  function incassaScadenza(st, id, o) {
    var s = null; (st.scadenze || []).forEach(function (x) { if (x.id == id) s = x; }); if (!s || s.stato !== 'da pagare') return null;
    o = o || {}; var c = cliente(st, s.clienteId), data = o.data || oggi(), importo = o.importo != null ? Number(o.importo) : s.importo, causale = s.descrizione;
    if (s.tipo === 'quota' && c) { c.tessera.scadenza = addDays(c.tessera.scadenza > data ? c.tessera.scadenza : data, 365); c.tessera.pagata = true; causale = 'Quota associativa annuale · tessera ' + c.tessera.numero + ' valida fino al ' + fmtDataCorta(c.tessera.scadenza); }
    var pkId = s.pacchettoId;
    if (s.abbonamentoId && s.listinoId) { var pk = vendiPacchetto(st, s.clienteId, s.listinoId, s.scadenza < data ? s.scadenza : data, null); pk.prezzo = importo; pkId = pk.id; s.pacchettoId = pk.id;
      st.pren.forEach(function (x) { if (x.clienteId == s.clienteId && !x.pacchettoId && !x.pagamentoId && x.stato === 'confermata' && x.data >= pk.dal && x.data <= pk.al && pk.usati < pk.ingressi) { var t = trovaTemplate(st, x.cid); if (t && (pk.tipo === t.tipo || pk.tipo === 'open')) { x.pacchettoId = pk.id; pk.usati++; } } }); }
    var p = registraPagamento(st, { clienteId: s.clienteId, data: data, importo: importo, metodo: o.metodo || 'Contanti', tipo: s.tipo, causale: causale, pacchettoId: pkId, note: o.note, demo: o.demo });
    p.scadenzaId = s.id; s.stato = 'pagata'; s.pagamentoId = p.id; s.pagataIl = data;
    return p;
  }
  function seedPagamenti(st) {
    var r = rng('pagamenti-equilibrio'), oo = oggi(), metodi = ['Contanti', 'Carta POS', 'Contanti'], cl = st.clienti.slice();
    // abbonamenti mensili
    for (var i = 0; i < 9; i++) {
      var c = cl[3 + i * 5]; if (!c) break;
      var l = r() > 0.5 ? 'L5' : 'L7', g = 1 + Math.floor(r() * 27);
      var inizio = addDays(oo, -40 - Math.floor(r() * 50)); inizio = inizio.slice(0, 8) + pad(Math.min(g, 28));
      var a = creaAbbonamento(st, { clienteId: c.id, listinoId: l, giorno: g, inizio: inizio });
      st.scadenze.filter(function (s) { return s.abbonamentoId === a.id; }).forEach(function (s) {
        if (s.scadenza < oo && (r() < 0.8 || diffGiorni(s.scadenza, oo) > 20)) incassaScadenza(st, s.id, { data: s.scadenza, metodo: pick(r, metodi), demo: true });
      });
    }
    // alcune tessere in scadenza o appena scadute, per mostrare le quote da rinnovare
    [[2, 3], [9, -4], [16, 6], [23, -12]].forEach(function (x) { var c = cl[x[0]]; if (c) { c.tessera.scadenza = addDays(oo, x[1]); c.tessera.emessa = addDays(c.tessera.scadenza, -365); } });
    // abbonamenti trimestrali/semestrali di esempio
    st.scadExtra = st.scadExtra || [];
    ['trimestrale', 'semestrale', 'trimestrale', 'annuale', 'semestrale', 'trimestrale'].forEach(function (tp, k) { var c3 = cl[5 + k * 9]; if (!c3) return; var dal3 = addDays(oo, -Math.floor(r() * 170) - 10); var sc3 = piuMesi(dal3, DURATE[tp][0]); if (sc3 < addDays(oo, -20)) sc3 = addDays(oo, 4 + k * 6); aggiungiScadenzaExtra(st, { clienteId: c3.id, tipo: tp, dal: dal3, scadenza: sc3, importo: { trimestrale: 390, semestrale: 720, annuale: 1290 }[tp] }); });
    // pacchetti a rate e da pagare più avanti
    for (var j = 0; j < 8; j++) {
      var c2 = cl[1 + j * 7]; if (!c2) break;
      var dal = addDays(oo, -Math.floor(r() * 40) - 3), lst = j % 2 ? 'L6' : 'L2', pr = listino(st, lst).prezzo;
      if (j % 3 === 2) vendi(st, { clienteId: c2.id, listinoId: lst, dal: dal, modo: 'dopo', entro: addDays(dal, 14 + Math.floor(r() * 20)), demo: true });
      else { var meta = Math.round(pr / 2); vendi(st, { clienteId: c2.id, listinoId: lst, dal: dal, data: dal, modo: 'rate', metodo: pick(r, metodi), rate: [{ importo: meta, pagaOra: true }, { importo: pr - meta, data: addDays(dal, 30) }], demo: true }); }
    }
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
      if (!occorre(t, data)) return;
      var liberi = t.cap - (t.fissi || []).length, n = Math.max(0, Math.min(liberi, Math.floor(liberi * vicino * (0.3 + r() * 0.85)))), presi = {};
      (t.fissi || []).forEach(function (id) { presi[id] = 1; });
      for (var k = 0; k < n; k++) {
        var c, tent = 0; do { c = pick(r, st.clienti); tent++; } while (presi[c.id] && tent < 30);
        if (presi[c.id]) continue; presi[c.id] = 1;
        var pk = pacchettoAttivo(st, c.id, t.tipo, data); if (pk) pk.usati++;
        var pg = null;
        if (!pk && (diff < 0 || (diff === 0 && r() < 0.6))) { var lz = LISTINO.filter(function (x) { return x.ingressi === 1 && x.tipo === t.tipo; })[0];
          pg = registraPagamento(st, { clienteId: c.id, data: data, importo: lz.prezzo, metodo: pick(r, ['Contanti', 'Carta POS', 'Contanti']), tipo: 'corrispettivo', causale: 'Lezione di ' + TIPI[t.tipo].nome + ' del ' + fmtDataCorta(data) + ' ore ' + t.ora, demo: true }); }
        st.pren.push({ id: st.seq++, data: data, cid: t.id, clienteId: c.id, stato: 'confermata', presente: diff < 0 ? r() > 0.1 : false, origine: r() > 0.7 ? 'sito' : 'gestionale', tipo: r() > 0.85 ? 'prova' : 'saltuario',
          ts: Math.min(Date.now() - Math.floor(r() * 36e6), parse(data).getTime() - Math.floor(r() * 7 * 864e5)), pacchettoId: pk ? pk.id : null, pagamentoId: pg ? pg.id : null, waConferma: true, waPromemoria: r() > 0.2, demo: true });
      }
    });
    st.pren.forEach(function (p) { if (p.pagamentoId) st.pagamenti.forEach(function (g) { if (g.id === p.pagamentoId) g.prenId = p.id; }); });
    rinumeraDemo(st);
    st.seeded[data] = 1;
    ensureFissi(st, data, true);
    generaAutomatiche(st);
    return true;
  }

  function prenotati(st, data, cid) { var n = 0; st.pren.forEach(function (p) { if (p.data === data && p.cid === cid && p.stato !== 'annullata') n++; }); return n; }
  function inAttesa(st, data, cid) { return st.attesa.filter(function (a) { return a.data === data && a.cid === cid && a.stato === 'in attesa'; }).sort(function (a, b) { return a.ts - b.ts; }); }
  function classi(st, data) {
    if (ensureFissi(st, data)) save(st);
    return st.template.filter(function (t) { return occorre(t, data); }).map(function (t) {
      var n = prenotati(st, data, t.id), T = TIPI[t.tipo] || { nome: t.tipo, sala: '', durata: 50 };
      return { key: data + '|' + t.id, data: data, id: t.id, ora: t.ora, fine: oraFine(t.ora, t.durata || T.durata), tipo: t.tipo, fissi: (t.fissi || []).length, ripeti: t.ripeti, nomeTipo: T.nome, sala: T.sala, cap: t.cap,
        istr: t.istr, livello: t.livello, prenotati: n, liberi: Math.max(0, t.cap - n), chiusa: !!st.chiuse[data + '|' + t.id], passata: passata(data, t.ora), attesa: inAttesa(st, data, t.id).length };
    }).sort(function (a, b) { return a.ora < b.ora ? -1 : a.ora > b.ora ? 1 : a.tipo < b.tipo ? 1 : -1; });
  }


  /* ---------- CLASSI CREATE DALL'INSEGNANTE ---------- */
  var TIPI_PART = { fisso: 'Fisso', saltuario: 'Saltuario', prova: 'Lezione di prova', recupero: 'Recupero' };
  function occorre(t, data) {
    if (!t.attiva) return false;
    if (t.ripeti === 'singola') return t.data === data;
    return t.giorno === dow(data) && (!t.dal || data >= t.dal) && (!t.al || data <= t.al);
  }
  function prossimaData(t, dalGiorno) { if (t.ripeti === 'singola') return t.data; var d = dalGiorno || oggi(); for (var i = 0; i < 8; i++) { var x = addDays(d, i); if (occorre(t, x)) return x; } return d; }
  // Per i clienti fissi la prenotazione si crea da sola per ogni lezione della classe
  function ensureFissi(st, data, forza) {
    var diff = diffGiorni(oggi(), data); if (!forza && (diff < -7 || diff > 42)) return false; var ch = false;
    st.template.forEach(function (t) {
      if (!t.fissi || !t.fissi.length || !occorre(t, data)) return;
      t.fissi.forEach(function (cid) {
        if (t.fissiDal && t.fissiDal[cid] && data < t.fissiDal[cid]) return;
        if (st.pren.some(function (p) { return p.data === data && p.cid === t.id && p.clienteId == cid; })) return;
        if (prenotati(st, data, t.id) >= t.cap) return;
        var pk = pacchettoAttivo(st, cid, t.tipo, data); if (pk) pk.usati++;
        st.pren.push({ id: st.seq++, data: data, cid: t.id, clienteId: cid, stato: 'confermata', presente: diff < 0, origine: 'gestionale', tipo: 'fisso', ts: Date.now(), pacchettoId: pk ? pk.id : null, waConferma: true, waPromemoria: true, auto: true });
        ch = true;
      });
    });
    return ch;
  }
  function seedFissi(st) {
    var r = rng('fissi-equilibrio');
    st.template.forEach(function (t) { var n = t.tipo === 'reformer' ? 2 : 3; for (var i = 0; i < n; i++) { var c = pick(r, st.clienti); if (t.fissi.indexOf(c.id) < 0) { t.fissi.push(c.id); t.fissiDal[c.id] = addDays(oggi(), -150); } } });
  }
  function togliFisso(st, t, cid) {
    t.fissi = (t.fissi || []).filter(function (x) { return x != cid; });
    st.pren.forEach(function (p) { if (p.cid === t.id && p.clienteId == cid && p.tipo === 'fisso' && p.data >= oggi() && p.stato !== 'annullata') { p.stato = 'annullata'; if (p.pacchettoId) st.pacchetti.forEach(function (k) { if (k.id === p.pacchettoId && k.usati > 0) k.usati--; }); } });
  }
  function salvaClasse(st, o) {
    var t = o.id ? trovaTemplate(st, o.id) : null, nuova = !t;
    if (!t) { t = { id: 'c' + (st.seq++), fissi: [], fissiDal: {}, attiva: true }; st.template.push(t); }
    t.tipo = o.tipo; t.ripeti = o.ripeti; t.ora = o.ora; t.durata = Number(o.durata) || 50; t.cap = Math.max(1, Number(o.cap) || 1); t.istr = o.istr; t.livello = o.livello || 'Tutti i livelli';
    if (o.ripeti === 'singola') { t.data = o.data; t.giorno = dow(o.data); } else { t.giorno = Number(o.giorno); t.data = null; if (nuova) t.dal = o.dal || oggi(); }
    var vecchi = (t.fissi || []).slice(), nuoviFissi = [];
    (o.partecipanti || []).forEach(function (p) {
      if (p.tipo === 'fisso' && t.ripeti !== 'singola') { nuoviFissi.push(p.clienteId); if (vecchi.indexOf(p.clienteId) < 0) t.fissiDal[p.clienteId] = oggi(); }
      else if (p.nuovo) { var dt = p.data || prossimaData(t); prenota(st, { data: dt, cid: t.id, clienteId: p.clienteId, origine: 'gestionale', tipoPart: t.ripeti === 'singola' && p.tipo === 'fisso' ? 'saltuario' : p.tipo }); }
    });
    vecchi.forEach(function (cid) { if (nuoviFissi.indexOf(cid) < 0) togliFisso(st, t, cid); });
    t.fissi = nuoviFissi;
    for (var i = 0; i < 43; i++) ensureFissi(st, addDays(oggi(), i));
    save(st); return t;
  }
  function eliminaClasse(st, id) {
    var t = trovaTemplate(st, id); if (!t) return;
    t.attiva = false;
    st.pren.forEach(function (p) { if (p.cid === t.id && p.data >= oggi() && p.stato !== 'annullata') { p.stato = 'annullata'; if (p.pacchettoId) st.pacchetti.forEach(function (k) { if (k.id === p.pacchettoId && k.usati > 0) k.usati--; }); } });
    save(st);
  }
  function creaDisciplina(st, o) {
    var id = String(o.nome).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || ('d' + st.seq++);
    while (st.discipline.some(function (x) { return x.id === id; })) id += '2';
    var parole = String(o.nome).trim().split(/\s+/), sigla = (parole[0][0] + (parole[1] ? parole[1][0] : '')).toUpperCase();
    var dsc = { id: id, nome: String(o.nome).trim(), sala: o.sala || 'Sala ' + String(o.nome).trim(), cap: Number(o.cap) || 8, durata: Number(o.durata) || 50, sigla: sigla, colore: o.colore || '#5d6b5e' };
    st.discipline.push(dsc); syncTipi(st);
    st.listino.push({ id: 'L' + (st.seq++), nome: 'Lezione singola ' + dsc.nome, tipo: id, ingressi: 1, giorni: 30, prezzo: Number(o.prezzo) || 20 });
    if (Number(o.prezzo10)) st.listino.push({ id: 'L' + (st.seq++), nome: 'Carnet 10 ' + dsc.nome, tipo: id, ingressi: 10, giorni: 90, prezzo: Number(o.prezzo10) });
    (o.orari || []).forEach(function (x) { salvaClasse(st, { tipo: id, ripeti: x.ripeti, giorno: x.giorno, data: x.data, ora: x.ora, durata: dsc.durata, cap: dsc.cap, istr: x.istr, livello: 'Tutti i livelli' }); });
    save(st); return dsc;
  }
  /* ---------- SCADENZE PERSONALIZZATE (abbonamenti trimestrali, semestrali...) ---------- */
  var DURATE = { mensile: [1, 'Abbonamento mensile'], trimestrale: [3, 'Abbonamento trimestrale'], semestrale: [6, 'Abbonamento semestrale'], annuale: [12, 'Abbonamento annuale'] };
  function piuMesi(s, n) { var d = parse(s); d.setMonth(d.getMonth() + n); return ds(d); }
  function aggiungiScadenzaExtra(st, o) {
    st.scadExtra = st.scadExtra || [];
    var x = { id: st.seq++, clienteId: o.clienteId, tipo: o.tipo, descrizione: o.descrizione || (DURATE[o.tipo] ? DURATE[o.tipo][1] : 'Scadenza'), dal: o.dal || oggi(), scadenza: o.scadenza, importo: Number(o.importo) || 0, ts: Date.now(), chiusa: false };
    st.scadExtra.push(x); return x;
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
    var p = { id: st.seq++, data: o.data, cid: o.cid, clienteId: c.id, stato: 'confermata', presente: false, origine: o.origine || 'sito', tipo: o.tipoPart || (o.origine === 'sito' ? 'sito' : 'saltuario'), ts: Date.now(), pacchettoId: pk ? pk.id : null, waConferma: false };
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

  window.EQ = { K: K, TIPI: TIPI, TIPI_PART: TIPI_PART, DURATE: DURATE, occorre: occorre, prossimaData: prossimaData, ensureFissi: ensureFissi, salvaClasse: salvaClasse, eliminaClasse: eliminaClasse, togliFisso: togliFisso, creaDisciplina: creaDisciplina, syncTipi: syncTipi, aggiungiScadenzaExtra: aggiungiScadenzaExtra, piuMesi: piuMesi, ISTRUTTORI: ISTRUTTORI, ORE_MATTINA: ORE_MATTINA, ORE_POMERIGGIO: ORE_POMERIGGIO, GIORNI: GIORNI, GIORNI_BREVI: GIORNI_BREVI, MESI: MESI, MSG: MSG,
    load: load, save: save, reset: reset, oggi: oggi, addDays: addDays, diffGiorni: diffGiorni, dow: dow, fmtData: fmtData, fmtDataCorta: fmtDataCorta, euro: euro, passata: passata,
    ensureSeed: ensureSeed, classi: classi, prenotati: prenotati, inAttesa: inAttesa, prenota: prenota, mettiInAttesa: mettiInAttesa, annulla: annulla, trovaTemplate: trovaTemplate,
    normTel: normTel, oraFine: oraFine, cliente: cliente, nomeCompleto: nomeCompleto, trovaCliente: trovaCliente, creaCliente: creaCliente, clientePer: clientePer,
    listino: listino, vendiPacchetto: vendiPacchetto, creaScadenza: creaScadenza, statoScadenzaPag: statoScadenzaPag, vendi: vendi, creaAbbonamento: creaAbbonamento, seedPagamenti: seedPagamenti, LISTINO: LISTINO, generaAutomatiche: generaAutomatiche, incassaScadenza: incassaScadenza, addMese: addMese, meseNome: meseNome, registraPagamento: registraPagamento, inLettere: inLettere, pacchettoAttivo: pacchettoAttivo, pacchetti: pacchetti, residuo: residuo, statoScadenza: statoScadenza,
    nuovoNumeroTessera: nuovoNumeroTessera, testo: testo, varsPren: varsPren, waUrl: waUrl };
})();
