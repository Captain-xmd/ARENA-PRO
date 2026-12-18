// Real photos: drop <slug>.jpg / .webp / .png into assets/games/ and they are used automatically; the .svg artwork is the fallback.
const COVER_EXTS=["jpg","webp","png","svg"];
const cover=slug=>`assets/games/${slug}.${COVER_EXTS[0]}`;
function coverFallback(img,slug){const i=Number(img.dataset.try||0)+1;img.dataset.try=i;if(i<COVER_EXTS.length)img.src=`assets/games/${slug}.${COVER_EXTS[i]}`;else img.onerror=null}
// Supabase connection (publishable key is safe for browser use with RLS enabled).
const SUPABASE_URL = "https://asjfhpagigdwnyvnclyq.supabase.co";
const SUPABASE_KEY = "sb_publishable_V8Ox_d1cH3xUcNH3fpwQmQ_4k_XeRGu";
let supabaseClient = null;
try { if (window.supabase) supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY); }
catch (err) { console.warn("Supabase unavailable:", err); }

const games=[
{name:"eFootball",genre:"Football simulation",platform:"Mobile / Console / PC",slug:"efootball"},
{name:"PUBG Mobile",genre:"Battle royale",platform:"Mobile",slug:"pubg-mobile"},
{name:"Free Fire",genre:"Battle royale",platform:"Mobile",slug:"free-fire"},
{name:"Call of Duty: Mobile",genre:"Tactical shooter",platform:"Mobile",slug:"cod-mobile"},
{name:"Mobile Legends: Bang Bang",genre:"MOBA · 5v5",platform:"Mobile",slug:"mobile-legends"},
{name:"Fortnite",genre:"Battle royale",platform:"Multi-platform",slug:"fortnite"},
{name:"Valorant",genre:"Tactical FPS",platform:"PC",slug:"valorant"},
{name:"EA SPORTS FC",genre:"Football simulation",platform:"Console / PC",slug:"ea-sports-fc"},
{name:"Tekken 8",genre:"Fighting",platform:"Console / PC",slug:"tekken-8"},
{name:"Rocket League",genre:"Arcade sports",platform:"Multi-platform",slug:"rocket-league"},
{name:"Counter-Strike 2",genre:"Tactical FPS",platform:"PC",slug:"counter-strike-2"},
{name:"Dota 2",genre:"MOBA",platform:"PC",slug:"dota-2"}];
const MAX_PRIZE_AMOUNT = 500; // Maximum tournament prize pool in Kenyan shillings
const formatPrize = amount => `KSh ${Math.min(Math.max(Number(amount) || 0, 0), MAX_PRIZE_AMOUNT).toLocaleString("en-KE")}`;
const validatePrizeAmount = amount => {
 const value = Number(amount);
 if (!Number.isFinite(value) || value < 0) return {valid:false, message:"Enter a valid prize amount."};
 if (value > MAX_PRIZE_AMOUNT) return {valid:false, message:`The maximum tournament prize amount is KSh ${MAX_PRIZE_AMOUNT}.`};
 return {valid:true, value};
};
const tournaments=[
{id:1,name:"eFootball Weekend Cup",game:"eFootball",style:"sports",teams:"16 / 32 players",date:"Jan 18, 2027",fee:"KSh 150",prizeAmount:500,symbol:"⚽"},
{id:2,name:"Rift Royale Championship",game:"PUBG Mobile",style:"pubg",teams:"32 / 64 teams",date:"Jan 20, 2027",fee:"KSh 200",prizeAmount:450},
{id:3,name:"Firestorm Squad Clash",game:"Free Fire",style:"fire",teams:"18 / 32 teams",date:"Jan 22, 2027",fee:"KSh 100",prizeAmount:400},
{id:4,name:"Tactical Strike Cup",game:"Call of Duty: Mobile",style:"cod",teams:"12 / 32 teams",date:"Jan 25, 2027",fee:"KSh 150",prizeAmount:350},
{id:5,name:"Land of Dawn Open",game:"Mobile Legends: Bang Bang",style:"moba",teams:"10 / 16 teams",date:"Jan 28, 2027",fee:"KSh 100",prizeAmount:300},
{id:6,name:"Victory Royale Series",game:"Fortnite",style:"fortnite",teams:"24 / 50 players",date:"Feb 02, 2027",fee:"KSh 200",prizeAmount:500},
{id:7,name:"Valorant Night League",game:"Valorant",style:"valorant",teams:"8 / 16 teams",date:"Feb 05, 2027",fee:"KSh 250",prizeAmount:500},
{id:8,name:"FC Champions Challenge",game:"EA SPORTS FC",style:"sports",teams:"20 / 32 players",date:"Feb 08, 2027",fee:"KSh 200",prizeAmount:450},
{id:9,name:"Iron Fist Showdown",game:"Tekken 8",style:"fighting",teams:"16 / 32 players",date:"Feb 12, 2027",fee:"KSh 150",prizeAmount:350},
{id:10,name:"Rocket League Boost Cup",game:"Rocket League",style:"sports",teams:"12 / 24 teams",date:"Feb 15, 2027",fee:"KSh 150",prizeAmount:400},
{id:11,name:"Counter-Strike Open",game:"Counter-Strike 2",style:"cod",teams:"8 / 16 teams",date:"Feb 18, 2027",fee:"KSh 250",prizeAmount:500},
{id:12,name:"Ancient Clash",game:"Dota 2",style:"moba",teams:"8 / 16 teams",date:"Feb 22, 2027",fee:"KSh 250",prizeAmount:500}];
const leaderboard=[
{rank:"01",name:"NOVA ESPORTS",tag:"N",wins:12,points:"2,480"},
{rank:"02",name:"SHADOW UNIT",tag:"S",wins:10,points:"2,210"},
{rank:"03",name:"ELITE REIGN",tag:"E",wins:9,points:"1,960"},
{rank:"04",name:"TEAM PHANTOM",tag:"P",wins:7,points:"1,740"}];
const grid=document.querySelector("#tournamentGrid"),gamesGrid=document.querySelector("#gamesGrid"),filters=document.querySelector("#gameFilters");
function renderGames(){
 gamesGrid.innerHTML=games.map(g=>`<button class="game-tile" type="button" data-game="${g.name}" aria-label="Filter tournaments for ${g.name}"><img src="${cover(g.slug)}" onerror="coverFallback(this,'${g.slug}')" alt="${g.name} artwork" loading="lazy"><span class="game-tile-info"><strong>${g.name}</strong><small>${g.genre} · ${g.platform}</small></span><span class="game-arrow">↗</span></button>`).join("");
 filters.innerHTML='<button class="filter active" data-filter="all">All games</button>'+games.map(g=>`<button class="filter" data-filter="${g.name}">${g.name}</button>`).join("");
}
function renderTournaments(filter="all"){
 const visible=filter==="all"?tournaments:tournaments.filter(t=>t.game===filter);
 grid.innerHTML=visible.length?visible.map(t=>{const g=games.find(x=>x.name===t.game);return `<article class="tournament-card"><div class="card-art ${t.style}"><img class="tournament-cover" src="${cover(g.slug)}" onerror="coverFallback(this,'${g.slug}')" alt="${t.game} artwork" loading="lazy"><span class="game-tag">${t.game.toUpperCase()}</span></div><div class="card-body"><h3>${t.name}</h3><div class="card-meta"><span>ENTRIES</span><strong>${t.teams}</strong></div><div class="card-meta"><span>START DATE</span><strong>${t.date}</strong></div><div class="card-footer"><div class="prize"><small>PRIZE POOL</small><strong>${formatPrize(t.prizeAmount)}</strong></div><button class="card-btn" data-tournament="${t.id}">View details ↗</button></div></div></article>`}).join(""):'<div class="empty-state">No tournaments for this game yet. Check back soon.</div>';
}
function renderLeaderboard(){document.querySelector("#leaderboardRows").innerHTML=leaderboard.map(t=>`<div class="leader-row"><span class="rank">${t.rank}</span><span class="team-cell"><span class="team-avatar">${t.tag}</span>${t.name}</span><span>${t.wins}</span><strong>${t.points}</strong><span class="status">● ACTIVE</span></div>`).join("")}

