/* ============ LÓGICA DEL SITIO ============ */
(function(){
"use strict";
const TOPICS = [...TOPICS_A, ...TOPICS_B];
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

/* ---------- Navegación ---------- */
const navList = $("#navTopics");
TOPICS.forEach(t=>{
  const li = document.createElement("li");
  li.innerHTML = `<a href="#${t.id}"><span class="nav-num">${t.num}</span>${t.titulo}</a>`;
  navList.appendChild(li);
});

const menuBtn = $("#menuBtn"), sidebar = $("#sidebar");
menuBtn.addEventListener("click", ()=> sidebar.classList.toggle("open"));
document.addEventListener("click", e=>{
  if(sidebar.classList.contains("open") && !sidebar.contains(e.target) && e.target!==menuBtn) sidebar.classList.remove("open");
});

/* Active section highlight */
const io = new IntersectionObserver(entries=>{
  entries.forEach(en=>{
    if(en.isIntersecting){
      $$("#sidebar a").forEach(a=>a.classList.toggle("active", a.getAttribute("href")==="#"+en.target.id));
    }
  });
},{rootMargin:"-20% 0px -70% 0px"});
TOPICS.forEach(t=>{ const el=document.getElementById(t.id); if(el) io.observe(el); });

/* ---------- Tema claro/oscuro ---------- */
const themeBtn = $("#themeBtn");
const savedTheme = localStorage.getItem("tema") || "light";
if(savedTheme==="dark"){ document.documentElement.setAttribute("data-theme","dark"); themeBtn.textContent="☀️"; }
themeBtn.addEventListener("click", ()=>{
  const dark = document.documentElement.getAttribute("data-theme")==="dark";
  document.documentElement.setAttribute("data-theme", dark?"light":"dark");
  themeBtn.textContent = dark?"🌙":"☀️";
  localStorage.setItem("tema", dark?"light":"dark");
});

/* ---------- Render de temas (3 explicaciones) ---------- */
const content = $("#content");
TOPICS.forEach(t=>{
  const sec = document.createElement("section");
  sec.className="topic"; sec.id=t.id;
  const linkHtml = (t.links && t.links.length)
    ? ` <a href="${t.links[0]}" target="_blank" rel="noopener">Ver diapositivas originales de la cátedra ↗</a>` : "";
  sec.innerHTML = `
  <div class="topic-head">
    <div class="topic-icon" style="background:var(--primary-soft)">${t.icon}</div>
    <div>
      <h2>${t.titulo}</h2>
      <span class="topic-tp">${t.num} · Programación I — UNLPam</span>
    </div>
  </div>
  <div class="summary-box"><strong>De un vistazo:</strong> ${t.resumen}</div>
  <div class="tabs">
    <button class="tab active" data-tab="${t.id}-simple">✨ Simple</button>
    <button class="tab" data-tab="${t.id}-tecnica">🎓 Técnica</button>
    <button class="tab" data-tab="${t.id}-pseudo">⌨️ Pseudocódigo</button>
  </div>
  <div class="tab-panel active" id="${t.id}-simple">${t.simple}</div>
  <div class="tab-panel" id="${t.id}-tecnica">${t.tecnica}</div>
  <div class="tab-panel" id="${t.id}-pseudo">${t.pseudo}</div>
  <div class="slide-refs">📚 Material usado: ${t.slides.join(" · ")}.${linkHtml}</div>`;
  content.appendChild(sec);
});

/* Tabs (delegación global) */
document.addEventListener("click", e=>{
  const tab = e.target.closest(".tab");
  if(!tab) return;
  const tabs = tab.closest(".tabs");
  tabs.querySelectorAll(".tab").forEach(x=>x.classList.remove("active"));
  tab.classList.add("active");
  const topicEl = tabs.closest(".topic, section");
  topicEl.querySelectorAll(".tab-panel").forEach(p=>p.classList.remove("active"));
  document.getElementById(tab.dataset.tab).classList.add("active");
});

/* ---------- Flashcards ---------- */
const CARDS = window.CARDS;
let fcState = JSON.parse(localStorage.getItem("fcState")||"{}"); // id -> 'si'|'no'
CARDS.forEach((c,i)=>{ c.id = "fc"+i; if(!(c.id in fcState)) fcState[c.id]=null; });

let fcDeck = CARDS.slice();
let fcIdx = 0;
const fcEl = $("#flashcard"), fcFront = $("#fcFront"), fcBack = $("#fcBack"), fcCounter = $("#fcCounter");

const fcFilter = $("#fcFilter");
[...new Set(CARDS.map(c=>c.t))].forEach(id=>{
  const t = TOPICS.find(x=>x.id===id);
  const o = document.createElement("option");
  o.value=id; o.textContent = t? (t.icon+" "+t.titulo) : id;
  fcFilter.appendChild(o);
});
const allOpt = document.createElement("option");
allOpt.value="all"; allOpt.textContent="Todos los temas";
fcFilter.prepend(allOpt);
fcFilter.value="all";

function rebuildDeck(){
  const f = fcFilter.value;
  fcDeck = (f==="all"? CARDS.slice() : CARDS.filter(c=>c.t===f)).sort(()=>Math.random()-.5);
  fcIdx = 0; renderCard();
}
function renderCard(){
  fcEl.classList.remove("flipped");
  if(fcDeck.length===0){ fcFront.textContent="No hay tarjetas para este filtro."; fcBack.textContent=""; return; }
  const c = fcDeck[fcIdx % fcDeck.length];
  fcFront.textContent = c.q;
  fcBack.textContent = c.a;
  const num = (fcIdx % fcDeck.length)+1;
  fcCounter.textContent = `Tarjeta ${num} de ${fcDeck.length}`;
  const st = fcState[c.id];
  $("#fcStatus").innerHTML = st==="si" ? '✔ La marcaste como <b style="color:var(--green)">sé</b>'
    : st==="no" ? '✗ La marcaste como <b style="color:var(--red)">no sé</b>'
    : "Sin marcar todavía";
  updateProgress();
}
function flip(){ fcEl.classList.toggle("flipped"); }
fcEl.addEventListener("click", flip);
$("#fcFlip").addEventListener("click", flip);
$("#fcNext").addEventListener("click", ()=>{ fcIdx++; renderCard(); });
$("#fcPrev").addEventListener("click", ()=>{ fcIdx--; renderCard(); });
$("#fcYes").addEventListener("click", ()=>{ const c=fcDeck[fcIdx%fcDeck.length]; fcState[c.id]="si"; saveFC(); fcIdx++; renderCard(); });
$("#fcNo").addEventListener("click", ()=>{ const c=fcDeck[fcIdx%fcDeck.length]; fcState[c.id]="no"; saveFC(); fcIdx++; renderCard(); });
$("#fcShuffle").addEventListener("click", rebuildDeck);
fcFilter.addEventListener("change", rebuildDeck);
function saveFC(){ localStorage.setItem("fcState", JSON.stringify(fcState)); updateProgress(); }
document.addEventListener("keydown", e=>{
  if(e.target.tagName==="INPUT"||e.target.tagName==="TEXTAREA"||e.target.tagName==="SELECT") return;
  const fcVisible = fcEl.offsetParent !== null;
  if(!fcVisible) return;
  if(e.key===" "){ e.preventDefault(); flip(); }
  if(e.key==="ArrowRight"){ fcIdx++; renderCard(); }
  if(e.key==="ArrowLeft"){ fcIdx--; renderCard(); }
});
$("#resetProgress").addEventListener("click", ()=>{
  if(confirm("¿Seguro que querés borrar todo tu progreso guardado?")){
    CARDS.forEach(c=>fcState[c.id]=null); saveFC(); renderCard();
  }
});
function updateProgress(){
  const total = CARDS.length;
  const ok = Object.values(fcState).filter(v=>v==="si").length;
  $("#globalProgress").style.width = (total? (ok/total*100):0)+"%";
  $("#progressText").textContent = `${ok} de ${total} tarjetas marcadas como "sé"`;
}

/* ---------- Cuestionario ---------- */
const QUIZ = window.QUIZ;
const quizArea = $("#quizArea");
const TAG = id => { const t=TOPICS.find(x=>x.id===id); return t? (t.icon+" "+t.titulo):id; };

function renderQuiz(){
  quizArea.innerHTML = "";
  let scoreOk=0, scoreTotal=0;
  QUIZ.forEach((q,i)=>{
    const block = document.createElement("div");
    block.className="quiz-block";
    let inner = `<h4>Ejercicio ${i+1} · ${q.type.toUpperCase()}</h4><p class="quiz-q">${q.q}<span class="quiz-tag">${TAG(q.t)}</span></p>`;
    if(q.type==="mc"){
      inner += `<div class="opts">` + q.opts.map((o,j)=>
        `<label><input type="radio" name="q${i}" value="${j}"><span class="opt-letter">${"ABCD"[j]})</span> ${o}</label>`).join("") + `</div>`;
    } else if(q.type==="vf"){
      inner += `<div class="vf-btns"><label><input type="radio" name="q${i}" value="v"> ✔ Verdadero</label>
                <label><input type="radio" name="q${i}" value="f"> ✗ Falso</label></div>`;
      block._styleVf = true;
    } else if(q.type==="match"){
      inner += `<div class="match-row">` + q.pairs.map((p,j)=>
        `<div class="match-item">${p[0]}</div>
         <div><select data-q="${i}" data-i="${j}">
           <option value="-1">— elegí —</option>
           ${q.pairs.map((_,k)=>`<option value="${k}">${q.pairs[k][0]}</option>`).join("")}
         </select></div>`).join("") + `</div>
         <p class="muted" style="font-size:12.5px">Asigná a cada elemento de la izquierda su pareja correcta de la derecha.</p>`;
    } else if(q.type==="fill"){
      inner += `<div class="fill-line"><span>${q.before}</span><input class="fill-input" data-q="${i}" placeholder="completar…">${q.after?`<span>${q.after}</span><input class="fill-input" data-q2="${i}" placeholder="completar…>`:""}</div>`;
    } else if(q.type==="order"){
      inner += `<div data-order="${i}">` + q.steps.map((s,j)=>
        `<div class="order-item" draggable="true" data-j="${j}"><span class="n">${j+1}</span>${s}</div>`).join("") +
        `</div><p class="muted" style="font-size:12.5px">Arrastrá las tarjetas para ordenarlas (o corregí los números mentalmente y corregí con el botón).</p>`;
    } else if(q.type==="oral"){
      inner += `<ul id="oralPts${i}" class="hidden">` + q.points.map(p=>`<li>${p}</li>`).join("") + `</ul>
        <button class="mini-btn check-btn" data-show="${i}">👁 Mostrar los puntos que debía incluir mi respuesta</button>
`;
    }
    inner += `<button class="btn btn-primary check-btn" data-check="${i}">Corregir</button>
              <div class="feedback" id="fb${i}"></div>`;
    block.innerHTML = inner;
    block.dataset.q = i;
    quizArea.appendChild(block);
    block._q = q; block._done = false;
    scoreTotal++;
  });

  quizArea.addEventListener("click", e=>{
    const show = e.target.closest("[data-show]");
    if(show){ document.getElementById("oralPts"+show.dataset.show).classList.remove("hidden"); }
    const chk = e.target.closest("[data-check]");
    if(chk){ checkAnswer(chk.dataset.check); }
  });

  /* Drag & drop para ordenar */
  $$(".order-item").forEach(it=>{
    it.addEventListener("dragstart", ev=>{ dragged = it; it.style.opacity=".4"; });
    it.addEventListener("dragend", ()=>{ it.style.opacity="1"; });
    it.addEventListener("dragover", ev=>ev.preventDefault());
    it.addEventListener("drop", ev=>{
      ev.preventDefault();
      if(dragged && dragged!==it){
        const box = dragged.parentElement;
        const items=[...box.children];
        if(items.indexOf(dragged) < items.indexOf(it)) box.insertBefore(dragged, it.nextSibling);
        else box.insertBefore(dragged, it);
        [...box.children].forEach((c,n)=>c.querySelector(".n").textContent = n+1);
      }
    });
  });

  function checkAnswer(i){
    const q = QUIZ[i];
    const fb = $("#fb"+i);
    if(fb.classList.contains("ok")||fb.classList.contains("bad")) return;
    let ok = false, detail = "";
    if(q.type==="mc"){
      const sel = quizArea.querySelector(`input[name="q${i}"]:checked`);
      if(!sel) return;
      const val = +sel.value;
      const labels = quizArea.querySelectorAll(`input[name="q${i}"]`);
      labels.forEach((inp,j)=>{ inp.closest("label").classList.add(j===q.a?"correct":(j===val?"incorrect":"")); inp.disabled=true; });
      ok = val===q.a;
    } else if(q.type==="vf"){
      const sel = quizArea.querySelector(`input[name="q${i}"]:checked`);
      if(!sel) return;
      ok = (sel.value==="v") === q.a;
      quizArea.querySelectorAll(`input[name="q${i}"]`).forEach(inp=>inp.disabled=true);
    } else if(q.type==="match"){
      const sels = quizArea.querySelectorAll(`select[data-q="${i}"]`);
      let allOk = true;
      sels.forEach((s,j)=>{
        const good = +s.value === j;
        if(!good) allOk=false;
        s.style.borderColor = good? "var(--green)":"var(--red)";
        s.disabled = true;
      });
      ok = allOk;
      detail = q.pairs.map(p=>`<b>${p[0]}</b> → ${p[1]}`).join("<br>");
    } else if(q.type==="fill"){
      const inp = quizArea.querySelector(`input[data-q="${i}"]`);
      ok = inp.value.trim().toLowerCase() === q.answer.toLowerCase();
      inp.style.borderColor = ok? "var(--green)":"var(--red)"; inp.disabled=true;
    } else if(q.type==="order"){
      const box = quizArea.querySelector(`[data-order="${i}"]`);
      const current = [...box.children].map(c=>+c.dataset.j);
      ok = current.every((v,j)=>v===j);
      box.style.outline = ok? "2px solid var(--green)":"2px solid var(--red)";
      detail = "Orden correcto:<br>" + q.steps.map((s,j)=>`${j+1}. ${s}`).join("<br>");
    } else if(q.type==="oral"){
      ok = true; /* autosavaluado */
    }
    fb.className = "feedback " + (ok? "ok":"bad");
    fb.innerHTML = (ok? "✔ ¡Correcto!" : "✘ Revisá esta.") +
      (detail? `<div class="exp">${detail}</div>`:"") +
      (q.exp? `<div class="exp">${q.exp}</div>`:"");
    if(q.type!=="oral"){ scoreOk += ok?1:0; updateScore(); }
  }
  function updateScore(){
    const sc = $("#quizScore");
    sc.classList.remove("hidden");
    sc.textContent = `Puntaje: ${scoreOk} / ${scoreTotal} correctas`;
  }
  updateScore();
}
$("#quizStart").addEventListener("click", function(){ this.disabled=true; this.textContent="Cuestionario en curso ↓"; renderQuiz(); this.scrollIntoView({behavior:"smooth"}); });

/* ---------- Banco oral ---------- */
const orals = QUIZ.filter(q=>q.type==="oral");
let lastOral = -1;
$("#oralBtn").addEventListener("click", ()=>{
  let n; do { n = Math.floor(Math.random()*orals.length); } while(orals.length>1 && n===lastOral);
  lastOral = n;
  const q = orals[n];
  $("#oralArea").innerHTML = `<div class="oral-card">
    <h4 style="margin:0 0 4px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)">Pregunta de final oral · ${TAG(q.t)}</h4>
    <p class="q">${q.q}</p>
    <p class="muted" style="font-size:13px">Respondé en voz alta primero. Después abrí los puntos:</p>
    <button class="mini-btn" id="revealOral">👁 Mostrar puntos de una buena respuesta</button>
    <ul id="oralAnswer" class="hidden" style="margin-top:12px">${q.points.map(p=>`<li>${p}</li>`).join("")}</ul>
  </div>`;
  document.getElementById("revealOral").addEventListener("click", function(){
    const ul = document.getElementById("oralAnswer");
    ul.classList.toggle("hidden");
    this.textContent = ul.classList.contains("hidden")? "👁 Mostrar puntos de una buena respuesta" : "🙈 Ocultar";
  });
});

/* ---------- Buscador ---------- */
const searchInput = $("#searchInput");
let searchBox = null;
searchInput.addEventListener("input", ()=>{
  const q = searchInput.value.trim().toLowerCase();
  if(q.length<2){ if(searchBox){ searchBox.remove(); searchBox=null; } return; }
  const hits = [];
  TOPICS.forEach(t=>{
    const hay = (t.titulo+" "+t.resumen+" "+t.simple+" "+t.tecnica+" "+t.pseudo).toLowerCase();
    if(hay.includes(q)) hits.push({t, why:"aparece en este tema"});
  });
  CARDS.forEach((c,i)=>{ if((c.q+" "+c.a).toLowerCase().includes(q)) hits.push({card:c, id:"fc"+i}); });
  QUIZ.forEach((c,i)=>{ if((c.q+" "+(c.exp||"")).toLowerCase().includes(q) && !hits.some(h=>h.card===c)) hits.push({card:c}); });

  if(!searchBox){
    searchBox = document.createElement("div");
    searchBox.id="searchResults";
    $("#main").prepend(searchBox);
  }
  searchBox.innerHTML = `<h3>🔍 Resultados para “${searchInput.value}” <button class="mini-btn" id="closeSearch">cerrar</button></h3>` +
    (hits.length? hits.slice(0,12).map(h=>{
      if(h.t) return `<a href="#${h.t.id}">📘 ${h.t.icon} <b>${h.t.titulo}</b> — ${h.t.resumen.slice(0,90)}…</a>`;
      return `<a href="#tarjetas">🃏 Tarjeta: <b>${h.card.q.slice(0,80)}</b></a>`;
    }).join("") : `<p class="muted" style="margin:6px 0">Sin resultados. Probá con otra palabra (ej.: "pivote", "nodo", "EOF", "voraz").</p>`);
  document.getElementById("closeSearch").addEventListener("click", ()=>{ searchBox.remove(); searchBox=null; searchInput.value=""; });
});

/* ---------- Init ---------- */
rebuildDeck();
})();
