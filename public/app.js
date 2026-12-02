const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
let selectedHost = "Two hosts";
let currentScript = "";
let episodes = JSON.parse(localStorage.getItem("pcai_episodes") || "[]");
let motionEnabled = localStorage.getItem("pcai_motion") !== "false";
let toastTimer;

function toast(message) {
  const el = $("#toast"); el.textContent = message; el.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}
function showPage(name) {
  $$(".page").forEach(p => p.classList.toggle("active-page", p.id === `page-${name}`));
  $$(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.page === name));
  $("#crumb").textContent = name === "create" ? "Create podcast" : name.charAt(0).toUpperCase()+name.slice(1);
  $("#sidebar").classList.remove("open");
  window.scrollTo({top:0,behavior:"smooth"});
  if(name === "episodes") renderEpisodes();
  if(name === "analytics") renderAnalytics();
}
$$("[data-page]").forEach(btn => btn.addEventListener("click", () => showPage(btn.dataset.page)));
$("#mobileMenu").addEventListener("click", () => $("#sidebar").classList.toggle("open"));
$("#topic").addEventListener("input", () => $("#charCount").textContent = `${$("#topic").value.length} / 500`);
$$(".host-option").forEach(btn => btn.addEventListener("click", () => {
  selectedHost = btn.dataset.host; $$(".host-option").forEach(b=>b.classList.toggle("selected",b===btn));
}));
$$(".idea-chip").forEach(btn => btn.addEventListener("click", () => {$("#topic").value=btn.dataset.topic;$("#charCount").textContent=`${$("#topic").value.length} / 500`;$("#topic").focus();}));

$("#generateBtn").addEventListener("click", async () => {
  const topic = $("#topic").value.trim();
  if (!topic) { toast("Add a topic to get started."); $("#topic").focus(); return; }
  const btn = $("#generateBtn"); btn.disabled = true; btn.innerHTML = '<span class="spinner">✦</span> Creating your script...';
  try {
    const response = await fetch("/api/generate", {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({topic,tone:$("#tone").value,duration:$("#duration").value,hosts:selectedHost})});
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Generation failed");
    currentScript = data.script;
    $("#scriptOutput").value = currentScript;
    $("#scriptTitle").textContent = topic.length > 42 ? topic.slice(0,42)+"…" : topic;
    $("#scriptMode").textContent = data.mode === "ai" ? "✦ Generated with Gemini AI · Edit anything you like." : "Demo draft generated · Add a Gemini API key for live AI generation.";
    $("#scriptCard").classList.remove("hidden");
    $("#scriptCard").scrollIntoView({behavior:"smooth",block:"start"});
    toast(data.mode === "ai" ? "Your AI script is ready!" : "Demo script created. You can save and preview it.");
  } catch(err) { toast(err.message); }
  finally { btn.disabled=false; btn.innerHTML='<span>✦</span> Generate podcast script <b>↗</b>'; }
});
$("#scriptOutput").addEventListener("input", () => currentScript = $("#scriptOutput").value);
$("#copyScript").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText($("#scriptOutput").value); toast("Script copied to clipboard."); }
  catch { $("#scriptOutput").select(); document.execCommand("copy"); toast("Script copied."); }
});
$("#saveEpisode").addEventListener("click", () => {
  const script = $("#scriptOutput").value.trim(); if(!script){toast("There is no script to save.");return;}
  const topic = $("#topic").value.trim() || "Untitled episode";
  const item = {id:Date.now(),title:topic,script,created:new Date().toISOString(),tone:$("#tone").value,duration:$("#duration").value};
  episodes.unshift(item); localStorage.setItem("pcai_episodes",JSON.stringify(episodes)); updateDashboard(); toast("Episode saved to your library.");
});
let activeSpeechRun = 0;