function setFilter(name){
 filters.querySelectorAll(".filter").forEach(b=>{const on=b.dataset.filter===name;b.classList.toggle("active",on);b.setAttribute("aria-pressed",String(on))});
 renderTournaments(name);
}
function renderTicker(){
 const set=games.map(g=>`<button type="button" class="ticker-item" data-game="${g.name}" aria-label="Show ${g.name} tournaments"><img src="${cover(g.slug)}" onerror="coverFallback(this,'${g.slug}')" alt="" loading="lazy"><span>${g.name.toUpperCase()}</span></button>`).join("");
 document.querySelector("#tickerTrack").innerHTML=`<div class="ticker-set">${set}</div><div class="ticker-set" aria-hidden="true">${set.replace(/<button/g,'<button tabindex="-1"')}</div>`;
}
filters.addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(b)setFilter(b.dataset.filter)});
gamesGrid.addEventListener("click",e=>{const tile=e.target.closest("[data-game]");if(!tile)return;document.querySelector("#tournaments").scrollIntoView({behavior:"smooth"});setFilter(tile.dataset.game)});
document.querySelector(".tournaments-section .text-link").addEventListener("click",()=>setFilter("all"));

const menuToggle=document.querySelector("#menuToggle"),mainNav=document.querySelector("#mainNav");
function closeMenu(){mainNav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false")}
menuToggle.addEventListener("click",()=>{const open=mainNav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open))});
mainNav.addEventListener("click",e=>{if(e.target.closest("a"))closeMenu()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()});

