(function () {
  "use strict";
  const D = window.ROADMAP;
  const KEY = "cybroadmap:v1:progress";
  const $ = (selector, root = document) => root.querySelector(selector);
  const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  const stateDefault = () => ({ version: 1, checks: {}, notes: {}, theme: "system", filters: { track: "", type: "", hideOptional: false, resourceSearch: "", resourceType: "", resourceTrack: "" }, open: {} });
  let state = stateDefault();
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "null");
    if (saved && saved.version === 1 && typeof saved === "object") state = Object.assign(stateDefault(), saved);
  } catch (_) { /* Storage may be disabled. The planner remains usable. */ }

  function persist() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); }
    catch (_) { message("O armazenamento local está indisponível. Suas alterações ficam nesta aba.", true); }
  }
  function message(text, error = false) {
    const el = $("#app-message"); el.textContent = text; el.classList.toggle("error", error);
  }
  function dayNumber(iso) { const [y,m,d] = iso.split("-").map(Number); return Math.floor(Date.UTC(y,m-1,d) / 86400000); }
  function dateInSaoPaulo() {
    const parts = new Intl.DateTimeFormat("en-CA", { timeZone: D.meta.timezone, year:"numeric", month:"2-digit", day:"2-digit" }).formatToParts(new Date());
    const part = type => parts.find(p => p.type === type).value;
    return `${part("year")}-${part("month")}-${part("day")}`;
  }
  function today() {
    const simulated = new URLSearchParams(location.search).get("date");
    return simulated && /^\d{4}-\d{2}-\d{2}$/.test(simulated) ? simulated : dateInSaoPaulo();
  }
  function activeWeek(date) { return D.weeks.find(w => date >= w.start && date <= w.end) || null; }
  function percent(week) {
    const required = week.tasks.map((task, i) => ({task, i})).filter(x => !x.task.optional);
    if (!required.length) return 0;
    const complete = required.filter(x => state.checks[`${week.n}-${x.i}`]).length;
    return Math.round(complete * 100 / required.length);
  }
  function overall() {
    const tasks = D.weeks.flatMap(week => week.tasks.map((task,i) => ({week,i,task}))).filter(x => !x.task.optional);
    const done = tasks.filter(x => state.checks[`${x.week.n}-${x.i}`]).length;
    return { done, total: tasks.length, pct: tasks.length ? Math.round(done * 100 / tasks.length) : 0 };
  }
  function resourcesFor(ids) { return ids.map(id => D.resources.find(r => r.id === id)).filter(Boolean); }
  function links(ids) { return resourcesFor(ids).map(r => `<a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.name)} <span class="type-badge">${esc(r.type)}</span></a>`).join(" "); }
  function taskMeta(task) {
    const rs = resourcesFor(task.resources);
    return { tracks: rs.length ? rs.map(r => r.track) : ["setup"], types: rs.map(r => r.type) };
  }
  function renderHero(date, current) {
    const [titleLead, ...titleRest] = D.meta.title.split(": ");
    $("#hero-title").innerHTML = `${esc(titleLead)}:<br><span>${esc(titleRest.join(": "))}</span><i class="cursor" aria-hidden="true">_</i>`;
    document.title = D.meta.title;
    $("#tagline").textContent = D.meta.tagline;
    $("#hero-dates").textContent = `${D.meta.start.split("-").reverse().join("/")} — ${D.meta.end.split("-").reverse().join("/")} · ${D.meta.estimate}`;
    $("#today-date").textContent = date.split("-").reverse().join("/");
    $("#checked-date").textContent = D.meta.linksChecked.split("-").reverse().join("/");
    const startDelta = dayNumber(D.meta.start) - dayNumber(date);
    const remaining = dayNumber(D.meta.end) - dayNumber(date);
    let label = current ? `Semana ${current.n} / ${D.weeks.length}` : startDelta > 0 ? `Começa em ${startDelta} dias` : remaining < 0 ? "Roadmap concluído" : "Fora do período";
    const progress = overall();
    $("#status").innerHTML = `<p><span>status.week</span><strong>${esc(label)}</strong></p><p><span>progress.total</span><strong>${progress.pct}% <small>(${progress.done}/${progress.total})</small></strong></p><p><span>days.remaining</span><strong>${remaining >= 0 ? remaining : 0}</strong></p>`;
    const themeButton = $("#theme-toggle");
    document.documentElement.dataset.theme = state.theme;
    themeButton.setAttribute("aria-pressed", state.theme !== "system" ? "true" : "false");
  }
  function renderToday(date, current) {
    const panel = $("#today-panel");
    if (!current) {
      const upcoming = D.weeks.find(w => w.start > date);
      panel.innerHTML = `<div><p class="eyebrow">${date < D.meta.start ? "Antes do início" : "Depois do período"}</p><h3>${upcoming ? `Próxima: semana ${upcoming.n} · ${esc(upcoming.title)}` : "Roadmap concluído"}</h3><p>${upcoming ? `O plano começa em ${upcoming.start.split("-").reverse().join("/")}.` : "Você chegou ao fim do período do plano."}</p></div>`;
      return;
    }
    const next = [];
    for (const task of current.tasks) {
      const index = current.tasks.indexOf(task);
      if (!state.checks[`${current.n}-${index}`]) next.push({task,index});
      if (next.length === 3) break;
    }
    panel.innerHTML = `<div class="today-main"><p class="eyebrow">Semana ${current.n} · ${esc(D.phases.find(p=>p.id===current.phase).name)}</p><h3>${esc(current.title)}</h3><p>${current.goals.map(esc).join(" ")}</p><a class="text-link" href="#semana-${current.n}">Abrir semana →</a></div><div class="today-next"><h4>Próximas tarefas</h4>${next.length ? `<ul>${next.map(({task,index})=>`<li>${esc(task.text)}${task.optional?` <span class="optional">opcional</span>`:""}<span class="today-links">${links(task.resources)}</span></li>`).join("")}</ul>` : "<p>Todas as tarefas desta semana estão marcadas.</p>"}</div>`;
  }
  function renderTimeline(current) {
    $("#timeline").innerHTML = D.phases.map(phase => `<div class="phase-group"><div class="phase-label"><span>FASE ${phase.id}</span><strong>${esc(phase.name)}</strong><small>${esc(phase.dates)}</small></div><div class="phase-weeks">${phase.weeks.map(n=>{
      const w=D.weeks.find(x=>x.n===n), p=percent(w), isCurrent=current?.n===n, flagged=w.intensity!=="normal"||D.calendar.some(day=>day.start<=w.end&&day.end>=w.start);
      return `<a class="timeline-week ${isCurrent?"is-current":""} ${flagged?"is-light":""}" href="#semana-${n}" ${isCurrent?'aria-current="step"':''}><span>SEM ${n}</span><strong>${esc(w.title)}</strong><span class="mini-track"><i style="width:${p}%"></i></span><small>${p}%</small>${flagged?'<b aria-label="semana leve ou feriado">•</b>':""}</a>`;
    }).join("")}</div></div>`).join("");
  }
  function renderWeeks() {
    const trackFilter=$("#track-filter").value, typeFilter=$("#type-filter").value, hideOptional=$("#hide-optional").checked;
    $("#weeks-list").innerHTML=D.weeks.map(week=>{
      const p=percent(week), phase=D.phases.find(x=>x.id===week.phase), opened=state.open[week.n] !== undefined ? state.open[week.n] : location.hash===`#semana-${week.n}`;
      const tasks=week.tasks.map((task,index)=>({task,index,meta:taskMeta(task)})).filter(({task,meta})=>!(hideOptional&&task.optional)&&(!trackFilter||meta.tracks.includes(trackFilter))&&(!typeFilter||meta.types.includes(typeFilter)));
      return `<details class="week-card ${week.intensity!=="normal"?"intensity-light":""}" id="semana-${week.n}" data-week="${week.n}" ${opened?"open":""}><summary><div class="week-summary"><span class="week-number">${String(week.n).padStart(2,"0")}</span><div class="week-title"><span class="week-date">${esc(week.dates)}</span><h3>${esc(week.title)}</h3><span class="week-phase">Fase ${week.phase} · ${esc(phase.name)}</span></div><div class="week-stats"><span>${esc(week.load)}</span><span class="intensity ${week.intensity!=="normal"?"warn":""}">${esc(week.intensity)}</span><span class="week-percent">${p}%</span></div></div></summary><div class="week-body"><p class="week-path">~/roadmap/semana-${String(week.n).padStart(2,"0")}</p><h4>Metas</h4><ul>${week.goals.map(g=>`<li>${esc(g)}</li>`).join("")}</ul>${week.calendarNote?`<p class="calendar-note">${esc(week.calendarNote)}</p>`:""}<h4>Tarefas <span class="muted">(${tasks.length})</span></h4><ul class="task-list">${tasks.map(({task,index})=>`<li class="task-row"><label><input type="checkbox" data-task="${week.n}-${index}" ${state.checks[`${week.n}-${index}`]?"checked":""}><span>${esc(task.text)}</span></label>${task.optional?'<span class="optional">opcional</span>':""}<span class="task-resources">${links(task.resources)}</span></li>`).join("")||'<li class="muted">Nenhuma tarefa corresponde aos filtros.</li>'}</ul>${week.checkpoint?`<div class="checkpoint"><h4>Checkpoint</h4><p>${esc(week.checkpoint)}</p></div>`:""}<div class="deliverable"><h4>Entregável</h4><p>${esc(week.deliverable)}</p></div><label class="notes-label" for="notes-${week.n}">Notas pessoais<textarea id="notes-${week.n}" data-note="${week.n}" rows="4" placeholder="Registre dúvidas, descobertas e próximos passos…">${esc(state.notes[week.n]||"")}</textarea></label><div class="week-progress" aria-live="polite"><span>${p}% concluído</span><span class="progress-track"><i style="width:${p}%"></i></span></div></div></details>`;
    }).join("");
    const progress=overall(); $("#overall-progress").textContent=`${progress.done}/${progress.total} tarefas · ${progress.pct}%`;
  }
  function renderResources() {
    const query=$("#resource-search").value.trim().toLocaleLowerCase("pt-BR"), type=$("#resource-type").value, track=$("#resource-track").value;
    const selected=D.resources.filter(r=>(!query||`${r.id} ${r.name} ${r.note} ${r.track}`.toLocaleLowerCase("pt-BR").includes(query))&&(!type||r.type===type)&&(!track||r.track===track));
    $("#resource-count").textContent=`${selected.length} / ${D.resources.length} recursos`;
    $("#resources-list").innerHTML=selected.map(r=>{
      const used=D.weeks.filter(w=>w.tasks.some(t=>t.resources.includes(r.id))).map(w=>w.n);
      return `<article class="resource-card"><div class="resource-top"><span class="resource-id">${esc(r.id)}</span><span class="type-badge">${esc(r.type)}</span></div><h3>${esc(r.name)}</h3><p>${esc(r.note)}</p><p class="resource-account"><span>GRATUITO</span> · ${esc(r.account)}</p><p class="resource-track">trilha: ${esc(r.track)} · semanas: ${used.map(n=>`<a href="#semana-${n}">${n}</a>`).join(", ")||"—"}</p><a class="resource-url" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">Abrir recurso ↗</a>${r.extraUrl?`<p class="extra-resource">Curso inicial: <a href="${esc(r.extraUrl)}" target="_blank" rel="noopener noreferrer">${esc(r.extraUrl)}</a></p>`:""}</article>`;
    }).join("")||'<p class="empty-result">Nenhum recurso encontrado.</p>';
  }
  function renderRoutine() {
    $("#routine-grid").innerHTML=D.rhythm.map((item,i)=>`<article class="routine-card"><span class="routine-index">0${i+1}</span><h3>${esc(item.title)}</h3><p>${esc(item.text)}</p></article>`).join("");
    $("#study-rules").innerHTML=D.rules.map(rule=>`<li>${esc(rule)}</li>`).join("");
  }
  function render() {
    const date=today(), current=activeWeek(date);
    renderHero(date,current); renderToday(date,current); renderTimeline(current); renderWeeks(); renderResources(); renderRoutine();
  }
  function updateWeekProgress(weekNumber) {
    const week=D.weeks.find(w=>w.n===weekNumber); if(!week)return;
    const card=$(`[data-week="${weekNumber}"]`), p=percent(week), progress=overall();
    card.querySelector(".week-percent").textContent=`${p}%`;
    card.querySelector(".progress-track i").style.width=`${p}%`;
    card.querySelector(".week-progress > span").textContent=`${p}% concluído`;
    $("#overall-progress").textContent=`${progress.done}/${progress.total} tarefas · ${progress.pct}%`;
    $("#status").children[1].innerHTML=`<span>progress.total</span><strong>${progress.pct}% <small>(${progress.done}/${progress.total})</small></strong>`;
    renderToday(today(), activeWeek(today()));
    renderTimeline(activeWeek(today()));
  }
  document.addEventListener("change", event=>{
    const target=event.target;
    if(target.matches("[data-task]")){state.checks[target.dataset.task]=target.checked;persist();updateWeekProgress(Number(target.dataset.task.split("-")[0]));}
    if(target.matches("[data-note]")){state.notes[target.dataset.note]=target.value;persist();}
    if(target.id==="track-filter"){state.filters.track=target.value;persist();renderWeeks();}
    if(target.id==="type-filter"){state.filters.type=target.value;persist();renderWeeks();}
    if(target.id==="hide-optional"){state.filters.hideOptional=target.checked;persist();renderWeeks();}
    if(target.id==="resource-type"){state.filters.resourceType=target.value;persist();renderResources();}
    if(target.id==="resource-track"){state.filters.resourceTrack=target.value;persist();renderResources();}
  });
  document.addEventListener("input", event=>{
    const target=event.target;
    if(target.matches("[data-note]")){state.notes[target.dataset.note]=target.value;persist();}
    if(target.id==="resource-search"){state.filters.resourceSearch=target.value;persist();renderResources();}
  });
  document.addEventListener("toggle", event=>{
    if(event.target.matches(".week-card")){state.open[event.target.dataset.week]=event.target.open;persist();}
  },true);
  $("#theme-toggle").addEventListener("click",()=>{state.theme=state.theme==="dark"?"light":"dark";persist();document.documentElement.dataset.theme=state.theme;$("#theme-toggle").setAttribute("aria-pressed","true");});
  $("#export-button").addEventListener("click",()=>{
    const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"}), url=URL.createObjectURL(blob), a=document.createElement("a");
    a.href=url; a.download="cybroadmap-progress.json"; a.click(); URL.revokeObjectURL(url); message("Progresso exportado em JSON.");
  });
  $("#import-file").addEventListener("change",async event=>{
    const file=event.target.files[0]; if(!file)return;
    try {
      const incoming=JSON.parse(await file.text());
      const valid=incoming&&incoming.version===1&&typeof incoming.checks==="object"&&incoming.checks!==null&&typeof incoming.notes==="object"&&incoming.notes!==null&&typeof incoming.filters==="object"&&incoming.filters!==null&&typeof incoming.open==="object"&&incoming.open!==null&&["system","dark","light"].includes(incoming.theme);
      if(!valid)throw new Error("invalid");
      state=Object.assign(stateDefault(),incoming); persist(); applyFilters(); render(); message("Progresso importado com sucesso.");
    } catch (_) { message("Arquivo inválido. Selecione um JSON exportado por este planejador.",true); }
    event.target.value="";
  });
  $("#reset-button").addEventListener("click",()=>{$("#reset-confirm").hidden=false; $("#reset-yes").focus();});
  $("#reset-no").addEventListener("click",()=>{$("#reset-confirm").hidden=true; $("#reset-button").focus();});
  $("#reset-yes").addEventListener("click",()=>{state=stateDefault();try{localStorage.removeItem(KEY);}catch(_){} $("#reset-confirm").hidden=true; applyFilters(); render(); message("Progresso salvo zerado."); $("#reset-button").focus();});
  function applyFilters(){
    $("#track-filter").value=state.filters.track||""; $("#type-filter").value=state.filters.type||""; $("#hide-optional").checked=!!state.filters.hideOptional;
    $("#resource-search").value=state.filters.resourceSearch||""; $("#resource-type").value=state.filters.resourceType||""; $("#resource-track").value=state.filters.resourceTrack||"";
  }
  window.addEventListener("hashchange",()=>{const m=location.hash.match(/^#semana-(\d+)$/);if(!m)return;const card=$(`#semana-${m[1]}`);if(card){card.open=true;state.open[m[1]]=true;persist();card.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});}});
  applyFilters(); render();
  if (/^#semana-\d+$/.test(location.hash)) {
    const linkedCard=$(location.hash);
    if(linkedCard){linkedCard.open=true;requestAnimationFrame(()=>linkedCard.scrollIntoView({block:"start"}));}
  }
})();
