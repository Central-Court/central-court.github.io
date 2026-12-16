/* Dati di esempio delle tre associazioni demo di Central Court Club.
   Tutto è inventato: nomi, numeri e indirizzi non corrispondono a persone o luoghi reali. */
(function () {
  const NOMI_M = ['Marco','Luca','Andrea','Francesco','Alessandro','Matteo','Lorenzo','Davide','Simone','Gabriele','Riccardo','Tommaso','Pietro','Giovanni','Federico','Antonio','Stefano','Paolo','Nicola','Emanuele'];
  const NOMI_F = ['Giulia','Sara','Chiara','Francesca','Martina','Alessia','Valentina','Elena','Sofia','Anna','Laura','Federica','Ilaria','Beatrice','Marta','Silvia','Claudia','Aurora','Noemi','Greta'];
  const COGNOMI = ['Rossi','Russo','Esposito','Bianchi','Romano','Colombo','Ricci','Marino','Greco','Bruno','Gallo','Conti','De Luca','Mancini','Costa','Giordano','Rizzo','Lombardi','Moretti','Barbieri','Fontana','Santoro','Mariani','Rinaldi','Caruso','Ferrara','Galli','Martini','Leone','Longo','Gentile','Martinelli','Vitale','Serra','Coppola','De Santis','Marchetti','Parisi','Villa','Conte'];
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pick = a => a[Math.floor(rnd() * a.length)];
  const oggi = new Date(); oggi.setHours(0, 0, 0, 0);
  const giorni = n => { const d = new Date(oggi); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };

  function iscritti(n, opz) {
    const out = [];
    for (let i = 0; i < n; i++) {
      const f = rnd() < (opz.quotaF || .5);
      const nome = f ? pick(NOMI_F) : pick(NOMI_M);
      const eta = Math.round(opz.etaMin + rnd() * (opz.etaMax - opz.etaMin));
      const ab = pick(opz.abbonamenti);
      const att = [];
      const k = 1 + Math.floor(rnd() * 2);
      for (let j = 0; j < k; j++) { const a = pick(opz.attivita); if (!att.includes(a.id)) att.push(a.id); }
      const cert = Math.round(-20 + rnd() * 360);
      const sca = Math.round(-15 + rnd() * 120);
      out.push({
        id: 1000 + i, nome, cognome: pick(COGNOMI), sesso: f ? 'F' : 'M', eta,
        tel: '3' + (20 + Math.floor(rnd() * 79)) + ' ' + (100 + Math.floor(rnd() * 899)) + ' ' + (1000 + Math.floor(rnd() * 8999)),
        tessera: 'T' + (24000 + i), abbonamento: ab.nome, scadenza: giorni(sca), certificato: giorni(cert),
        quota: sca < 0 ? 'scaduta' : (rnd() < .12 ? 'da pagare' : 'pagata'), attivita: att,
        genitore: eta < 18 ? (pick(NOMI_F) + ' ' + pick(COGNOMI)) : '', presenze: Math.floor(4 + rnd() * 40),
        iscritto: giorni(-Math.floor(30 + rnd() * 700))
      });
    }
    return out;
  }

  const D = {};

  D.forma = {
    id: 'forma', nome: 'Forma Club', sottotitolo: 'Fitness · Pilates · Yoga', tipo: 'Palestra e studio pilates',
    citta: 'Salerno', indirizzo: 'Via del Parco 18, Salerno', tel: '089 000 1122', wa: '390000000000',
    stile: 'elegante', colori: { p: '#2b2622', s: '#c9a27a', bg: '#f7f2ea' },
    claim: 'Il tuo tempo, la tua forma.',
    descr: 'Una palestra boutique nel cuore della città: sala attrezzi, classi di gruppo a numero chiuso, Pilates Reformer e yoga con insegnanti certificati.',
    etichette: { iscritti: 'Iscritti', attivita: 'Classi', spazi: 'Sale', unita: 'posti' },
    spazi: ['Sala Attrezzi', 'Sala Corsi', 'Studio Reformer', 'Sala Luce'],
    attivita: [
      { id: 'ref', nome: 'Pilates Reformer', cat: 'Pilates', istr: 'Giulia Ferri', spazio: 'Studio Reformer', giorni: [1, 3, 5], ora: '09:00', durata: 50, posti: 8 },
      { id: 'ref2', nome: 'Reformer Avanzato', cat: 'Pilates', istr: 'Giulia Ferri', spazio: 'Studio Reformer', giorni: [2, 4], ora: '19:00', durata: 50, posti: 8 },
      { id: 'mat', nome: 'Pilates Matwork', cat: 'Pilates', istr: 'Elena Sorrentino', spazio: 'Sala Luce', giorni: [2, 4], ora: '10:00', durata: 55, posti: 14 },
      { id: 'yoga', nome: 'Hatha Yoga', cat: 'Yoga', istr: 'Sara Amato', spazio: 'Sala Luce', giorni: [1, 3], ora: '20:00', durata: 75, posti: 16 },
      { id: 'flow', nome: 'Yoga Flow', cat: 'Yoga', istr: 'Sara Amato', spazio: 'Sala Luce', giorni: [6], ora: '10:30', durata: 60, posti: 16 },
      { id: 'func', nome: 'Functional Training', cat: 'Fitness', istr: 'Davide Greco', spazio: 'Sala Corsi', giorni: [1, 3, 5], ora: '18:30', durata: 45, posti: 18 },
      { id: 'spin', nome: 'Spinning', cat: 'Fitness', istr: 'Luca Pinto', spazio: 'Sala Corsi', giorni: [2, 4], ora: '13:15', durata: 45, posti: 20 },
      { id: 'tb', nome: 'Total Body', cat: 'Fitness', istr: 'Davide Greco', spazio: 'Sala Corsi', giorni: [6], ora: '09:30', durata: 55, posti: 20 },
      { id: 'pt', nome: 'Personal Training', cat: 'Personal', istr: 'Luca Pinto', spazio: 'Sala Attrezzi', giorni: [1, 2, 3, 4, 5], ora: '07:30', durata: 60, posti: 1 }
    ],
    abbonamenti: [
      { nome: 'Open mensile', prezzo: 59, durata: '1 mese' }, { nome: 'Open trimestrale', prezzo: 159, durata: '3 mesi' },
      { nome: 'Annuale Open + corsi', prezzo: 540, durata: '12 mesi' }, { nome: 'Pacchetto 10 Reformer', prezzo: 180, durata: '10 lezioni' },
      { nome: 'Pacchetto 8 Yoga', prezzo: 96, durata: '8 lezioni' }
    ],
    notizie: [
      { titolo: 'Nuove classi Reformer al mattino', data: giorni(-3), testo: 'Da lunedì apriamo due nuovi turni alle 7:30: posti limitati a 8 macchine, prenotazione dal sito.' },
      { titolo: 'Workshop di yoga in primavera', data: giorni(-12), testo: 'Una domenica dedicata a respirazione e mobilità, aperta anche ai non iscritti.' },
      { titolo: 'Orari delle festività', data: giorni(-20), testo: 'Durante le festività la palestra resta aperta con orario ridotto: tutte le classi sono sul calendario.' }
    ],
    numeri: [['1.200', 'mq di spazi'], ['40', 'classi a settimana'], ['8', 'macchine Reformer'], ['12', 'istruttori']]
  };

  D.acqua = {
    id: 'acqua', nome: 'Acquaviva Nuoto', sottotitolo: 'Piscina · Scuola nuoto · Acquafitness', tipo: 'Piscina e società di nuoto',
    citta: 'Battipaglia', indirizzo: 'Viale delle Acque 4, Battipaglia', tel: '0828 000 345', wa: '390000000000',
    stile: 'moderna', colori: { p: '#0b3c5d', s: '#19b3c9', bg: '#f2f8fa' },
    claim: 'Acqua per tutti, a ogni età.',
    descr: 'Vasca da 25 metri a 6 corsie e vasca didattica: scuola nuoto per bambini e adulti, acquagym, nuoto libero e squadra agonistica.',
    etichette: { iscritti: 'Iscritti', attivita: 'Corsi', spazi: 'Vasche e corsie', unita: 'posti' },
    spazi: ['Vasca 25 m · corsie 1-2', 'Vasca 25 m · corsie 3-4', 'Vasca 25 m · corsie 5-6', 'Vasca didattica'],
    attivita: [
      { id: 'sn1', nome: 'Scuola nuoto bambini · livello 1', cat: 'Scuola nuoto', istr: 'Marta Leone', spazio: 'Vasca didattica', giorni: [1, 3], ora: '16:30', durata: 45, posti: 10 },
      { id: 'sn2', nome: 'Scuola nuoto bambini · livello 2', cat: 'Scuola nuoto', istr: 'Marta Leone', spazio: 'Vasca 25 m · corsie 3-4', giorni: [2, 4], ora: '17:15', durata: 45, posti: 12 },
      { id: 'sna', nome: 'Nuoto adulti', cat: 'Scuola nuoto', istr: 'Paolo Caruso', spazio: 'Vasca 25 m · corsie 5-6', giorni: [1, 3], ora: '20:00', durata: 50, posti: 14 },
      { id: 'aqg', nome: 'Acquagym', cat: 'Acquafitness', istr: 'Ilaria Russo', spazio: 'Vasca didattica', giorni: [2, 4], ora: '19:00', durata: 45, posti: 20 },
      { id: 'aqb', nome: 'Aquabike', cat: 'Acquafitness', istr: 'Ilaria Russo', spazio: 'Vasca didattica', giorni: [5], ora: '18:30', durata: 40, posti: 12 },
      { id: 'lib', nome: 'Nuoto libero', cat: 'Nuoto libero', istr: '—', spazio: 'Vasca 25 m · corsie 1-2', giorni: [1, 2, 3, 4, 5, 6], ora: '07:00', durata: 120, posti: 16 },
      { id: 'ago', nome: 'Squadra agonistica', cat: 'Agonismo', istr: 'Stefano Moretti', spazio: 'Vasca 25 m · corsie 1-2', giorni: [1, 2, 3, 4, 5], ora: '15:00', durata: 90, posti: 24 },
      { id: 'mas', nome: 'Master', cat: 'Agonismo', istr: 'Stefano Moretti', spazio: 'Vasca 25 m · corsie 3-4', giorni: [2, 4], ora: '21:00', durata: 60, posti: 16 }
    ],
    abbonamenti: [
      { nome: 'Corso bimestrale bambini', prezzo: 110, durata: '2 mesi' }, { nome: 'Corso adulti trimestrale', prezzo: 150, durata: '3 mesi' },
      { nome: 'Carnet 10 ingressi', prezzo: 60, durata: '10 ingressi' }, { nome: 'Acquafitness mensile', prezzo: 55, durata: '1 mese' },
      { nome: 'Agonismo annuale', prezzo: 480, durata: '12 mesi' }
    ],
    notizie: [
      { titolo: 'Iscrizioni aperte al secondo turno di corsi', data: giorni(-2), testo: 'Dal mese prossimo partono i nuovi corsi di scuola nuoto: prenota la prova di livello dal sito.' },
      { titolo: 'Trofeo regionale: sei medaglie', data: giorni(-9), testo: 'La squadra agonistica torna con due ori, tre argenti e un bronzo. Complimenti a tutti gli atleti!' },
      { titolo: 'Chiusura per manutenzione', data: giorni(-25), testo: 'La vasca didattica resterà chiusa un giorno per la manutenzione ordinaria.' }
    ],
    numeri: [['6', 'corsie da 25 m'], ['650', 'iscritti'], ['30', 'corsi a settimana'], ['15', 'istruttori FIN']]
  };

  D.aurora = {
    id: 'aurora', nome: 'Aurora Sport', sottotitolo: 'Pallavolo · Basket · Settore giovanile', tipo: 'Polisportiva di squadra',
    citta: 'Pontecagnano', indirizzo: 'Via dello Sport 9, Pontecagnano Faiano', tel: '089 000 778', wa: '390000000000',
    stile: 'vivace', colori: { p: '#2d1b69', s: '#ff5a36', bg: '#fff8f2' },
    claim: 'Una squadra, tutta la città.',
    descr: 'Polisportiva dilettantistica con pallavolo e basket dal minivolley alla prima squadra: allenatori qualificati, palestra comunale e tanta passione.',
    etichette: { iscritti: 'Atleti', attivita: 'Squadre', spazi: 'Palestre', unita: 'atleti' },
    spazi: ['PalaAurora · campo A', 'PalaAurora · campo B', 'Palestra scuola Leopardi'],
    attivita: [
      { id: 'mini', nome: 'Minivolley', cat: 'Pallavolo', istr: 'Chiara Gallo', spazio: 'Palestra scuola Leopardi', giorni: [2, 4], ora: '16:30', durata: 75, posti: 22 },
      { id: 'u13f', nome: 'Under 13 femminile', cat: 'Pallavolo', istr: 'Chiara Gallo', spazio: 'PalaAurora · campo A', giorni: [1, 3, 5], ora: '17:00', durata: 90, posti: 16 },
      { id: 'u16f', nome: 'Under 16 femminile', cat: 'Pallavolo', istr: 'Nicola Conte', spazio: 'PalaAurora · campo A', giorni: [1, 3, 5], ora: '18:30', durata: 90, posti: 15 },
      { id: 'sdf', nome: 'Serie D femminile', cat: 'Pallavolo', istr: 'Nicola Conte', spazio: 'PalaAurora · campo A', giorni: [2, 4, 5], ora: '20:00', durata: 120, posti: 14 },
      { id: 'mb', nome: 'Minibasket', cat: 'Basket', istr: 'Federico Rizzo', spazio: 'PalaAurora · campo B', giorni: [2, 4], ora: '17:00', durata: 75, posti: 24 },
      { id: 'u15m', nome: 'Under 15 maschile', cat: 'Basket', istr: 'Federico Rizzo', spazio: 'PalaAurora · campo B', giorni: [1, 3, 5], ora: '18:15', durata: 90, posti: 15 },
      { id: 'pm', nome: 'Prima squadra basket', cat: 'Basket', istr: 'Antonio Vitale', spazio: 'PalaAurora · campo B', giorni: [1, 3, 5], ora: '20:30', durata: 120, posti: 14 }
    ],
    abbonamenti: [
      { nome: 'Quota annuale minivolley/minibasket', prezzo: 280, durata: 'stagione' }, { nome: 'Quota annuale giovanili', prezzo: 380, durata: 'stagione' },
      { nome: 'Quota prima squadra', prezzo: 200, durata: 'stagione' }, { nome: 'Rata trimestrale giovanili', prezzo: 130, durata: '3 mesi' }
    ],
    partite: [
      { quando: giorni(3), ora: '15:00', squadra: 'Under 13 femminile', avversario: 'Volley Picentini', casa: true, campo: 'PalaAurora · campo A' },
      { quando: giorni(3), ora: '18:00', squadra: 'Serie D femminile', avversario: 'Pallavolo Costiera', casa: false, campo: 'Palazzetto di Amalfi' },
      { quando: giorni(4), ora: '10:30', squadra: 'Under 15 maschile', avversario: 'Basket Irno', casa: true, campo: 'PalaAurora · campo B' },
      { quando: giorni(4), ora: '18:30', squadra: 'Prima squadra basket', avversario: 'Virtus Sele', casa: false, campo: 'PalaSele' },
      { quando: giorni(-4), ora: '18:00', squadra: 'Serie D femminile', avversario: 'Volley Bellizzi', casa: true, campo: 'PalaAurora · campo A', risultato: '3-1' },
      { quando: giorni(-3), ora: '18:30', squadra: 'Prima squadra basket', avversario: 'Polisportiva Eboli', casa: true, campo: 'PalaAurora · campo B', risultato: '78-71' },
      { quando: giorni(-3), ora: '10:30', squadra: 'Under 15 maschile', avversario: 'Cestistica Agropoli', casa: false, campo: 'PalaCilento', risultato: '54-60' }
    ],
    notizie: [
      { titolo: 'Serie D, vittoria in rimonta', data: giorni(-4), testo: 'Le ragazze di coach Conte battono il Volley Bellizzi 3-1 davanti a un PalaAurora pieno.' },
      { titolo: 'Open day minivolley e minibasket', data: giorni(-10), testo: 'Due pomeriggi di prova gratuita per bambini dai 6 ai 10 anni: iscrizioni dal sito.' },
      { titolo: 'Nuove divise per il settore giovanile', data: giorni(-18), testo: 'Grazie ai nostri sponsor tutte le squadre giovanili avranno il kit completo per la stagione.' }
    ],
    numeri: [['7', 'squadre'], ['210', 'atleti'], ['2', 'sport'], ['25', 'anni di storia']]
  };

  D.forma.iscritti = iscritti(186, { etaMin: 18, etaMax: 68, quotaF: .62, abbonamenti: D.forma.abbonamenti, attivita: D.forma.attivita });
  D.acqua.iscritti = iscritti(214, { etaMin: 5, etaMax: 70, quotaF: .52, abbonamenti: D.acqua.abbonamenti, attivita: D.acqua.attivita });
  D.aurora.iscritti = iscritti(158, { etaMin: 6, etaMax: 34, quotaF: .55, abbonamenti: D.aurora.abbonamenti, attivita: D.aurora.attivita });

  // posti occupati nella prossima lezione: alcuni corsi pieni, altri con posti liberi
  Object.values(D).forEach(c => c.attivita.forEach((a, i) => {
    const f = [1, .75, .5, .9, .62, 1, .4, .85, .7][i % 9];
    a.occupati = Math.max(1, Math.min(a.posti, Math.round(a.posti * f)));
    a.attesa = a.occupati >= a.posti && a.posti > 1 ? 1 + (i % 4) : 0;
  }));
  window.CCC = { DATI: D, oggi, giorni };
})();