// ---- dialogs ----
const modal=document.querySelector("#authModal"),detailModal=document.querySelector("#detailModal"),detailBody=document.querySelector("#detailBody");
const demoForm=document.querySelector("#demoForm"),message=document.querySelector("#formMessage"),submitButton=demoForm.querySelector("button[type=submit]");
let authMode="register",signedIn=false,currentUser=null,sessionReady=false;
function backdropClose(d){d.addEventListener("click",e=>{const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()})}
[modal,detailModal].forEach(backdropClose);
document.querySelector("#modalClose").addEventListener("click",()=>modal.close());
document.querySelector("#detailClose").addEventListener("click",()=>detailModal.close());
modal.addEventListener("close",()=>{demoForm.reset();message.textContent=""});

function openAuth(mode){
 authMode=mode==="login"?"login":"register";
 const login=authMode==="login";
 document.querySelector("#modalTitle").textContent=login?"WELCOME BACK":"CREATE YOUR ACCOUNT";
 document.querySelector("#modalText").textContent=login?"Sign in to continue to ArenaPro.":"Create your ArenaPro player account.";
 document.querySelector("#password").autocomplete=login?"current-password":"new-password";
 submitButton.innerHTML=login?"Sign in <span>↗</span>":"Create account <span>↗</span>";
 message.textContent="";
 document.querySelector("#switchText").textContent=login?"New to ArenaPro?":"Already have an account?";
 document.querySelector("#switchMode").textContent=login?"Create account":"Log in";
 if(detailModal.open)detailModal.close();
 modal.showModal();
 document.querySelector("#email").focus();
}
document.querySelectorAll("[data-modal]").forEach(l=>l.addEventListener("click",e=>{e.preventDefault();openAuth(l.dataset.modal)}));

const friendlyError=err=>{const m=(err&&err.message)||"";
 if(/invalid login/i.test(m))return"Wrong email or password. Check them and try again.";
 if(/already registered/i.test(m))return"That email already has an account. Use Log in instead.";
 if(/rate limit|too many/i.test(m))return"Too many attempts. Wait a minute and try again.";
 if(/failed to fetch|network/i.test(m))return"Can't reach the server. Check your connection and try again.";
 return m||"Something went wrong. Please try again."};