function waitForBrowserVoices(timeoutMs = 1800) {
  return new Promise(resolve => {
    if (!('speechSynthesis' in window)) return resolve([]);
    const synth = window.speechSynthesis;
    const existing = synth.getVoices();
    if (existing.length) return resolve(existing);

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      synth.removeEventListener?.('voiceschanged', check);
      resolve(synth.getVoices());
    };
    const check = () => {
      if (synth.getVoices().length) finish();
    };
    synth.addEventListener?.('voiceschanged', check);
    window.setTimeout(finish, timeoutMs);
  });
}

function splitSpeechText(text, maxLength = 220) {
  const sentences = text.match(/[^.!?\n]+[.!?]?|\n+/g) || [text];
  const chunks = [];
  let current = '';
  for (const sentence of sentences) {
    const part = sentence.trim();
    if (!part) continue;
    if ((current + ' ' + part).trim().length <= maxLength) {
      current = (current + ' ' + part).trim();
      continue;
    }
    if (current) chunks.push(current);
    if (part.length <= maxLength) {
      current = part;
    } else {
      let rest = part;
      while (rest.length > maxLength) {
        let cut = rest.lastIndexOf(' ', maxLength);
        if (cut < 60) cut = maxLength;
        chunks.push(rest.slice(0, cut).trim());
        rest = rest.slice(cut).trim();
      }
      current = rest;
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

async function speak(text, voiceName) {
  if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
    toast('This browser does not support speech playback. Try the latest Google Chrome.');
    return;
  }

  const synth = window.speechSynthesis;
  const runId = ++activeSpeechRun;
  synth.cancel();

  const clean = String(text || '')
    .replace(/\[[^\]]+\]/g, ' ')
    .replace(/^(EPISODE:.*|Tone:.*)$/gm, ' ')
    .replace(/^(HOST\s*\d+|MAYA|LIAM|JORDAN|ALEX)\s*:\s*/gim, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 12000);

  if (!clean) {
    toast('There is no text available to preview.');
    return;
  }

  toast('Preparing your browser voice…');
  const voices = await waitForBrowserVoices();
  if (runId !== activeSpeechRun) return;

  const englishVoices = voices.filter(v => /^en([_-]|$)/i.test(v.lang || ''));
  const preferredVoice = voiceName === 'Alex'
    ? englishVoices.find(v => /female|aria|jenny|samantha|zira|karen|susan/i.test(v.name))
    : englishVoices.find(v => /male|david|guy|daniel|mark|ryan/i.test(v.name));
  const selectedVoice = preferredVoice || englishVoices[0] || voices[0] || null;
  const chunks = splitSpeechText(clean);
  let index = 0;
  let started = false;

  function speakNext() {
    if (runId !== activeSpeechRun || index >= chunks.length) {
      if (runId === activeSpeechRun && started) toast('Voice preview finished.');
      return;
    }
    const utterance = new SpeechSynthesisUtterance(chunks[index++]);
    if (selectedVoice) utterance.voice = selectedVoice;
    utterance.lang = selectedVoice?.lang || 'en-US';
    utterance.rate = 1;
    utterance.pitch = voiceName === 'Alex' ? 1.08 : 0.96;
    utterance.onstart = () => {
      if (runId !== activeSpeechRun) return;
      if (!started) toast(`Playing ${voiceName || 'podcast'} voice preview…`);
      started = true;
    };
    utterance.onend = () => {
      if (runId === activeSpeechRun) speakNext();
    };
    utterance.onerror = event => {
      if (runId !== activeSpeechRun || event.error === 'canceled' || event.error === 'interrupted') return;
      const detail = event.error ? ` (${event.error})` : '';
      toast(`Browser voice playback failed${detail}. Check Windows sound and installed voices.`);
    };
    synth.speak(utterance);
  }

  // A short delay after cancel() avoids a Chrome speech-queue race condition.
  window.setTimeout(() => {
    if (runId === activeSpeechRun) {
      if (!selectedVoice) toast('No installed browser voices were found. Check Windows Speech settings.');
      speakNext();
    }
  }, 120);
}
$("#speakBtn").addEventListener("click",()=>speak($("#scriptOutput").value));
function stopSpeechPlayback(showMessage = true) {
  // Invalidate queued chunk callbacks, then clear the browser speech queue.
  activeSpeechRun++;
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    // A second cancel clears queued utterances in some Chromium builds.
    window.setTimeout(() => window.speechSynthesis.cancel(), 0);
  }
  if (showMessage) toast("Podcast playback stopped.");
}
$("#stopSpeak").addEventListener("click",()=>stopSpeechPlayback());
$$(".voice-preview").forEach(b=>b.addEventListener("click",()=>speak(`Hello, I'm ${b.dataset.voice}. Welcome to your PodcastCreator AI studio. Let's bring your next great story to life.`,b.dataset.voice)));

