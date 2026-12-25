// "Meet Gayatri AI": floating sidebar assistant. Answers come from agent-data.js (no fake AI, no API key in the browser).
(function () {
  const $ = (t, c, txt) => { const e = document.createElement(t); if (c) e.className = c; if (txt !== undefined) e.textContent = txt; return e; };
  const root = $("div", "ga");
  root.innerHTML = `
    <button class="ga-fab" aria-expanded="false" aria-controls="ga-panel"><span class="ga-spark" aria-hidden="true">✦</span><span>Meet ${AGENT_CONFIG.name}</span></button>
    <aside class="ga-panel" id="ga-panel" role="dialog" aria-label="${AGENT_CONFIG.name} assistant" aria-hidden="true">
      <header class="ga-head">
        <div class="ga-avatar" aria-hidden="true">G</div>
        <div class="ga-title"><strong>${AGENT_CONFIG.name}</strong><small><i></i> Portfolio assistant</small></div>
        <button class="ga-btn" data-act="clear" title="Clear chat" aria-label="Clear chat">⟲ Clear</button>
        <button class="ga-btn" data-act="close" aria-label="Close assistant">✕</button>
      </header>
      <div class="ga-social"><a href="${GITHUB}" target="_blank" rel="noopener">GitHub ↗</a><a href="${LINKEDIN}" target="_blank" rel="noopener">LinkedIn ↗</a></div>
      <div class="ga-msgs" aria-live="polite"></div>
      <div class="ga-sugg"></div>
      <form class="ga-form"><input type="text" maxlength="200" placeholder="Ask about Gayatri…" aria-label="Your question" autocomplete="off"/><button type="submit" aria-label="Send">➤</button></form>
    </aside>`;
  document.body.appendChild(root);
  const q = s => root.querySelector(s), fab = q(".ga-fab"), panel = q(".ga-panel"), msgs = q(".ga-msgs"), sugg = q(".ga-sugg"), form = q(".ga-form"), input = form.querySelector("input");
  let started = false, busy = false, last = null, showAll = true;

  function say(text, who, links) {
    const m = $("div", "ga-msg " + who); m.appendChild($("p", "", text));
    if (links && links.length) { const r = $("div", "ga-links"); links.forEach(([t, u]) => { const a = $("a", "", t); a.href = u; if (/^https?:/.test(u)) { a.target = "_blank"; a.rel = "noopener"; } r.appendChild(a); }); m.appendChild(r); }
    msgs.appendChild(m); msgs.scrollTo({ top: msgs.scrollHeight, behavior: "smooth" }); return m;
  }
  function chips(list, withMore) {
    sugg.textContent = ""; sugg.classList.toggle("wrap", showAll);
    list.forEach(s => { const b = $("button", "ga-chip", s); b.type = "button"; b.onclick = () => ask(s); sugg.appendChild(b); });
    if (withMore) { const b = $("button", "ga-chip more", showAll ? "Fewer ▴" : "All questions ▾"); b.type = "button"; b.onclick = () => { showAll = !showAll; chips(showAll ? SUGGESTIONS : (last && last.next) || SUGGESTIONS.slice(0, 3), true); }; sugg.appendChild(b); }
  }
  const has = (t, k) => k.length <= 4 ? new RegExp("\\b" + k.replace(/\./g, "\\.") + "\\b").test(t) : t.includes(k);
  const FOLLOW = /^(more|tell me more|elaborate|go on|continue|what else|anything else|more details|explain more|details|and\??)$/;
  function find(text) {
    const t = " " + text.toLowerCase().replace(/[^a-z0-9. ]/g, " ") + " ";
    if (last && FOLLOW.test(t.trim().replace(/\s+/g, " "))) return last.more ? { a: last.more, entry: last, l: last.l } : { a: NO_MORE, entry: null };
    let best = null, bs = 0;
    KB.forEach(e => { let s = 0; e.k.forEach(k => { if (has(t, k)) s += 2 * k.split(" ").length; }); if (s > bs) { bs = s; best = e; } });
    return bs >= 2 ? { a: best.a, l: best.l, entry: best } : { a: NOT_LISTED, entry: null };
  }
  async function answer(text) {
    if (AGENT_CONFIG.endpoint) { // optional real-AI mode, falls back to local answers on any error
      try { const r = await fetch(AGENT_CONFIG.endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question: text }) }); const d = await r.json(); if (d.answer) return { a: d.answer, entry: null }; } catch (e) {}
    }
    return find(text);
  }
  async function ask(text) {
    text = text.trim(); if (!text || busy) return; busy = true; input.value = "";
    say(text, "user"); const typing = $("div", "ga-msg bot typing"); typing.innerHTML = "<span></span><span></span><span></span>"; msgs.appendChild(typing); msgs.scrollTo({ top: msgs.scrollHeight, behavior: "smooth" });
    const r = await answer(text); await new Promise(res => setTimeout(res, 550 + Math.min(r.a.length * 3, 650)));
    typing.remove(); say(r.a, "bot", r.l);
    if (r.entry) last = r.entry;
    showAll = false; chips((r.entry && r.entry.next) || SUGGESTIONS.slice(0, 4), true); busy = false;
  }
  function start() { msgs.textContent = ""; last = null; showAll = true; say(WELCOME, "bot"); chips(SUGGESTIONS, false); }
  function toggle(open) {
    root.classList.toggle("open", open); panel.setAttribute("aria-hidden", !open); fab.setAttribute("aria-expanded", open);
    if (open) { if (!started) { started = true; start(); } setTimeout(() => input.focus(), 350); } else fab.focus();
  }
  fab.onclick = () => toggle(true);
  root.addEventListener("click", e => { const a = e.target.closest("[data-act]"); if (!a) return; if (a.dataset.act === "close") toggle(false); if (a.dataset.act === "clear") start(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && root.classList.contains("open")) toggle(false); });
  form.addEventListener("submit", e => { e.preventDefault(); ask(input.value); });
})();