demoForm.addEventListener("submit",async e=>{
 e.preventDefault();
 const email=document.querySelector("#email").value.trim(),password=document.querySelector("#password").value;
 if(!email||password.length<8){message.textContent="Enter a valid email and a password with at least 8 characters.";return}
 if(!supabaseClient){message.textContent="Accounts are unavailable right now. Check your internet connection, then reload the page.";return}
 submitButton.disabled=true;
 message.textContent=authMode==="login"?"Signing in...":"Creating your account...";
 try{
  const redirect=/^https?:$/.test(location.protocol)?{emailRedirectTo:location.origin+location.pathname}:{};
  const result=authMode==="login"
   ?await supabaseClient.auth.signInWithPassword({email,password})
   :await supabaseClient.auth.signUp({email,password,options:redirect});
  if(result.error)throw result.error;
  if(authMode==="register"&&!result.data.session){message.textContent="Account created. Check your email to confirm your address, then log in."}
  else{message.textContent=authMode==="login"?"Signed in. Welcome back!":"Account created. Welcome to ArenaPro!";setTimeout(()=>{modal.close();goHub()},700)}
 }catch(error){message.textContent=friendlyError(error)}
 finally{submitButton.disabled=false}
});

// ---- signed-in state ----
const authLinks=document.querySelectorAll(".header-actions [data-modal]"),userChip=document.querySelector("#userChip");
function renderSession(session){
 const user=session&&session.user;signedIn=!!user;
 authLinks.forEach(a=>a.hidden=signedIn);userChip.hidden=!signedIn;
 document.querySelector("#userName").textContent=user?user.email:"";
 currentUser=user||null;sessionReady=true;route();
}
if(supabaseClient){
 supabaseClient.auth.getSession().then(({data})=>renderSession(data.session)).catch(()=>{});
 supabaseClient.auth.onAuthStateChange((_ev,session)=>renderSession(session));
}
document.querySelector("#logoutBtn").addEventListener("click",async()=>{if(supabaseClient)await supabaseClient.auth.signOut();renderSession(null)});

// ---- tournament details ----
grid.addEventListener("click",e=>{
 const b=e.target.closest("[data-tournament]");if(!b)return;
 const t=tournaments.find(x=>x.id===Number(b.dataset.tournament)),g=games.find(x=>x.name===t.game);
 const [taken,cap]=(t.teams.match(/\d+/g)||[0,1]).map(Number),pct=Math.round(taken/cap*100);
 detailBody.innerHTML=`<div class="eyebrow">${t.game.toUpperCase()}</div><h2 id="detailTitle">${t.name}</h2>
 <img class="detail-cover" src="${cover(g.slug)}" onerror="coverFallback(this,'${g.slug}')" alt="">
 <dl class="detail-list"><div><dt>Start date</dt><dd>${t.date}</dd></div><div><dt>Entry fee</dt><dd>${t.fee}</dd></div><div><dt>Prize pool</dt><dd>${formatPrize(t.prizeAmount)}</dd></div><div><dt>Entries</dt><dd>${t.teams}</dd></div></dl>
 <div class="meter" role="img" aria-label="${pct}% of entries taken"><i style="width:${pct}%"></i></div>
 <p>${cap-taken} spots left. Registration opens once payments are connected.</p>
 <button class="btn btn-primary full-width" type="button" id="detailAction" ${signedIn?"disabled":""}>${signedIn?"Registration opens soon":"Create account to get ready"}</button>`;
 detailModal.showModal();
});
detailBody.addEventListener("click",e=>{if(e.target.closest("#detailAction"))openAuth("register")});

document.querySelector("#tickerTrack").addEventListener("click",e=>{const t=e.target.closest("[data-game]");if(!t)return;document.querySelector("#tournaments").scrollIntoView({behavior:"smooth"});setFilter(t.dataset.game)});
document.querySelector("#heroMosaic").innerHTML=games.map(g=>`<img src="${cover(g.slug)}" onerror="coverFallback(this,'${g.slug}')" alt="">`).join("");
renderGames();renderTournaments();renderLeaderboard();renderTicker();