function renderEpisodes() {
  const q=($("#episodeSearch").value||"").toLowerCase();
  const filtered=episodes.filter(e=>e.title.toLowerCase().includes(q));
  $("#episodeCount").textContent=`${episodes.length} episode${episodes.length===1?"":"s"} saved`;
  const list=$("#episodeList");
  if(!filtered.length){list.className="empty-state";list.innerHTML=episodes.length?'<strong>No matching episodes</strong><p>Try another search term.</p>':'<div class="empty-icon">♫</div><strong>No episodes yet</strong><p>Your saved episodes will show up here.</p><button class="outline-btn" data-page="create">Create an episode</button>'; $$("[data-page]",list).forEach(b=>b.addEventListener("click",()=>showPage("create")));return;}
  list.className="";
  list.innerHTML=filtered.map(e=>`<div class="episode-row"><div class="episode-cover">♫</div><div class="episode-info"><strong>${escapeHtml(e.title)}</strong><small>${new Date(e.created).toLocaleDateString()} · ${e.duration} · ${e.tone}</small></div><div class="episode-actions"><button data-play="${e.id}" aria-label="Play episode">▶ Play</button><button data-stop="${e.id}" aria-label="Stop playback">■ Stop</button><button data-download="${e.id}">↓ TXT</button><button data-delete="${e.id}">✕</button></div></div>`).join("");
  $$("[data-play]",list).forEach(b=>b.addEventListener("click",()=>{const e=episodes.find(x=>x.id==b.dataset.play);if(e)speak(e.script);}));
  $$("[data-stop]",list).forEach(b=>b.addEventListener("click",()=>stopSpeechPlayback()));
  $$("[data-download]",list).forEach(b=>b.addEventListener("click",()=>{const e=episodes.find(x=>x.id==b.dataset.download);downloadText(e.title+".txt",e.script);}));
  $$("[data-delete]",list).forEach(b=>b.addEventListener("click",()=>{episodes=episodes.filter(x=>x.id!=b.dataset.delete);localStorage.setItem("pcai_episodes",JSON.stringify(episodes));renderEpisodes();updateDashboard();toast("Episode deleted.");}));
}
$("#episodeSearch").addEventListener("input",renderEpisodes);
function renderRecent(){
  const list=$("#recentList");
  if(!episodes.length){list.className="empty-state";list.innerHTML='<div class="empty-icon">♫</div><strong>Your first episode is waiting.</strong><p>Create a podcast and it will appear here.</p><button class="outline-btn" data-page="create">Create your first episode</button>';$$("[data-page]",list).forEach(b=>b.addEventListener("click",()=>showPage("create")));return;}
  list.className="";
  list.innerHTML=episodes.slice(0,3).map(e=>`<div class="episode-row"><div class="episode-cover">♫</div><div class="episode-info"><strong>${escapeHtml(e.title)}</strong><small>${new Date(e.created).toLocaleDateString()} · ${e.duration}</small></div><div class="episode-actions"><button data-recent-play="${e.id}">▶</button></div></div>`).join("");
  $$("[data-recent-play]",list).forEach(b=>b.addEventListener("click",()=>speak(episodes.find(e=>e.id==b.dataset.recentPlay).script)));
}
function updateDashboard(){
  $("#statEpisodes").textContent=episodes.length;
  $("#statScripts").textContent=episodes.length;
  renderRecent();
}
function renderAnalytics(){
  $("#analyticsEpisodes").textContent=episodes.length;
  const words=episodes.reduce((n,e)=>n+e.script.split(/\s+/).filter(Boolean).length,0);
  $("#analyticsWords").textContent=words.toLocaleString();
  const mins=episodes.reduce((n,e)=>n+Math.max(1,Math.round(e.script.split(/\s+/).length/135)),0);
  $("#analyticsMinutes").innerHTML=`${mins}<span class="stat-unit"> min</span>`;
  const chart=$("#activityChart");
  if(!episodes.length){chart.innerHTML='<div class="chart-empty">Your activity chart will come to life as you create episodes.</div>';return;}
  const counts=Array(7).fill(0); episodes.forEach(e=>{const days=Math.floor((Date.now()-new Date(e.created).getTime())/86400000);counts[Math.max(0,6-Math.min(6,days))]++;});
  const max=Math.max(...counts,1);
  chart.innerHTML=counts.map((v,i)=>`<div class="chart-bar" style="height:${Math.max(5,v/max*100)}%"><span>${["-6d","-5d","-4d","-3d","-2d","-1d","Today"][i]}</span></div>`).join("");
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function downloadText(name,content){const a=document.createElement("a");const url=URL.createObjectURL(new Blob([content],{type:"text/plain"}));a.href=url;a.download=name.replace(/[^\w.-]+/g,"_");a.click();URL.revokeObjectURL(url);}
$("#saveSettings").addEventListener("click",()=>{localStorage.setItem("pcai_workspace",$("#workspaceName").value);localStorage.setItem("pcai_default_tone",$("#defaultTone").value);motionEnabled=$("#motionToggle").checked;localStorage.setItem("pcai_motion",motionEnabled);document.body.classList.toggle("no-motion",!motionEnabled);$("#settingsFeedback").textContent="Preferences saved on this device.";toast("Settings saved.");});
$("#workspaceName").value=localStorage.getItem("pcai_workspace")||"Creator workspace";
$("#defaultTone").value=localStorage.getItem("pcai_default_tone")||"Conversational";
$("#motionToggle").checked=motionEnabled;
document.body.classList.toggle("no-motion",!motionEnabled);
updateDashboard();
if ("speechSynthesis" in window) { speechSynthesis.getVoices(); speechSynthesis.addEventListener?.("voiceschanged", () => speechSynthesis.getVoices()); }

// Cross-fade the two background video copies to soften the loop point.
(function setupHeroVideoLoop(){
  const a = document.getElementById("heroVideoA");
  const b = document.getElementById("heroVideoB");
  if (!a || !b) return;
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) {
    a.removeAttribute("autoplay");
    a.pause(); b.pause();
    try { a.currentTime = 0; } catch (_) {}
    return;
  }
  let current = a, next = b, swapping = false;
  const fade = 0.9;
  const play = video => { const p = video.play(); if (p && p.catch) p.catch(() => {}); };
  play(a);
  function tick(){
    if (swapping || !current.duration || !Number.isFinite(current.duration)) return;
    if (current.duration - current.currentTime > fade) return;
    swapping = true;
    const outgoing = current;
    try { next.currentTime = 0; } catch (_) {}
    play(next);
    next.classList.add("is-active");
    outgoing.classList.remove("is-active");
    current = next; next = outgoing;
    window.setTimeout(() => {
      outgoing.pause();
      try { outgoing.currentTime = 0; } catch (_) {}
      swapping = false;
    }, fade * 1000 + 100);
  }
  a.addEventListener("timeupdate", tick);
  b.addEventListener("timeupdate", tick);
})();
