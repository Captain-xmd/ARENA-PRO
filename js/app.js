// Supabase connection (publishable key is safe for browser use with RLS enabled).
const SUPABASE_URL = "https://asjfhpagigdwnyvnclyq.supabase.co";
const SUPABASE_KEY = "sb_publishable_V8Ox_d1cH3xUcNH3fpwQmQ_4k_XeRGu";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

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
 gamesGrid.innerHTML=games.map(g=>`<button class="game-tile" type="button" data-game="${g.name}" aria-label="Filter tournaments for ${g.name}"><img src="assets/games/${g.slug}.svg" alt="${g.name} artwork" loading="lazy"><span class="game-tile-info"><strong>${g.name}</strong><small>${g.genre} · ${g.platform}</small></span><span class="game-arrow">↗</span></button>`).join("");
 filters.innerHTML='<button class="filter active" data-filter="all">All games</button>'+games.map(g=>`<button class="filter" data-filter="${g.name}">${g.name}</button>`).join("");
}
function renderTournaments(filter="all"){
 const visible=filter==="all"?tournaments:tournaments.filter(t=>t.game===filter);
 grid.innerHTML=visible.length?visible.map(t=>{const g=games.find(x=>x.name===t.game);return `<article class="tournament-card"><div class="card-art ${t.style}"><img class="tournament-cover" src="assets/games/${g.slug}.svg" alt="${t.game} artwork" loading="lazy"><span class="game-tag">${t.game.toUpperCase()}</span></div><div class="card-body"><h3>${t.name}</h3><div class="card-meta"><span>ENTRIES</span><strong>${t.teams}</strong></div><div class="card-meta"><span>START DATE</span><strong>${t.date}</strong></div><div class="card-footer"><div class="prize"><small>PRIZE POOL</small><strong>${formatPrize(t.prizeAmount)}</strong></div><button class="card-btn" data-tournament="${t.id}">View details ↗</button></div></div></article>`}).join(""):'<div class="empty-state">No tournaments for this game yet. Check back soon.</div>';
}
function renderLeaderboard(){document.querySelector("#leaderboardRows").innerHTML=leaderboard.map(t=>`<div class="leader-row"><span class="rank">${t.rank}</span><span class="team-cell"><span class="team-avatar">${t.tag}</span>${t.name}</span><span>${t.wins}</span><strong>${t.points}</strong><span class="status">● ACTIVE</span></div>`).join("")}
filters.addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;filters.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderTournaments(b.dataset.filter)});
gamesGrid.addEventListener("click",e=>{const tile=e.target.closest("[data-game]");if(!tile)return;const name=tile.dataset.game;document.querySelector("#tournaments").scrollIntoView({behavior:"smooth"});filters.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.filter===name));renderTournaments(name)});
const menuToggle=document.querySelector("#menuToggle"),mainNav=document.querySelector("#mainNav");
menuToggle.addEventListener("click",()=>{const open=mainNav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open))});
mainNav.addEventListener("click",e=>{if(e.target.closest("a")){mainNav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false")}});
const modal=document.querySelector("#authModal");
let authMode = "register";

document.querySelectorAll("[data-modal]").forEach(link=>link.addEventListener("click",e=>{
 e.preventDefault();
 authMode=link.dataset.modal === "login" ? "login" : "register";
 document.querySelector("#modalTitle").textContent=authMode === "login" ? "WELCOME BACK" : "CREATE YOUR ACCOUNT";
 document.querySelector("#modalText").textContent=authMode === "login" ? "Sign in to continue to ArenaPro." : "Create your ArenaPro player account.";
 document.querySelector("#formMessage").textContent="";
 document.querySelector("#demoForm button[type=submit]").innerHTML=authMode === "login" ? 'Sign in <span>↗</span>' : 'Create account <span>↗</span>';
 modal.showModal();
}));

document.querySelector("#modalClose").addEventListener("click",()=>modal.close());
modal.addEventListener("click",e=>{if(e.target===modal)modal.close()});

document.querySelector("#demoForm").addEventListener("submit",async e=>{
 e.preventDefault();
 const email=document.querySelector("#email").value.trim();
 const password=document.querySelector("#password").value;
 const message=document.querySelector("#formMessage");
 const submitButton=document.querySelector("#demoForm button[type=submit]");
 if(!email || password.length < 8){message.textContent="Enter a valid email and a password with at least 8 characters.";return;}
 submitButton.disabled=true;
 message.textContent=authMode === "login" ? "Signing in..." : "Creating your account...";
 try {
  const result = authMode === "login"
   ? await supabaseClient.auth.signInWithPassword({email,password})
   : await supabaseClient.auth.signUp({email,password});
  if(result.error) throw result.error;
  if(authMode === "register" && !result.data.session){
   message.textContent="Account created. Check your email to confirm your address, then sign in.";
  } else {
   message.textContent=authMode === "login" ? "Login successful. Welcome to ArenaPro!" : "Account created. Welcome to ArenaPro!";
   setTimeout(()=>modal.close(),1000);
  }
 } catch(error) {
  message.textContent=error.message || "Authentication failed. Please try again.";
 } finally {
  submitButton.disabled=false;
 }
});

grid.addEventListener("click",e=>{const b=e.target.closest("[data-tournament]");if(!b)return;const t=tournaments.find(x=>x.id===Number(b.dataset.tournament));alert(`${t.name}\\nGame: ${t.game}\\nEntry: ${t.fee}\\nPrize pool: ${formatPrize(t.prizeAmount)}\\n\\nRegistration will be enabled after backend integration.`)});
renderGames();renderTournaments();renderLeaderboard();