// ---- lively effects ----
document.documentElement.classList.add("js");
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
document.querySelectorAll(".leader-row").forEach((r,i)=>{if(i<3)r.classList.add("top"+(i+1))});
// scroll reveal
const revealEls=document.querySelectorAll(".section-heading,.games-grid,.tournament-grid,.filter-row,.feature-copy,.feature-list article,.leaderboard-wrap,.cta-section>:not(.cta-glow)");
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
revealEls.forEach((el,i)=>{el.classList.add("reveal");el.style.transitionDelay=(el.matches(".feature-list article")?(i%4)*90:0)+"ms";io.observe(el)});
// 3D tilt on cards
if(!calm){
 let tiltEl=null;const reset=el=>{el.style.setProperty("--rx","0deg");el.style.setProperty("--ry","0deg")};
 document.addEventListener("pointermove",e=>{
  const el=e.target.closest&&e.target.closest(".tournament-card,.game-tile");
  if(tiltEl&&tiltEl!==el)reset(tiltEl);tiltEl=el;if(!el)return;
  const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  el.style.setProperty("--ry",(x*10).toFixed(1)+"deg");el.style.setProperty("--rx",(-y*10).toFixed(1)+"deg");
 });
}
// hero spotlight + floating particles
(function(){
 const hero=document.querySelector(".hero");if(!hero||calm)return;
 hero.addEventListener("pointermove",e=>{const r=hero.getBoundingClientRect();hero.style.setProperty("--mx",(e.clientX-r.left)+"px");hero.style.setProperty("--my",(e.clientY-r.top)+"px")});
 const cv=document.createElement("canvas");cv.className="hero-particles";hero.prepend(cv);
 const ctx=cv.getContext("2d"),cols=["#9d5cff","#4d8dff","#5df2c8","#ff5fa8"];let W,H,P=[],vis=true;
 const size=()=>{W=cv.width=hero.clientWidth;H=cv.height=hero.clientHeight;P=Array.from({length:Math.round(W/26)},()=>({x:Math.random()*W,y:Math.random()*H,s:2+Math.random()*4,v:.2+Math.random()*.6,c:cols[Math.random()*4|0],r:Math.random()*6}))};
 new IntersectionObserver(([e])=>vis=e.isIntersecting).observe(hero);
 (function tick(){
  if(vis&&!document.hidden){ctx.clearRect(0,0,W,H);ctx.globalAlpha=.6;
   for(const p of P){p.y-=p.v;p.r+=.012;if(p.y<-10){p.y=H+10;p.x=Math.random()*W}
    ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r);ctx.fillStyle=p.c;ctx.fillRect(-p.s/2,-p.s/2,p.s,p.s);ctx.restore()}}
  requestAnimationFrame(tick)})();
 size();addEventListener("resize",size);
})();

