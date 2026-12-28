/* Motore dei siti di esempio Clubbino: ogni voce del menu è una pagina */
(()=>{
const D=window.Clubbino_DATI,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const GG=['Domenica','Lunedì','Martedì','Mercoledì','Giovedì','Venerdì','Sabato'],GB=['Dom','Lun','Mar','Mer','Gio','Ven','Sab'],MM=['gen','feb','mar','apr','mag','giu','lug','ago','set','ott','nov','dic'];
const SPORT_LAB={palestra:'Palestra',tennis:'Tennis',padel:'Padel',pallavolo:'Pallavolo',calcio:'Calcio',basket:'Basket',piscina:'Piscina',danza:'Danza',ritmica:'Ginnastica ritmica'};
const STILE0={palestra:'vivace',tennis:'elegante',padel:'moderna',pallavolo:'vivace',calcio:'vivace',basket:'moderna',piscina:'moderna',danza:'elegante',ritmica:'elegante'};
const q=new URLSearchParams(location.search);const sp=D[q.get('sport')]?q.get('sport'):'palestra';const C=D[sp];
const stile=['elegante','vivace','moderna'].includes(q.get('stile'))?q.get('stile'):STILE0[sp];const embed=!!q.get('embed');
const page=document.body.dataset.page||'home';
document.body.className=stile+(page==='home'?'':' inner')+(embed?' embed':'');
const R=document.documentElement.style;R.setProperty('--p',C.colori.p);R.setProperty('--s',C.colori.s);if(stile!=='moderna')R.setProperty('--bg',C.colori.bg);
const L=(p,h)=>p+'.html?sport='+sp+'&stile='+stile+(embed?'&embed=1':'')+(h||'');
const bg=u=>`style="background-image:url('${u}'),linear-gradient(135deg,color-mix(in srgb,var(--p) 85%,#000),color-mix(in srgb,var(--p) 55%,var(--s)))"`;
const K=C.court?'court':C.team?'team':'class';
const LAB={corsi:{class:'Corsi',court:'Scuola e corsi',team:'Squadre'}[K],orari:{class:'Orari',court:'Prenota un campo',team:'Allenamenti'}[K],abbonamenti:{class:'Abbonamenti',court:'Tessere e tariffe',team:'Iscrizioni'}[K],cta:{class:'Prenota',court:'Prenota un campo',team:'Prova gratis'}[K]};
const ICO={cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
 clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
 card:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19M6 15h4"/></svg>',
 ball:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M5 6c3 3 3 9 0 12M19 6c-3 3-3 9 0 12"/></svg>',
 wa:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.3-.4.3-.4.8-1.3.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.8 11.9 11.9 0 004.6 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 001.8-1.3 2.2 2.2 0 00.2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>'};
const arrow='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

/* date e calcoli */
const oggi=new Date();oggi.setHours(0,0,0,0);const dOf=k=>{const d=new Date(oggi);d.setDate(d.getDate()+k);return d};
const delGiorno=d=>C.attivita.filter(a=>a.giorni.includes(d.getDay())).sort((a,b)=>a.ora.localeCompare(b.ora));
const quando=k=>k===0?'Oggi':k===1?'Domani':GG[dOf(k).getDay()];
const prossime=(n)=>{const now=new Date(),hm=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0'),out=[];for(let k=0;k<7&&out.length<n;k++){delGiorno(dOf(k)).filter(a=>(k||a.ora>hm)&&a.posti>1).forEach(a=>{if(out.length<n)out.push({a,k})})}return out};
const staff=[...new Set(C.attivita.map(a=>a.istr).filter(x=>x&&x!=='—'))];
const fine=a=>{const[h,m]=a.ora.split(':').map(Number),e=new Date(0,0,0,h,m+a.durata);return String(e.getHours()).padStart(2,'0')+':'+String(e.getMinutes()).padStart(2,'0')};

/* testata, piede, barre */
document.title=(page==='home'?'':({corsi:LAB.corsi,orari:LAB.orari,abbonamenti:LAB.abbonamenti,partite:'Partite',notizie:'Notizie',contatti:'Contatti'}[page]+' · '))+C.nome;
const MENU=[['corsi',LAB.corsi],['orari',LAB.orari]].concat(K==='team'?[['partite','Partite']]:[]).concat([['abbonamenti',LAB.abbonamenti],['notizie','Notizie'],['contatti','Contatti']]);
document.body.insertAdjacentHTML('afterbegin',`<header id="hd"><div class="wrap in"><a class="brand" href="${L('index')}"><i>${esc(C.nome[0])}</i><span><b>${esc(C.nome)}</b><small>${esc(C.tipo)}</small></span></a>
<nav class="m" id="mnav">${MENU.map(([p,t])=>`<a href="${L(p)}"${p===page?' class="on"':''}>${esc(t)}</a>`).join('')}<a class="btn" href="${L('orari')}">${esc(LAB.cta)}</a></nav><button class="burger" id="burger" aria-label="Apri il menu">☰</button></div></header>`);
const main=$('#main');
const FOOT=`<footer><div class="wrap"><div class="fg"><div><h4>${esc(C.tipo)}</h4><p style="max-width:340px;opacity:.8;margin:0">${esc(C.descr)}</p></div>
<div><h4>Il sito</h4>${MENU.map(([p,t])=>`<a href="${L(p)}">${esc(t)}</a>`).join('')}</div>
<div><h4>Contatti</h4><a href="#" data-wa>WhatsApp segreteria</a><a href="tel:${esc(C.tel)}">${esc(C.tel)}</a><a href="${L('contatti')}">${esc(C.indirizzo)}</a></div></div>
<div class="big">${esc(C.nome)}.</div><div class="fr"><span>© ${new Date().getFullYear()} ${esc(C.nome)} · ASD affiliata · Privacy · Cookie</span><span>Sito e gestionale con <a href="/clubbino/" style="color:var(--s)">Clubbino</a></span></div></div></footer>
<div class="mbar"><a class="btn" href="${L('orari')}">${esc(LAB.cta)}</a><a class="btn o" href="#" data-wa>WhatsApp</a></div>
<div class="kdemo"><b><img src="/clubbino/assets/logo-clubbino.png" alt="">DEMO</b><select id="spSel" aria-label="Sport">${Object.keys(D).map(k=>`<option value="${k}"${k===sp?' selected':''}>${SPORT_LAB[k]}</option>`).join('')}</select><select id="stSel" aria-label="Stile"><option value="elegante">Stile Elegante</option><option value="vivace">Stile Vivace</option><option value="moderna">Stile Moderna</option></select><a href="/clubbino/demo/gestionale/">Gestionale ↗</a><a href="/clubbino/#demo">Clubbino</a></div>
<div class="modal" id="modal"><div class="mb" id="mb"></div></div>`;
main.insertAdjacentHTML('afterend',FOOT);
$('#stSel').value=stile;$('#spSel').onchange=e=>location.href=page.replace('home','index')+'.html?sport='+e.target.value;$('#stSel').onchange=e=>location.href=page.replace('home','index')+'.html?sport='+sp+'&stile='+e.target.value;
if(page==='partite'&&K!=='team')location.replace(L('index'));
$('#burger').onclick=()=>document.body.classList.toggle('menu');
const hd=$('#hd');const onS=()=>hd.classList.toggle('sc',scrollY>60||stile==='moderna'||page!=='home');addEventListener('scroll',onS,{passive:true});onS();

const pghead=(lab,t1,t2,p,img)=>`<section class="pghead"><div class="bgp ph" ${bg(img)}></div><div class="wrap"><div class="crumb"><a href="${L('index')}">${esc(C.nome)}</a> &nbsp;/&nbsp; ${esc(lab)}</div><h1>${esc(t1)} <em>${esc(t2)}</em></h1><p>${esc(p)}</p></div></section>`;
const ctaband=(t1,t2,b)=>`<section class="tight" style="padding-bottom:110px"><div class="wrap"><div class="ctaband rv"><h2>${esc(t1)} <em>${esc(t2)}</em></h2><a class="btn l" href="${L('orari')}">${esc(b||LAB.cta)} <span class="ar">→</span></a></div></div></section>`;
const H=C.foto.hero,G=C.foto.gal,N=C.foto.news;
let h='';

/* ================= HOME ================= */
if(page==='home'){
 const pr=prossime(3);
 h+=`<section class="hero"><div class="slides">${H.map((u,i)=>`<div class="ph${i?'':' on'}" ${bg(u)}></div>`).join('')}</div><div class="wrap"><div class="in"><div>
 <p class="lab">${esc(C.tipo)} · ${esc(C.citta)}</p><h1><span class="ln"><span>${esc(C.claim[0])}</span></span><span class="ln"><span><em>${esc(C.claim[1])}</em></span></span></h1>
 <div class="row"><p class="lead">${esc(C.descr)}</p><div class="cta"><a class="btn ${stile==='moderna'?'':'l'}" href="${L('orari')}">${esc(LAB.cta)} <span class="ar">→</span></a><a class="btn o" href="${L('corsi')}">${esc(LAB.corsi)}</a></div></div>
 <div class="today"><div><small>${pr[0]?quando(pr[0].k)+' alle '+pr[0].a.ora:'Orari'}</small><b>${pr[0]?esc(pr[0].a.nome):esc(C.orari.split(' · ')[0])}</b></div><div><small>Orari</small><b>${esc(C.orari.split(' · ')[0])}</b></div><div><small>Dove siamo</small><b>${esc(C.indirizzo.split(',')[0])}</b></div></div>
 <div class="dots">${H.map((_,i)=>`<button class="${i?'':'on'}" data-i="${i}" aria-label="Foto ${i+1}"></button>`).join('')}</div></div>
 <div class="hpic"><div class="sp">${H.map((u,i)=>`<div class="ph${i?'':' on'}" ${bg(u)}></div>`).join('')}</div>${pr[0]?`<div class="fl a"><i>✓</i><span><small>${quando(pr[0].k)} · ${pr[0].a.ora}</small><b>${esc(pr[0].a.nome)}</b></span></div>`:''}<div class="fl b"><i>★</i><span><b>${C.attivita.length} ${K==='team'?'squadre':'attività'}</b><small>a settimana</small></span></div></div></div></div></section>`;
 h+=`<div class="quick"><div class="wrap">
 <a href="${L('orari')}"><i>${ICO.cal}</i><span><b>${esc(LAB.cta)}</b><span>${K==='team'?'Un allenamento con la squadra':'In un minuto, dal telefono'}</span></span></a>
 <a href="${L(K==='team'?'partite':'orari')}"><i>${K==='team'?ICO.ball:ICO.clock}</i><span><b>${K==='team'?'Partite':K==='court'?'Campi liberi':'Orari di oggi'}</b><span>${K==='team'?'Calendario e risultati':'Posti liberi in tempo reale'}</span></span></a>
 <a href="${L('abbonamenti')}"><i>${ICO.card}</i><span><b>${esc(LAB.abbonamenti)}</b><span>Prezzi chiari, anche a rate</span></span></a>
 <a href="#" data-wa><i>${ICO.wa}</i><span><b>Scrivici su WhatsApp</b><span>Risponde la segreteria</span></span></a></div></div>`;
 h+=`<div class="band"><div class="tr">${[0,1].map(()=>C.band.map(b=>`<span>${esc(b)}</span>`).join('')).join('')}</div></div>`;
 const iscr={palestra:1200,tennis:420,padel:650,pallavolo:210,calcio:260,basket:180,piscina:900,danza:240,ritmica:120}[sp];
 h+=`<section class="manif"><div class="wrap rv"><p class="lab">La nostra filosofia</p><p class="q">${esc(C.manif[0])}<em>${esc(C.manif[1])}</em>${esc(C.manif[2])}</p><small>— ${esc(C.firma)}</small>
 <div class="nums"><div><b data-n="${iscr}">0</b><span>iscritti</span></div><div><b data-n="${C.attivita.length}">0</b><span>${K==='team'?'squadre':'attività'}</span></div><div><b data-n="${staff.length}">0</b><span>${K==='team'?'allenatori':'istruttori'}</span></div><div><b data-n="${C.cats.length}">0</b><span>${K==='team'?'categorie':'discipline'}</span></div></div></div></section>`;
 h+=`<section class="tight"><div class="wrap"><div class="sh rv"><div><p class="lab">${esc(LAB.corsi)}</p><h2>Scegli la tua <em>strada.</em></h2></div><p>${K==='team'?'Dal primo allenamento alla prima squadra: c\'è un gruppo pronto ad accoglierti.':'Trova l\'attività giusta per te, per il tuo livello e per i tuoi orari.'}</p></div>
 <div class="cards3">${C.cats.slice(0,3).map(c=>`<a class="dcard rv" href="${L('corsi','#'+encodeURIComponent(c.c))}"><div class="bgp ph" ${bg(c.img)}></div><span class="go">${arrow}</span><div><small>${esc(c.liv)}</small><h3>${esc(c.t[0])} <em>${esc(c.t[1])}</em></h3><p>${esc(c.d)}</p></div></a>`).join('')}</div></div></section>`;
 if(K!=='court')h+=`<section class="orari"><div class="wrap"><div class="sh rv"><div><p class="lab">${K==='team'?'Questa settimana':'Prossime attività'}</p><h2>${K==='team'?'In <em>campo.</em>':'Ti aspettiamo <em>presto.</em>'}</h2></div><p>I posti si aggiornano in tempo reale. Prenoti in un minuto, anche dal telefono.</p></div>
 <div class="next">${pr.map(x=>`<div class="nx rv" style="background:rgba(255,255,255,.05);border-color:rgba(255,255,255,.1);color:inherit"><small>${quando(x.k)} · ${x.a.ora}</small><b>${esc(x.a.nome)}</b><span style="color:inherit;opacity:.7">${esc(x.a.istr)} · ${esc(x.a.spazio)}</span><a class="btn" href="${L('orari')}">${esc(LAB.cta)}</a></div>`).join('')}</div></div></section>`;
 else h+=`<section class="orari"><div class="wrap"><div class="sh rv"><div><p class="lab">Campi liberi oggi</p><h2>Il tuo campo, <em>adesso.</em></h2></div><p>${esc(C.tariffe)}. Prenoti con il tuo account Google e ricevi la conferma su WhatsApp.</p></div><div id="gridH"></div><p style="margin-top:20px"><a class="btn" href="${L('orari')}">Vedi tutti i giorni <span class="ar">→</span></a></p></div></section>`;
 h+=`<section><div class="wrap"><div class="sh rv"><div><p class="lab">I nostri spazi</p><h2>Vieni a <em>vederci.</em></h2></div><p>Ogni spazio è curato nei dettagli, perché allenarsi sia un piacere.</p></div><div class="gal rv">${G.map(g=>`<div><div class="bgp ph" ${bg(g[0])}></div><span><small>${esc(g[2])}</small><b>${esc(g[1])}</b></span></div>`).join('')}</div></div></section>`;
 h+=`<section class="tight"><div class="wrap"><div class="sh rv"><div><p class="lab">Notizie</p><h2>Dalla nostra <em>casa.</em></h2></div><a class="btn o" href="${L('notizie')}">Tutte le notizie</a></div><div class="news">${C.news.map((n,i)=>newsCard(n,i)).join('')}</div></div></section>`;
 h+=ctaband('Il primo passo','è il più facile.');
}
function newsCard(n,i){const d=dOf(-(i*6+2));return `<button class="nw rv" data-art="${i}"><div class="im"><div class="ph" ${bg(N[i%N.length])}></div></div><div class="t"><small>${d.getDate()} ${MM[d.getMonth()]} ${d.getFullYear()}</small><h3>${esc(n[0])}</h3><p>${esc(n[1])}</p></div></button>`}

/* ================= CORSI / SQUADRE ================= */
if(page==='corsi'){
 h+=pghead(LAB.corsi,K==='team'?'Le nostre':'Trova la tua',K==='team'?'squadre.':'attività.',K==='team'?'Ogni età ha la sua squadra: allenatori qualificati, gruppi per livello e tanta voglia di stare insieme.':'Programmi pensati per ogni livello, seguiti da istruttori qualificati. Scegli, prova e prenota.',C.cats[0].img);
 h+=`<section><div class="wrap"><div class="disc">${C.cats.map(c=>{const Ls=C.attivita.filter(a=>a.cat===c.c);const mx=Math.max(...Ls.map(a=>a.posti)),du=[...new Set(Ls.map(a=>a.durata))].sort((a,b)=>a-b);
 return `<div class="dz rv" id="${esc(c.c)}"><div class="pic ph" ${bg(c.img)}><span>${Ls.length} ${K==='team'?(Ls.length===1?'squadra':'squadre'):(Ls.length===1?'corso':'corsi')}</span></div><div><p class="lab">${esc(c.c)}</p><h2>${esc(c.t[0])} <em>${esc(c.t[1])}</em></h2><p class="d">${esc(c.d)}</p>
 <div class="spec"><div><small>${K==='team'?'Atleti per gruppo':'Posti'}</small><b>${mx===1?'Individuale':'fino a '+mx}</b></div><div><small>Durata</small><b>${du.join('–')} minuti</b></div><div><small>Livello</small><b>${esc(c.liv)}</b></div><div><small>Ideale per</small><b>${esc(c.id)}</b></div></div>
 <ul class="clist">${Ls.map(a=>`<li><b>${esc(a.nome)}</b><span>${a.giorni.map(g=>GB[g]).join(' · ')} · ${a.ora}${a.istr!=='—'?' · '+esc(a.istr):''}</span></li>`).join('')}</ul>
 <a class="btn" href="${L('orari','#'+encodeURIComponent(c.c))}">${K==='team'?'Prenota una prova':'Vedi i posti liberi'} <span class="ar">→</span></a></div></div>`}).join('')}</div></div></section>`;
 h+=`<section class="tight"><div class="wrap"><div class="sh rv"><div><p class="lab">${K==='team'?'Allenatori':'Lo staff'}</p><h2>Persone, prima che <em>${K==='team'?'allenatori.':'istruttori.'}</em></h2></div><p>Qualificati, aggiornati e soprattutto presenti: ti seguono dal primo giorno.</p></div>
 <div class="staff">${staff.map(n=>{const Ls=C.attivita.filter(a=>a.istr===n);return `<div class="sf rv"><div class="av">${esc(n.split(' ').map(x=>x[0]).join(''))}</div><b>${esc(n)}</b><small>${esc([...new Set(Ls.map(a=>a.cat))].join(' · '))}</small></div>`}).join('')}</div></div></section>`;
 h+=ctaband(K==='team'?'Vieni a provare,':'La prima lezione',K==='team'?'è gratis.':'ti aspetta.');
}

/* ================= ORARI / PRENOTA ================= */
if(page==='orari'){
 h+=pghead(LAB.orari,K==='court'?'Prenota il tuo':K==='team'?'Allenamenti e':'Orari e posti',K==='court'?'campo.':K==='team'?'prove.':'liberi.',K==='court'?'Scegli giorno, campo e ora: la prenotazione arriva subito in segreteria e la conferma ti arriva su WhatsApp.':K==='team'?'Scegli il giorno e prenota un allenamento di prova gratuito: l\'allenatore ti aspetta in campo.':'Scegli il giorno, guarda i posti liberi e prenota. Se è tutto pieno, mettiti in lista d\'attesa.',H[1]||H[0]);
 const days=[...Array(7)].map((_,k)=>dOf(k)),cats=[...new Set(C.attivita.map(a=>a.cat))];
 h+=`<section class="orari"><div class="wrap"><div class="ctl"><div class="days" id="days">${days.map((d,k)=>`<button class="${k?'':'on'}" data-k="${k}"><small>${k?GB[d.getDay()]:'Oggi'}</small><b>${d.getDate()}</b></button>`).join('')}</div>
 ${K==='court'?`<div style="opacity:.75;font-size:14px">${esc(C.tariffe)}</div>`:`<div class="fil" id="fil"><button class="on" data-c="">Tutti</button>${cats.map(c=>`<button data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div>`}</div>
 <div id="cols" class="${K==='court'?'':'cols'}"></div><div class="legend">${K==='court'?'<span>■ Libero: tocca per prenotare</span><span>□ Occupato</span>':'<span>● Posti liberi</span><span>● Ultimi posti</span><span>● Completo, lista d\'attesa</span>'}</div>
 ${K==='court'?`<h2 style="font-size:clamp(32px,3.6vw,46px);margin:70px 0 24px">Scuola e <em>lezioni</em></h2><div class="cols" id="cols2"></div>`:''}</div></section>`;
 h+=ctaband('Hai bisogno','di una mano?','Scrivici');
}

/* ================= PARTITE ================= */
if(page==='partite'&&K==='team'){
 const P=C.partite.map(x=>({cat:x[0],casa:x[1],osp:x[2],d:dOf(x[3]),ora:x[4],campo:x[5],inCasa:x[6],ris:x[7]}));
 const gm=g=>`<div class="gm rv"><div class="dt"><b>${g.d.getDate()}</b><small>${MM[g.d.getMonth()]}</small></div><div><div class="n">${esc(g.casa)} – ${esc(g.osp)}</div><div class="d">${esc(g.cat)} · ${g.ora?g.ora+' · ':''}${esc(g.campo)}</div></div>${g.ris?`<span class="sc">${esc(g.ris)}</span>`:`<span class="pill">${g.inCasa?'In casa':'Trasferta'}</span>`}</div>`;
 h+=pghead('Partite','Partite e','risultati.','Calendario, risultati e classifica di tutte le squadre, aggiornati dalla segreteria subito dopo ogni partita.',H[2]||H[0]);
 h+=`<section><div class="wrap"><div class="games"><div><p class="lab">Prossime partite</p>${P.filter(g=>!g.ris).map(gm).join('')}</div><div><p class="lab">Ultimi risultati</p>${P.filter(g=>g.ris).map(gm).join('')}</div></div>
 <div class="sh rv" style="margin:90px 0 30px"><div><p class="lab">Prima squadra</p><h2>La <em>classifica.</em></h2></div><p>Aggiornata dopo ogni giornata di campionato.</p></div>
 <table class="clas rv"><thead><tr><th>#</th><th>Squadra</th><th>Punti</th></tr></thead><tbody>${C.classifica.map((r,i)=>`<tr class="${r[0]===C.partite[0][1]?'me':''}"><td>${i+1}</td><td>${esc(r[0])}</td><td>${r[1]}</td></tr>`).join('')}</tbody></table></div></section>`;
 h+=ctaband('Vieni a fare','il tifo!','Il calendario');
}

/* ================= ABBONAMENTI ================= */
if(page==='abbonamenti'){
 h+=pghead(LAB.abbonamenti,K==='team'?'Entra in':'La tua tessera,',K==='team'?'squadra.':'i tuoi vantaggi.',K==='team'?'Quote per tutta la stagione, anche a rate. Kit e assicurazione compresi, certificato medico gestito dalla segreteria.':'Prezzi chiari, senza sorprese. Paghi in segreteria, con carta o con bonifico, anche a rate: la ricevuta arriva su WhatsApp.',H[0]);
 h+=`<section><div class="wrap memb"><div class="rv"><div class="tess"><span class="chip"></span><div><div class="tn">${esc(C.nome)}</div><small>${K==='team'?'Tessera atleta':'Tessera socio'} · stagione ${oggi.getFullYear()}/${oggi.getFullYear()+1-2000}</small></div><div class="bt"><div><small>Intestata a</small><br><b>Il tuo nome</b></div><small>N. ${sp.slice(0,2).toUpperCase()}-0001</small></div></div></div>
 <div class="rv"><p class="lab">Come funziona</p><h2 style="font-size:clamp(38px,4.4vw,58px)">Semplice, <em>dall'inizio.</em></h2><ul class="clist" style="margin-top:24px"><li><b>1 · Scegli la formula</b><span>anche dal telefono</span></li><li><b>2 · Porta il certificato medico</b><span>ti avvisiamo prima della scadenza</span></li><li><b>3 · Paga come preferisci</b><span>contanti, carta o bonifico, anche a rate</span></li><li><b>4 · Prenota e allenati</b><span>con il tuo account Google</span></li></ul></div></div></section>`;
 h+=`<section class="tight"><div class="wrap"><div class="sh rv"><div><p class="lab">Listino</p><h2>Le nostre <em>formule.</em></h2></div><p>${esc(C.tariffe||'Tutti i prezzi comprendono l\'assicurazione. Quota associativa annuale a parte dove indicato.')}</p></div>
 <div class="prices">${C.ab.map((a,i)=>`<div class="pc rv${i===1?' hot':''}"><small>${esc(a[1])}</small><b>${esc(a[0])}</b><div class="pr">${a[2]?'€ '+a[2]:'Gratis'}</div><a class="btn ${i===1?'l':''}" href="#" data-wa>${a[2]?'Richiedi':'Prenota la prova'}</a></div>`).join('')}</div></div></section>`;
 h+=`<section class="tight"><div class="wrap"><div class="sh rv"><div><p class="lab">Domande frequenti</p><h2>Prima di <em>iniziare.</em></h2></div></div><div class="faq rv">
 <details open><summary>Serve il certificato medico?</summary><p>Sì: per le attività non agonistiche basta il certificato del medico di base, per l'agonismo quello di medicina sportiva. La segreteria ti avvisa su WhatsApp un mese prima della scadenza.</p></details>
 <details><summary>Posso pagare a rate?</summary><p>Sì, le formule annuali e di stagione si possono dividere in rate. Ogni pagamento ha la sua ricevuta, che ti arriva anche su WhatsApp.</p></details>
 <details><summary>Come prenoto ${K==='court'?'un campo':'una lezione'}?</summary><p>Dalla pagina ${esc(LAB.orari)}: accedi con il tuo account Google, scegli e confermi. La prenotazione arriva subito in segreteria.</p></details>
 <details><summary>Posso fare una prova?</summary><p>Certo: la prima ${K==='team'?'settimana di allenamenti':'lezione'} è gratuita. Prenotala dal sito o scrivici su WhatsApp.</p></details></div></div></section>`;
 h+=ctaband('Pronto a','iniziare?');
}

/* ================= NOTIZIE ================= */
if(page==='notizie'){
 h+=pghead('Notizie','Notizie ed','eventi.','Novità, risultati ed eventi della società, sempre aggiornati.',N[0]);
 h+=`<section><div class="wrap"><div class="news big">${C.news.concat([['Orari delle festività','Nei giorni festivi la segreteria segue l\'orario ridotto: trovi tutto nella pagina Contatti.'],['Grazie ai nostri sponsor','Un ringraziamento speciale alle attività del territorio che sostengono la nostra società.'],['Nuovo sito online','Da oggi prenoti, paghi e ricevi gli avvisi direttamente online, anche dal telefono.']]).map((n,i)=>newsCard(n,i)).join('')}</div></div></section>`;
}

/* ================= CONTATTI ================= */
if(page==='contatti'){
 h+=pghead('Contatti','Vieni a','trovarci.','Siamo qui per ogni domanda: scrivici su WhatsApp, chiamaci o passa in segreteria.',G[0][0]);
 h+=`<section><div class="wrap cont"><div class="rv"><div class="rows"><div><small>Indirizzo</small><span>${esc(C.indirizzo)}</span></div><div><small>Telefono</small><span>${esc(C.tel)}</span></div><div><small>WhatsApp</small><span><a href="#" data-wa>Scrivi alla segreteria</a></span></div><div><small>Orari</small><span>${esc(C.orari)}</span></div></div>
 <form class="form" id="frm"><label>Nome<input required placeholder="Il tuo nome"></label><label>Telefono<input required placeholder="Cellulare" inputmode="tel"></label><label class="w">Sono interessato a<select>${C.cats.map(c=>`<option>${esc(c.c)}</option>`).join('')}<option>Altro</option></select></label><label class="w">Messaggio<textarea placeholder="Scrivi qui la tua domanda"></textarea></label><button class="btn w" style="grid-column:1/-1">Invia la richiesta</button></form></div>
 <div class="map rv"><svg viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice"><rect width="600" height="420" fill="#ebe7df"/><path d="M0 300 C120 260 220 330 340 280 S540 250 600 270 V420 H0z" fill="#dfe8e4"/>${[60,150,250,360,470,560].map(x=>`<path d="M${x} 0 L${x-40} 420" stroke="#fff" stroke-width="${x===250?14:7}"/>`).join('')}${[70,160,240,330].map(y=>`<path d="M0 ${y} L600 ${y+30}" stroke="#fff" stroke-width="${y===160?14:7}"/>`).join('')}<rect x="270" y="190" width="60" height="44" rx="4" fill="#d9d2c5"/><circle cx="300" cy="190" r="17" fill="${C.colori.s}"><animate attributeName="r" values="17;21;17" dur="2s" repeatCount="indefinite"/></circle><circle cx="300" cy="190" r="6" fill="#fff"/></svg>
 <div class="pinc"><small>${esc(C.tipo)}</small><b>${esc(C.nome)}</b><small>${esc(C.indirizzo)}</small></div></div></div></section>`;
}

main.innerHTML=h;

/* ================= INTERAZIONI ================= */
/* nome grande nel piede: sempre tutto visibile */
const big=$('footer .big');const fitBig=()=>{if(!big)return;big.style.fontSize='';let f=parseFloat(getComputedStyle(big).fontSize);while(big.scrollWidth>big.clientWidth+2&&f>24){f-=2;big.style.fontSize=f+'px'}};fitBig();addEventListener('resize',fitBig);document.fonts&&document.fonts.ready.then(fitBig);
/* diapositive hero */
const sl=$$('.hero .slides div'),sl2=$$('.hpic .sp div'),dt=$$('.dots button');let si=0;
const show=i=>{si=i;[sl,sl2,dt].forEach(arr=>arr.forEach((x,k)=>x.classList.toggle('on',k===i)))};
if(sl.length>1){let t=setInterval(()=>show((si+1)%sl.length),5200);dt.forEach(b=>b.onclick=()=>{clearInterval(t);show(+b.dataset.i);t=setInterval(()=>show((si+1)%sl.length),5200)})}
/* contatori */
const cnt=el=>{const n=+el.dataset.n,t0=performance.now();const f=t=>{const p=Math.min(1,(t-t0)/1400);el.textContent=Math.round(n*(1-Math.pow(1-p,3))).toLocaleString('it-IT');if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
/* comparsa */
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');x.target.querySelectorAll('[data-n]').forEach(cnt);io.unobserve(x.target)}}),{threshold:.12});
$$('.rv').forEach((el,i)=>{el.style.transitionDelay=(i%3)*70+'ms';io.observe(el)});
if(embed)$$('.rv').forEach(el=>{el.classList.add('in');el.querySelectorAll('[data-n]').forEach(x=>x.textContent=(+x.dataset.n).toLocaleString('it-IT'))});

/* orari a corsi */
let dk=0,cf=decodeURIComponent(location.hash.slice(1))||'';
const row=a=>{const n=a.occupati,free=a.posti-n,full=free<=0,lo=!full&&free<=2;
 return `<div class="sl"><div class="h"><b>${a.ora}</b><small>– ${fine(a)}</small></div><div><div class="n"><span class="tg">${esc(a.cat)}</span>${esc(a.nome)}</div><div class="d">${a.istr!=='—'?esc(a.istr)+' · ':''}${esc(a.spazio)}</div>${K==='team'?'<div class="seat s-ok"><i style="--w:100%"></i>Prova gratuita disponibile</div>':`<div class="seat ${full?'s-full':lo?'s-lo':'s-ok'}"><i style="--w:${Math.min(100,Math.round(n/a.posti*100))}%"></i>${a.posti===1?(full?'Già prenotata':'Disponibile'):full?'Completo · '+(a.attesa||1)+' in attesa':lo?'Ultimi '+free+' posti':free+' posti liberi'}</div>`}</div><button class="${full&&K!=='team'?'w':''}" data-a="${a.id}">${K==='team'?'Prova gratis':full?'Lista d\'attesa':'Prenota'}</button></div>`};
function drawO(){const box=K==='court'?$('#cols2'):$('#cols');if(!box)return;const d=dOf(dk);const Ls=delGiorno(d).filter(a=>!cf||a.cat===cf);
 const Mo=Ls.filter(a=>a.ora<'14:00'),Po=Ls.filter(a=>a.ora>='14:00');
 const col=(t,r,arr)=>`<div><div class="colh"><b>${t}</b><small>${r}</small></div>${arr.length?arr.map(row).join(''):`<div class="empty">${K==='team'?'Nessun allenamento':'Nessuna attività'} in questa fascia</div>`}</div>`;
 box.innerHTML=Ls.length?col('Mattina','07:00 – 14:00',Mo)+col('Pomeriggio e sera','14:00 – 23:00',Po):`<div class="empty" style="grid-column:1/-1">${GG[d.getDay()]}: nulla in programma${cf?' per '+esc(cf):''}. Scegli un altro giorno.</div>`;
 if(K==='court')drawG($('#cols'),dk)}
/* griglia campi */
const occ=(c,hh,k)=>((c*7+hh*3+k*5+sp.length)%5)<2;
function drawG(box,k){if(!box)return;const ore=[];for(let x=8;x<23;x+=C.nome.includes('Padel')?1.5:1)ore.push(x);const fmt=x=>String(Math.floor(x)).padStart(2,'0')+':'+(x%1?'30':'00');const now=new Date().getHours();
 box.innerHTML=`<div class="grid"><table><thead><tr><th>Campo</th>${ore.map(o=>`<th>${fmt(o)}</th>`).join('')}</tr></thead><tbody>${C.campi.map((c,ci)=>`<tr><td>${esc(c)}</td>${ore.map(o=>{const x=occ(ci,o,k)||(k===0&&o<=now);return `<td><button class="slot${x?' x':''}" ${x?'disabled':''} data-c="${ci}" data-o="${fmt(o)}">${x?'—':'Libero'}</button></td>`}).join('')}</tr>`).join('')}</tbody></table></div>`}
if(page==='orari'){drawO();if(cf)$$('#fil button').forEach(x=>x.classList.toggle('on',x.dataset.c===cf));
 $('#days').onclick=e=>{const b=e.target.closest('button');if(!b)return;dk=+b.dataset.k;$$('#days button').forEach(x=>x.classList.toggle('on',x===b));drawO()};
 const fl=$('#fil');if(fl)fl.onclick=e=>{const b=e.target.closest('button');if(!b)return;cf=b.dataset.c;$$('#fil button').forEach(x=>x.classList.toggle('on',x===b));drawO()}}
if(page==='home'&&K==='court')drawG($('#gridH'),0);

/* modali e prenotazioni */
const M=(x,w)=>{$('#mb').className='mb'+(w?' wide':'');$('#mb').innerHTML=x;$('#modal').classList.add('on')};const close=()=>$('#modal').classList.remove('on');
$('#modal').onclick=e=>{if(e.target.id==='modal'||e.target.closest('[data-x]'))close()};
let user=null;const G0='<svg viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
function login(next){M(`<div class="steps"><i class="on"></i><i></i><i></i></div><h3>Accedi per continuare</h3><p>Le prenotazioni sono riservate agli iscritti di ${esc(C.nome)}. Basta il tuo account Google: niente password da ricordare.</p><button class="g-btn" id="gl">${G0}Continua con Google</button><p style="font-size:12.5px;margin:14px 0 0;text-align:center">Nella demo l'accesso è simulato.</p>`);$('#gl').onclick=()=>{user='Giulia';next()}}
function fatto(t,s){M(`<div class="steps"><i class="on"></i><i class="on"></i><i class="on"></i></div><div class="okc">✓</div><h3 style="text-align:center">${t}</h3><p style="text-align:center">${s}</p><button class="btn" data-x>Perfetto</button>`)}
function prenota(aid){if(!user)return login(()=>prenota(aid));const a=C.attivita.find(x=>x.id===aid),d=dOf(dk),full=a.posti-a.occupati<=0&&K!=='team';
 M(`<div class="steps"><i class="on"></i><i class="on"></i><i></i></div><h3>Ciao ${user}, confermi?</h3><p>${quando(dk)}, ${d.getDate()} ${MM[d.getMonth()]} alle ${a.ora}</p><div class="opt on"><span><b>${esc(a.nome)}</b><br><small style="color:#777">${esc(a.spazio)}${a.istr!=='—'?' · '+esc(a.istr):''}</small></span><small>${K==='team'?'gratis':full?'lista d\'attesa':(a.posti-a.occupati)+' posti'}</small></div><button class="btn" id="cf">${K==='team'?'Prenota la prova gratuita':full?'Mettimi in lista d\'attesa':'Conferma la prenotazione'}</button>`);
 $('#cf').onclick=()=>{if(!full&&K!=='team')a.occupati++;drawO();fatto(K==='team'?'Prova prenotata':full?'Sei in lista d\'attesa':'Prenotazione confermata',`${esc(a.nome)} · ${quando(dk)} ore ${a.ora}<br>${full?'Se si libera un posto ti scriviamo su WhatsApp.':'La segreteria la riceve subito e ti conferma su WhatsApp.'}`)}}
function campo(ci,o){if(!user)return login(()=>campo(ci,o));const d=dOf(dk);
 M(`<div class="steps"><i class="on"></i><i class="on"></i><i></i></div><h3>Prenota ${esc(C.campi[ci])}</h3><p>${quando(dk)}, ${d.getDate()} ${MM[d.getMonth()]} alle ${o}</p><div class="opt on"><span><b>Partita ${C.nome.includes('Padel')?'da 90 minuti':'da 60 minuti'}</b><br><small style="color:#777">${esc(C.tariffe)}</small></span></div><div class="opt"><span><b>Lezione con il maestro</b><br><small style="color:#777">Il maestro riceve la richiesta</small></span></div><button class="btn" id="cf">Conferma</button>`);
 $$('.opt').forEach(x=>x.onclick=()=>$$('.opt').forEach(y=>y.classList.toggle('on',y===x)));$('#cf').onclick=()=>{fatto('Campo prenotato',`${esc(C.campi[ci])} · ${quando(dk)} ore ${o}<br>Ti arriva la conferma su WhatsApp.`);const b=document.querySelector(`.slot[data-c="${ci}"][data-o="${o}"]`);if(b){b.classList.add('x');b.disabled=true;b.textContent='Tuo'}}}
document.addEventListener('click',e=>{
 const b=e.target.closest('.sl button');if(b){prenota(b.dataset.a);return}
 const s=e.target.closest('.slot:not(.x)');if(s){campo(+s.dataset.c,s.dataset.o);return}
 const n=e.target.closest('[data-art]');if(n){const all=C.news.concat([['Orari delle festività','Nei giorni festivi la segreteria segue l\'orario ridotto.'],['Grazie ai nostri sponsor','Un grazie alle attività che ci sostengono.'],['Nuovo sito online','Da oggi prenoti, paghi e ricevi gli avvisi online.']]),i=+n.dataset.art,x=all[i];
  M(`<div class="art"><div class="im ph" ${bg(N[i%N.length])}></div><small style="font:700 11px var(--bf);letter-spacing:.16em;text-transform:uppercase;color:var(--s)">${esc(C.nome)}</small><h3 style="font-size:28px;margin:6px 0 10px">${esc(x[0])}</h3><p style="font-size:16px;color:#444">${esc(x[1])}</p><button class="btn" data-x>Chiudi</button></div>`,1);return}
 if(e.target.closest('[data-wa]')){e.preventDefault();M(`<h3>WhatsApp della segreteria</h3><p>Sul sito vero questo pulsante apre la chat WhatsApp di ${esc(C.nome)}, con un messaggio già pronto.</p><button class="btn" data-x>Ho capito</button>`)}
 if(e.target.closest('nav.m a'))document.body.classList.remove('menu')});
const fr=$('#frm');if(fr)fr.onsubmit=e=>{e.preventDefault();fatto('Richiesta inviata','La segreteria ti risponde su WhatsApp entro la giornata.');fr.reset()};
})();