// ---- player hub (shown after login) ----
const mainEl=document.querySelector("main"),hub=document.querySelector("#arenaHub"),enterBtn=document.querySelector("#enterBtn"),hubGames=document.querySelector("#hubGames");
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const profileKey=()=>"arenapro:profile:"+(currentUser?currentUser.id:"");
function loadProfile(){try{return Object.assign({tag:"",games:[]},JSON.parse(localStorage.getItem(profileKey())||"{}"))}catch(e){return{tag:"",games:[]}}}
function saveProfile(p){try{localStorage.setItem(profileKey(),JSON.stringify(p))}catch(e){}}
const displayName=p=>p.tag||(currentUser.email||"player").split("@")[0];
function goHub(){if(location.hash==="#arena")route();else location.hash="#arena"}
function renderHub(){
 if(!currentUser)return;
 const p=loadProfile(),name=displayName(p);
 document.querySelector("#hubName").textContent=name.toUpperCase();
 document.querySelector("#hubEmail").textContent="Signed in as "+currentUser.email;
 document.querySelector("#hubStats").innerHTML=[["TOURNAMENTS JOINED","0"],["TEAM","None yet"],["RANK","Unranked"],["FAVOURITE GAMES",String(p.games.length)]].map(([l,v])=>`<div class="stat-card"><small>${l}</small><strong>${v}</strong></div>`).join("");
 hubGames.innerHTML=games.map(g=>`<button type="button" class="chip" data-g="${esc(g.name)}" aria-pressed="${p.games.includes(g.name)}">${esc(g.name)}</button>`).join("");
 const picks=p.games.length?tournaments.filter(t=>p.games.includes(t.game)):tournaments.slice(0,4);
 document.querySelector("#recTitle").innerHTML=p.games.length?'FOR <span>YOU</span>':'UP <span>NEXT</span>';
 document.querySelector("#hubTournaments").innerHTML=picks.length?picks.map(t=>{const g=games.find(x=>x.name===t.game);return `<div class="rec-item"><img src="${cover(g.slug)}" onerror="coverFallback(this,'${g.slug}')" alt=""><div><strong>${esc(t.name)}</strong><span>${esc(t.game)} · ${esc(t.date)} · Fee ${esc(t.fee)} · Prize ${formatPrize(t.prizeAmount)}</span></div><button type="button" class="card-btn" data-open="${t.id}">View details ↗</button></div>`}).join(""):'<div class="empty-state">No tournaments for your games yet. Check back soon.</div>';
 const steps=[[true,"Create your account"],[!!p.tag,"Choose your gamer tag"],[p.games.length>0,"Pick your favourite games"],[false,"Join your first tournament (opens soon)"]];
 document.querySelector("#hubChecklist").innerHTML=steps.map(([d,t])=>`<li class="${d?"done":""}"><span class="tick">${d?"✓":""}</span>${t}</li>`).join("");
 document.querySelector("#hubTeams").innerHTML=leaderboard.map(t=>`<div class="mini-team"><span class="team-avatar">${t.tag}</span>${t.name}<em>${t.points}</em></div>`).join("");
}
function route(){
 const inHub=signedIn&&location.hash==="#arena";
 if(location.hash==="#arena"&&sessionReady&&!signedIn&&!modal.open)openAuth("login");
 document.body.classList.toggle("in-hub",inHub);
 mainEl.hidden=inHub;hub.hidden=!inHub;
 enterBtn.hidden=!signedIn||inHub;
 if(inHub){renderHub();scrollTo(0,0)}
}
addEventListener("hashchange",()=>{
 const was=hub.hidden===false;route();
 // leaving the hub for a landing-page anchor: scroll once the page is visible again
 if(was&&location.hash!=="#arena"){const t=location.hash.length>1&&document.querySelector(location.hash);if(t)t.scrollIntoView()}
});
document.querySelectorAll("[data-enter]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();signedIn?goHub():openAuth("login")}));
enterBtn.addEventListener("click",e=>{e.preventDefault();goHub()});
document.querySelector("#switchMode").addEventListener("click",()=>openAuth(authMode==="login"?"register":"login"));
document.querySelector("#hubLogout").addEventListener("click",()=>document.querySelector("#logoutBtn").click());
document.querySelector("#logoutBtn").addEventListener("click",()=>{if(location.hash==="#arena")history.replaceState(null,"",location.pathname+location.search);route()});
hubGames.addEventListener("click",e=>{const b=e.target.closest("[data-g]");if(!b)return;const p=loadProfile(),n=b.dataset.g;p.games=p.games.includes(n)?p.games.filter(x=>x!==n):[...p.games,n];saveProfile(p);renderHub()});
document.querySelector("#hubTournaments").addEventListener("click",e=>{const b=e.target.closest("[data-open]");if(!b)return;grid.querySelector(`[data-tournament="${b.dataset.open}"]`)?.click()});
const tagForm=document.querySelector("#tagForm"),tagInput=document.querySelector("#tagInput");
document.querySelector("#hubEditTag").addEventListener("click",()=>{tagInput.value=loadProfile().tag;tagForm.hidden=false;tagInput.focus()});
document.querySelector("#tagCancel").addEventListener("click",()=>tagForm.hidden=true);
tagForm.addEventListener("submit",e=>{e.preventDefault();const p=loadProfile();p.tag=tagInput.value.trim().slice(0,20);saveProfile(p);tagForm.hidden=true;renderHub()});
document.querySelector("#hubBrowse").addEventListener("click",e=>{e.preventDefault();history.replaceState(null,"",location.pathname+location.search);route();document.querySelector("#tournaments").scrollIntoView()});
if(!supabaseClient){sessionReady=true}
route();
