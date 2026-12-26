"use strict";
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const money=n=>"৳"+Math.round(n).toLocaleString("en-IN");
const store={get(k,d){try{const v=localStorage.getItem("gl_"+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){localStorage.setItem("gl_"+k,JSON.stringify(v))}};
function toast(msg){let t=$("#toast");if(!t){t=document.createElement("div");t.id="toast";t.className="toast";document.body.appendChild(t)}t.textContent=msg;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),3400)}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function hashPw(pw,salt){let h1=0x811c9dc5,h2=0x01000193;const s=salt+"::"+pw;for(let r=0;r<400;r++){for(let i=0;i<s.length;i++){h1^=s.charCodeAt(i)+r;h1=Math.imul(h1,0x01000193);h2=Math.imul(h2^s.charCodeAt(i),0x85ebca6b)}}return (h1>>>0).toString(16).padStart(8,"0")+(h2>>>0).toString(16).padStart(8,"0")}
const CITIES=[
{name:"Dhaka",img:338515,blurb:"Old Dhaka lanes, rickshaw art, riverfront mornings and legendary biryani."},
{name:"Chattogram",img:1058958,blurb:"Port city hills, naval museum, Patenga breeze and Foy's Lake."},
{name:"Cox's Bazar",img:2103864,blurb:"The long sea beach, Himchhari falls and sunset drives to Inani."},
{name:"Sylhet",img:753626,blurb:"Tea gardens, Ratargul swamp forest and Jaflong river stones."},
{name:"Khulna & Sundarbans",img:417074,blurb:"Mangrove channels, deer meadows and village life at the forest edge."},
{name:"Rajshahi",img:672532,blurb:"Padma riverfront, silk heritage and mango orchards in season."},
{name:"Barishal",img:208745,blurb:"Floating guava markets, river islands and slow backwater mornings."},
{name:"Rangamati & Bandarban",img:358457,blurb:"Kaptai Lake boats, hill trails, waterfalls and tribal craft villages."},
{name:"Saint Martin",img:460740,blurb:"Coral island walks, coconut groves and clear-water snorkelling days."},
{name:"Kuakata",img:1287460,blurb:"Sunrise and sunset from the same beach, fishing boats and Rakhine villages."}];
function G(id,name,city,img,langs,specs,years,rating,reviews,toursDone,half,full,group,badges,bio,resp,avail){return{id,name,city,img,langs,specs,years,rating,reviews,toursDone,half,full,group,badges,bio,resp,avail}}
const GUIDES=[
G("g1","Arif Chowdhury","Dhaka",614810,["Bangla","English"],["Heritage","Food","Photography"],9,4.97,412,860,2800,4800,8,["Verified ID","Licensed","Top Rated"],"Born two lanes from Lalbagh Fort, Arif reads Old Dhaka like a family album — Mughal courtyards, spice alleys, and the best kacchi queue in the city.", "within 1 hour","Weekdays & weekends"),
G("g2","Sharmin Akter","Dhaka",774909,["Bangla","English","Hindi"],["Food","Family","Shopping"],7,4.95,358,640,2600,4500,10,["Verified ID","Top Rated"],"Sharmin turns Dhaka into a gentle, delicious day for families: street-food tastings paced for children, sari workshops and calm river crossings.", "within 2 hours","Daily, 8am–8pm"),
G("g3","Tanvir Hasan","Dhaka",1222271,["Bangla","English"],["Photography","Heritage","Adventure"],6,4.89,204,410,2400,4200,6,["Verified ID","Licensed"],"A documentary photographer who guides golden-hour walks from Sadarghat boat decks to the painted rickshaw garages of Kamrangir Char.", "within 3 hours","Fri–Tue"),
G("g4","Farhana Rahman","Chattogram",733872,["Bangla","English"],["Heritage","Nature","Family"],8,4.93,289,520,2500,4300,10,["Verified ID","Licensed","Top Rated"],"Farhana links Chattogram's hilltop shrines, port viewpoints and quiet lake paths into one unhurried story of the port city.", "within 1 hour","Daily"),
G("g5","Imran Hossain","Chattogram",1681010,["Bangla","English","Urdu"],["Adventure","Food","Nature"],5,4.84,167,300,2200,3900,8,["Verified ID"],"Imran knows where the harbour wakes up: fish auctions at dawn, hill trails by mid-morning, and mezban beef done properly at lunch.", "within 4 hours","Sat–Thu"),
G("g6","Nasrin Sultana","Cox's Bazar",415829,["Bangla","English"],["Nature","Family","Photography"],10,4.98,521,940,3000,5200,12,["Verified ID","Licensed","Top Rated"],"A decade on the world's longest sea beach: Nasrin plans tide, light and crowd-free stretches so the coast feels like it belongs to you.", "within 30 minutes","Daily, sunrise starts"),
G("g7","Rasel Mia","Cox's Bazar",2379004,["Bangla","English","Hindi"],["Adventure","Nature"],6,4.87,231,430,2300,4100,8,["Verified ID","Licensed"],"Marine Drive by jeep, Himchhari's green falls, surf lessons arranged with local instructors — Rasel builds active beach days.", "within 2 hours","Daily"),
G("g8","Priya Das","Sylhet",1239291,["Bangla","English"],["Nature","Tea Culture","Photography"],7,4.94,312,560,2600,4600,8,["Verified ID","Top Rated"],"Priya grew up beside the tea gardens and explains plucking, processing and tasting with the workers who make Sylhet's famous leaf.", "within 1 hour","Daily"),
G("g9","Sajid Ahmed","Sylhet",936229,["Bangla","English","Arabic"],["Nature","Adventure","Heritage"],8,4.9,276,490,2500,4400,10,["Verified ID","Licensed"],"Ratargul's flooded forest by silent boat, Jaflong's stone river, shrine courtyards at dusk — Sajid strings Sylhet's water and faith together.", "within 2 hours","Sat–Fri"),
G("g10","Kamal Uddin","Khulna & Sundarbans",1043471,["Bangla","English"],["Nature","Wildlife","Adventure"],12,4.96,438,720,3400,6000,10,["Verified ID","Licensed","Top Rated"],"A licensed forest guide with twelve years in the mangroves: deer meadows, canal silence, and honest talk about tiger country safety.", "within 3 hours","Oct–Mar season daily"),
G("g11","Mitu Rani","Khulna & Sundarbans",733856,["Bangla","English"],["Family","Nature","Food"],5,4.88,154,260,2400,4200,8,["Verified ID"],"Mitu pairs gentle Sundarbans-edge village walks with honey collectors, pottery lanes and home-cooked river fish lunches.", "within 2 hours","Daily"),
G("g12","Hasan Mahmud","Rajshahi",845457,["Bangla","English"],["Heritage","Food","Photography"],9,4.91,267,470,2300,4000,8,["Verified ID","Licensed"],"Padma sunsets, silk looms still clattering, and mango orchards when the season turns — Hasan is Rajshahi's patient storyteller.", "within 2 hours","Daily"),
G("g13","Anika Tabassum","Rajshahi",1181690,["Bangla","English","Hindi"],["Heritage","Shopping","Family"],4,4.82,118,190,2000,3600,10,["Verified ID"],"Anika makes the silk city easy: loom visits, honest bargaining help, and the riverfront snacks locals actually queue for.", "within 4 hours","Fri–Wed"),
G("g14","Biplob Chandra","Barishal",3762800,["Bangla","English"],["Nature","Photography","Adventure"],7,4.9,203,350,2400,4300,8,["Verified ID","Licensed"],"Dawn at the floating guava market, backwater canals and island schools — Biplob photographs and explains river Bengal beautifully.", "within 2 hours","Daily, dawn starts"),
G("g15","Ruma Khatun","Barishal",3762806,["Bangla","English"],["Food","Family","Nature"],6,4.86,176,300,2200,3900,10,["Verified ID"],"Ruma's Barishal is warm and unhurried: market breakfasts, boat rides between villages, and sweet shops worth the detour.", "within 3 hours","Daily"),
G("g16","Mong Sui","Rangamati & Bandarban",3763152,["Bangla","English","Marma"],["Adventure","Nature","Culture"],11,4.95,384,680,3200,5600,8,["Verified ID","Licensed","Top Rated"],"Kaptai Lake by boat, hill village homestays arranged respectfully, and waterfall trails — Mong Sui guides the hills he calls home.", "within 2 hours","Daily"),
G("g17","Ching Hla","Rangamati & Bandarban",3769021,["Bangla","English"],["Culture","Photography","Family"],6,4.89,198,330,2700,4700,8,["Verified ID"],"Ching Hla opens doors to weaving cooperatives and hill kitchens, always with permission, always with context.", "within 3 hours","Sat–Thu"),
G("g18","Jahidul Islam","Saint Martin",91227,["Bangla","English"],["Nature","Adventure","Family"],8,4.92,295,510,2900,5000,10,["Verified ID","Licensed","Top Rated"],"Coral walks at low tide, Chera Dwip boat days and coconut-grove cycling — Jahidul keeps the island slow and safe.", "within 1 hour","Nov–Mar daily"),
G("g19","Shila Rani","Kuakata",220453,["Bangla","English"],["Nature","Family","Photography"],5,4.85,141,230,2100,3700,10,["Verified ID"],"Sunrise on one side of the beach, sunset on the other: Shila times Kuakata's double show with fishing-boat mornings in between.", "within 2 hours","Daily"),
G("g20","Dev Barua","Saint Martin",712513,["Bangla","English","Hindi"],["Photography","Nature","Adventure"],7,4.88,187,320,2600,4600,6,["Verified ID","Licensed"],"A marine-life enthusiast guiding reef-safe snorkelling spots and night-sky walks away from the jetty lights.", "within 4 hours","Nov–Mar daily")];
function T(id,title,guideId,city,img,hours,price,cat,group,desc,stops){return{id,title,guideId,city,img,hours,price,cat,group,desc,stops}}
const TOURS=[
T("t1","Old Dhaka Heritage & Biryani Walk","g1","Dhaka",338515,5,2800,"Heritage",8,"Mughal forts, Armenian church lanes and a kacchi lunch locals swear by.",["Lalbagh Fort","Ahsan Manzil","Star Mosque","Haji Biryani lane"]),
T("t2","Sadarghat Dawn Photography Walk","g3","Dhaka",457882,4,2400,"Photography",6,"Boat decks, porters and river mist in the first light of the Buriganga.",["Sadarghat terminal","Fruit boats","Shipyards","Tea stalls"]),
T("t3","Dhaka Family Food Trail","g2","Dhaka",164595,4,2600,"Food",10,"A gentle tasting route built for families, from fuchka to faluda.",["Dhanmondi lake","Street-food lane","Sari workshop","Faluda house"]),
T("t4","Chattogram Hills & Harbour Day","g4","Chattogram",1058958,7,4300,"Heritage",10,"Shrine hills, naval history and the Patenga sea breeze in one day.",["Bayazid Bostami","Naval Museum","Foy's Lake","Patenga beach"]),
T("t5","Cox's Bazar Sunrise to Inani Drive","g6","Cox's Bazar",2103864,8,5200,"Nature",12,"The great beach at dawn, Himchhari falls and coral-stone Inani by afternoon.",["Laboni sunrise","Himchhari","Marine Drive","Inani Beach"]),
T("t6","Surf & Falls Adventure Day","g7","Cox's Bazar",1287145,6,4100,"Adventure",8,"Beginner surf with local instructors, then waterfall shade and seafood.",["Surf point","Himchhari falls","Seafood lunch","Sunset point"]),
T("t7","Sylhet Tea Garden Masterclass","g8","Sylhet",753626,5,2600,"Tea Culture",8,"Pluck, roll and taste with garden workers, then a proper Sylheti lunch.",["Malnicherra garden","Processing shed","Tasting table","Seven-layer tea"]),
T("t8","Ratargul & Jaflong Water Day","g9","Sylhet",417074,9,4400,"Nature",10,"Silent boats in the swamp forest and the clear stone river at Jaflong.",["Ratargul boats","Jaflong river","Tea stalls","Shrine courtyard"]),
T("t9","Sundarbans Canal Safari","g10","Khulna & Sundarbans",672532,10,6000,"Wildlife",10,"Licensed forest entry, deer meadows and mangrove channels with a veteran guide.",["Forest station","Kotka meadow","Canal cruise","Watch tower"]),
T("t10","Sundarbans-Edge Village Day","g11","Khulna & Sundarbans",208745,6,4200,"Family",8,"Honey collectors, pottery lanes and a river-fish lunch in a forest-edge village.",["Pottery lane","Honey house","Village walk","Home lunch"]),
T("t11","Rajshahi Silk & Padma Sunset","g12","Rajshahi",386000,5,2300,"Heritage",8,"Working silk looms, the T-Badh riverfront and sunset over the Padma.",["Silk factory","Shaheb Bazar","T-Badh","Padma sunset"]),
T("t12","Barishal Floating Market at Dawn","g14","Barishal",2402777,5,2400,"Photography",8,"Guava boats, canal light and breakfast where the river trades.",["Floating market","Canal boat","Village ghat","Breakfast stalls"]),
T("t13","Kaptai Lake & Hill Villages","g16","Rangamati & Bandarban",358457,8,5600,"Adventure",8,"Lake boats, hanging bridge views and a respectful hill-village visit.",["Kaptai jetty","Hanging bridge","Weaving village","Lakeside lunch"]),
T("t14","Bandarban Waterfall Trail","g17","Rangamati & Bandarban",460740,7,4700,"Nature",8,"Forest paths to cool falls with craft stops on the way back.",["Trailhead","Waterfall pool","Craft cooperative","Hill kitchen"]),
T("t15","Saint Martin Coral Walk & Chera Dwip","g18","Saint Martin",1287460,7,5000,"Nature",10,"Low-tide coral, coconut groves and the boat to Chera Dwip.",["Jetty walk","Coral beach","Chera Dwip boat","Coconut grove"]),
T("t16","Kuakata Sunrise–Sunset Double","g19","Kuakata",699953,9,3700,"Photography",10,"Both shows from one beach, with fishing boats and Rakhine villages between.",["Sunrise point","Fishing harbour","Rakhine village","Sunset point"]),
T("t17","Chattogram Dawn Fish Auction & Hills","g5","Chattogram",847448,5,2200,"Food",8,"The harbour wakes: auctions, hill viewpoints and a mezban lunch.",["Fish auction","DC Hill","Mezban lunch","Port view"]),
T("t18","Rajshahi Mango Season Orchard Day","g13","Rajshahi",1486222,6,3600,"Food",10,"Orchard walks and tastings in mango season, silk shopping after.",["Mango orchard","Tasting shed","Silk shops","Riverfront snacks"])];
const REVIEW_POOL=[["Emily R.","United Kingdom","Booked a half day and wished we had taken the full one. Every stop had a story, and lunch was the best meal of our trip."],["Kenji T.","Japan","Punctual, thoughtful with photos, and honest about what was worth our time. The booking and meeting point were effortless."],["Priya N.","India","Felt like exploring with a knowledgeable friend. Our children were engaged the whole way and never rushed."],["Marcus L.","Germany","Clear communication before the tour, flexible when rain arrived, and deep local knowledge throughout."],["Sarah M.","Australia","Worth every taka. We saw places we would never have found alone and learned the context behind them."],["Ahmed S.","UAE","Professional, warm and organised. Payment, timing and the route all ran exactly as promised."]];
const PROMOS={LOCAL10:{pct:10,label:"10% off"},FIRSTTOUR15:{pct:15,label:"15% off your first tour"},FAMILY5:{pct:5,label:"5% family saving"},HILLDAY12:{pct:12,label:"12% off hill & island days"}};
const guideById=id=>GUIDES.find(g=>g.id===id), tourById=id=>TOURS.find(t=>t.id===id);
const favs=()=>store.get("favs",[]), isFav=id=>favs().includes(id);
function toggleFav(id){let f=favs();f=f.includes(id)?f.filter(x=>x!==id):[...f,id];store.set("favs",f);toast(f.includes(id)?"Saved to your favourites":"Removed from favourites");return f.includes(id)}
const compareList=()=>store.get("compare",[]);
function stars(r){return "★".repeat(Math.round(r))+" <b>"+r.toFixed(2)+"</b>"}
function guideCard(g){const f=isFav(g.id),c=compareList().includes(g.id);return `<article class="card"><div class="imgwrap"><a href="guide.html?id=${g.id}"><img class="ph" src="images/${g.img}.jpg" alt="Portrait of guide ${esc(g.name)} in ${esc(g.city)}"></a><button class="fav-btn ${f?"on":""}" data-fav="${g.id}" aria-label="Save ${esc(g.name)} to favourites">${f?"♥":"♡"}</button></div><div class="body"><div class="chips">${g.badges.map(b=>`<span class="chip ${b==="Top Rated"?"top":"verified"}">${b==="Top Rated"?"★ ":"✓ "}${b}</span>`).join("")}</div><h3 style="margin:0"><a href="guide.html?id=${g.id}">${esc(g.name)}</a></h3><div class="muted small">📍 ${esc(g.city)} · ${g.years} yrs guiding · responds ${g.resp}</div><div class="small">${stars(g.rating)} <span class="muted">(${g.reviews} reviews · ${g.toursDone} tours)</span></div><div class="chips">${g.specs.map(s=>`<span class="chip">${s}</span>`).join("")}</div><div class="small muted">🗣 ${g.langs.join(", ")} · groups up to ${g.group}</div><div class="foot"><span class="price">${money(g.half)}<span class="small muted"> / half day</span></span><span style="display:flex;gap:8px"><button class="btn ghost small" data-compare="${g.id}">${c?"✓ Comparing":"Compare"}</button><a class="btn small" href="guide.html?id=${g.id}">View guide</a></span></div></div></article>`}
function tourCard(t){const g=guideById(t.guideId);return `<article class="card"><div class="imgwrap"><a href="tour.html?id=${t.id}"><img class="ph" src="images/${t.img}.jpg" alt="${esc(t.title)} in ${esc(t.city)}"></a></div><div class="body"><div class="chips"><span class="chip">${t.cat}</span><span class="chip">${t.hours} hours</span><span class="chip">up to ${t.group} guests</span></div><h3 style="margin:0"><a href="tour.html?id=${t.id}">${esc(t.title)}</a></h3><div class="muted small">📍 ${esc(t.city)} · with <a href="guide.html?id=${g.id}">${esc(g.name)}</a> · ${stars(g.rating)}</div><p class="small" style="margin:0">${esc(t.desc)}</p><div class="foot"><span class="price">${money(t.price)}<span class="small muted"> / group</span></span><a class="btn small" href="booking.html?tour=${t.id}">Book this tour</a></div></div></article>`}
function bindCards(root=document){$$("[data-fav]",root).forEach(b=>b.onclick=e=>{e.preventDefault();const on=toggleFav(b.dataset.fav);b.classList.toggle("on",on);b.textContent=on?"♥":"♡"});$$("[data-compare]",root).forEach(b=>b.onclick=()=>{let c=compareList();if(c.includes(b.dataset.compare))c=c.filter(x=>x!==b.dataset.compare);else{if(c.length>=3){toast("You can compare up to 3 guides");return}c.push(b.dataset.compare)}store.set("compare",c);renderCompareBar();b.textContent=c.includes(b.dataset.compare)?"✓ Comparing":"Compare"})}
function renderCompareBar(){let bar=$("#compareBar");if(!bar){bar=document.createElement("div");bar.id="compareBar";bar.className="compare-bar";document.body.appendChild(bar)}const c=compareList();if(!c.length){bar.className="compare-bar";bar.innerHTML="";return}bar.className="compare-bar show";bar.innerHTML=`<b>Compare (${c.length}/3):</b> ${c.map(id=>esc(guideById(id).name.split(" ")[0])).join(", ")} <button class="btn small" id="cmpOpen" style="margin-left:8px">Compare now</button> <button class="btn ghost small" id="cmpClear">Clear</button>`;$("#cmpClear").onclick=()=>{store.set("compare",[]);renderCompareBar();location.reload()};$("#cmpOpen").onclick=openCompare}
function openCompare(){const c=compareList().map(guideById);if(c.length<2){toast("Pick at least 2 guides to compare");return}let m=$("#modalBg");if(!m){m=document.createElement("div");m.id="modalBg";m.className="modal-bg";document.body.appendChild(m)}m.innerHTML=`<div class="modal"><h3>Guide comparison</h3><div style="overflow:auto"><table><tr><th></th>${c.map(g=>`<th><img src="images/${g.img}.jpg" alt="${esc(g.name)}" style="width:90px;height:90px;object-fit:cover;border-radius:12px"><br>${esc(g.name)}</th>`).join("")}</tr>${[["City",g=>g.city],["Rating",g=>g.rating+" ("+g.reviews+" reviews)"],["Experience",g=>g.years+" years · "+g.toursDone+" tours"],["Languages",g=>g.langs.join(", ")],["Specialities",g=>g.specs.join(", ")],["Half day",g=>money(g.half)],["Full day",g=>money(g.full)],["Max group",g=>g.group],["Responds",g=>g.resp]].map(([k,f])=>`<tr><th>${k}</th>${c.map(g=>`<td>${esc(f(g))}</td>`).join("")}</tr>`).join("")}<tr><th></th>${c.map(g=>`<td><a class="btn small" href="guide.html?id=${g.id}">View guide</a></td>`).join("")}</tr></table></div><p><button class="btn ghost" onclick="document.getElementById('modalBg').classList.remove('open')">Close</button></p></div>`;m.classList.add("open");m.onclick=e=>{if(e.target===m)m.classList.remove("open")}}
/* auth */
const users=()=>store.get("users",[]), session=()=>store.get("session",null), currentUser=()=>users().find(u=>u.email===session())||null;
function renderAuth(){const a=$("#authArea");if(!a)return;const u=currentUser();a.innerHTML=u?`<a href="dashboard.html">Hi, ${esc(u.name.split(" ")[0])}</a> <button class="btn ghost small" id="logoutBtn" type="button">Log out</button>`:`<a href="login.html">Log in</a> <a class="btn small" href="signup.html">Sign up</a>`;const l=$("#logoutBtn");if(l)l.onclick=()=>{store.set("session",null);toast("Logged out. See you soon!");setTimeout(()=>location.href="index.html",600)}}
function validField(input,ok){input.closest(".field")?.classList.toggle("invalid",!ok);return ok}
const emailOk=v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), phoneOk=v=>/^(\+?880|0)1[3-9]\d{8}$/.test(v.replace(/[\s-]/g,""));
/* page: home */
function pageHome(){
 const citySel=$("#hsCity");CITIES.forEach(c=>citySel.add(new Option(c.name,c.name)));
 $("#hsDate").min=new Date().toISOString().slice(0,10);
 $("#heroSearch").onsubmit=e=>{e.preventDefault();const q=new URLSearchParams({city:citySel.value,date:$("#hsDate").value,group:$("#hsGroup").value});location.href="guides.html?"+q};
 const featured=[...GUIDES].sort((a,b)=>b.rating*b.reviews-a.rating*a.reviews).slice(0,6);
 $("#featuredGuides").innerHTML=featured.map(guideCard).join("");bindCards();
 $("#cityGrid").innerHTML=CITIES.map(c=>`<a class="city" href="guides.html?city=${encodeURIComponent(c.name)}"><img src="images/${c.img}.jpg" alt="${esc(c.name)} travel scene"><span>${esc(c.name)}<br><small style="font-family:sans-serif;font-size:.78rem;font-weight:600">${GUIDES.filter(g=>g.city===c.name).length} guides</small></span></a>`).join("");
 $("#featuredTours").innerHTML=TOURS.slice(0,3).map(tourCard).join("");
 $("#testimonials").innerHTML=REVIEW_POOL.slice(0,3).map(r=>`<div class="quote"><div style="color:var(--gold)">★★★★★</div><p>“${r[2]}”</p><b>${r[0]}</b> <span class="muted">· ${r[1]}</span></div>`).join("");
 $("#statGuides").textContent=GUIDES.length+"+";$("#statCities").textContent=CITIES.length;
}
/* page: guides */
function pageGuides(){
 const p=new URLSearchParams(location.search);
 const fill=(id,vals)=>{const s=$(id);vals.forEach(v=>s.add(new Option(v,v)))};
 fill("#fCity",CITIES.map(c=>c.name));fill("#fLang",[...new Set(GUIDES.flatMap(g=>g.langs))]);fill("#fSpec",[...new Set(GUIDES.flatMap(g=>g.specs))].sort());
 if(p.get("city"))$("#fCity").value=p.get("city");if(p.get("q"))$("#fQ").value=p.get("q");if(p.get("group"))$("#fGroup").value=p.get("group");
 const price=$("#fPrice");price.max=Math.max(...GUIDES.map(g=>g.half));price.value=price.max;
 function run(){
  const q=$("#fQ").value.toLowerCase(),city=$("#fCity").value,lang=$("#fLang").value,spec=$("#fSpec").value,rating=+$("#fRating").value,group=+$("#fGroup").value||1,max=+price.value;
  $("#priceOut").textContent="Up to "+money(max)+" / half day";
  let list=GUIDES.filter(g=>(!q||(g.name+" "+g.city+" "+g.specs.join(" ")).toLowerCase().includes(q))&&(!city||g.city===city)&&(!lang||g.langs.includes(lang))&&(!spec||g.specs.includes(spec))&&g.rating>=rating&&g.group>=group&&g.half<=max);
  const sort=$("#fSort").value;
  if(sort==="rating")list.sort((a,b)=>b.rating-a.rating);else if(sort==="reviews")list.sort((a,b)=>b.reviews-a.reviews);else if(sort==="low")list.sort((a,b)=>a.half-b.half);else if(sort==="high")list.sort((a,b)=>b.half-a.half);else if(sort==="exp")list.sort((a,b)=>b.years-a.years);
  $("#guideCount").textContent=list.length+" guide"+(list.length===1?"":"s")+" found";
  $("#guideGrid").innerHTML=list.length?list.map(guideCard).join(""):`<div class="empty" style="grid-column:1/-1"><h3>No guides match those filters yet</h3><p class="muted">Try widening the price or clearing a filter — new guides join every week.</p><button class="btn" id="clearF">Clear all filters</button></div>`;
  bindCards();const cf=$("#clearF");if(cf)cf.onclick=()=>location.href="guides.html";
 }
 ["fQ","fCity","fLang","fSpec","fRating","fGroup","fSort","fPrice"].forEach(id=>$("#"+id).addEventListener("input",run));run();
}
/* page: guide detail */
function pageGuide(){
 const g=guideById(new URLSearchParams(location.search).get("id"))||GUIDES[0];
 document.title=g.name+" — local guide in "+g.city+" | GuideLocal";
 const myTours=TOURS.filter(t=>t.guideId===g.id);
 const gallery=[g.img,...myTours.map(t=>t.img),CITIES.find(c=>c.name===g.city).img,338515].filter((v,i,a)=>a.indexOf(v)===i).slice(0,5);
 const reviews=[0,1,2].map(i=>REVIEW_POOL[(+g.id.slice(1)+i)%REVIEW_POOL.length]);
 $("#guideDetail").innerHTML=`
 <p><a href="guides.html">← All guides</a></p>
 <div class="detail"><div>
  <div class="gallery">${gallery.map((im,i)=>`<img src="images/${im}.jpg" alt="${i===0?"Portrait of "+esc(g.name):esc(g.city)+" scene with "+esc(g.name)}" data-gal="${im}">`).join("")}</div>
  <h1 style="margin-top:22px">${esc(g.name)}</h1>
  <p class="muted">📍 ${esc(g.city)} · ${g.years} years guiding · ${g.toursDone} tours completed · responds ${g.resp} · availability: ${esc(g.avail)}</p>
  <div class="chips">${g.badges.map(b=>`<span class="chip ${b==="Top Rated"?"top":"verified"}">${b==="Top Rated"?"★ ":"✓ "}${b}</span>`).join("")}${g.specs.map(s=>`<span class="chip">${s}</span>`).join("")}</div>
  <p style="font-size:1.08rem">${esc(g.bio)}</p>
  <p><b>Languages:</b> ${g.langs.join(", ")} &nbsp;·&nbsp; <b>Group size:</b> up to ${g.group} guests &nbsp;·&nbsp; <b>Rating:</b> ${stars(g.rating)} (${g.reviews} verified reviews)</p>
  <h2>Tours with ${esc(g.name.split(" ")[0])}</h2>
  <div class="cards" style="grid-template-columns:repeat(2,1fr)">${myTours.length?myTours.map(tourCard).join(""):`<div class="panel">Custom routes on request — message ${esc(g.name.split(" ")[0])} with your dates and interests.</div>`}</div>
  <h2 style="margin-top:34px">Traveller reviews</h2>
  ${reviews.map(r=>`<div class="quote" style="margin-bottom:14px"><div style="color:var(--gold)">★★★★★</div><p>“${r[2]}”</p><b>${r[0]}</b> <span class="muted">· ${r[1]} · verified booking</span></div>`).join("")}
  <h2 style="margin-top:34px">Message ${esc(g.name.split(" ")[0])}</h2>
  <form id="msgForm" class="panel" novalidate>
   <div class="form-grid" style="grid-template-columns:1fr 1fr">
    <div class="field"><label>Your name</label><input id="mName" autocomplete="name"><span class="err">Please tell the guide your name.</span></div>
    <div class="field"><label>Email</label><input id="mEmail" type="email" autocomplete="email"><span class="err">Enter a valid email address.</span></div>
   </div>
   <div class="field" style="margin-top:12px"><label>Message</label><textarea id="mText" rows="4"></textarea><span class="err">Write at least 10 characters.</span></div>
   <p><button class="btn" type="submit">Send message</button> <span class="muted small">Typically replies ${g.resp}.</span></p>
  </form>
 </div>
 <aside class="panel sticky">
  <div class="price" style="font-size:1.6rem">${money(g.half)} <span class="small muted">/ half day</span></div>
  <p class="muted small">${money(g.full)} full day · free cancellation up to 48 hours before</p>
  <div class="field"><label>Date</label><input type="date" id="cDate"><span class="err">Choose a future date.</span></div>
  <div class="field" style="margin-top:12px"><label>Duration</label><select id="cDur"><option value="half">Half day (up to 4 hours)</option><option value="full">Full day (up to 9 hours)</option></select></div>
  <div class="field" style="margin-top:12px"><label>Guests</label><input type="number" id="cGuests" value="2" min="1" max="${g.group}"><span class="err">1–${g.group} guests for this guide.</span></div>
  <table style="margin-top:14px"><tr><td>Guide fee</td><td id="cBase" style="text-align:right"></td></tr><tr><td>Extra guests (beyond 4)</td><td id="cExtra" style="text-align:right"></td></tr><tr><td>GuideLocal service & protection</td><td id="cFee" style="text-align:right"></td></tr><tr><th>Total</th><th id="cTotal" style="text-align:right"></th></tr></table>
  <p><button class="btn" id="bookBtn" style="width:100%">Book ${esc(g.name.split(" ")[0])}</button></p>
  <p><button class="btn ghost" id="favBtn" style="width:100%">${isFav(g.id)?"♥ Saved to favourites":"♡ Save to favourites"}</button></p>
  <p class="small muted">✓ Verified identity &nbsp; ✓ Secure payment hold &nbsp; ✓ Free cancellation 48h+</p>
 </aside></div>`;
 const dateEl=$("#cDate");dateEl.min=new Date().toISOString().slice(0,10);dateEl.value=new Date(Date.now()+864e5*3).toISOString().slice(0,10);
 function calc(){const dur=$("#cDur").value,guests=Math.max(1,+$("#cGuests").value||1);const base=dur==="half"?g.half:g.full;const extra=Math.max(0,guests-4)*400;const fee=Math.round((base+extra)*0.08);$("#cBase").textContent=money(base);$("#cExtra").textContent=money(extra);$("#cFee").textContent=money(fee);$("#cTotal").textContent=money(base+extra+fee);return{base,extra,fee,total:base+extra+fee}}
 ["cDur","cGuests"].forEach(id=>$("#"+id).addEventListener("input",calc));calc();
 $("#bookBtn").onclick=()=>{const okD=validField(dateEl,dateEl.value&&dateEl.value>=dateEl.min);const gv=$("#cGuests");const okG=validField(gv,+gv.value>=1&&+gv.value<=g.group);if(!okD||!okG){toast("Please check the date and guest count");return}const q=new URLSearchParams({guide:g.id,date:dateEl.value,dur:$("#cDur").value,guests:gv.value});location.href="booking.html?"+q};
 $("#favBtn").onclick=e=>{const on=toggleFav(g.id);e.target.textContent=on?"♥ Saved to favourites":"♡ Save to favourites"};
 $$("[data-gal]").forEach(im=>im.onclick=()=>{const first=$(".gallery img");const tmp=first.src;first.src=im.src;im.src=tmp});
 $("#msgForm").onsubmit=e=>{e.preventDefault();const ok=[validField($("#mName"),$("#mName").value.trim().length>=2),validField($("#mEmail"),emailOk($("#mEmail").value)),validField($("#mText"),$("#mText").value.trim().length>=10)].every(Boolean);if(!ok)return;const msgs=store.get("messages",[]);msgs.unshift({id:"M"+Date.now(),guideId:g.id,guideName:g.name,name:$("#mName").value.trim(),email:$("#mEmail").value.trim(),text:$("#mText").value.trim(),at:new Date().toISOString(),reply:"Thanks for writing! I have your dates noted and will confirm the meeting point shortly. — "+g.name.split(" ")[0]});store.set("messages",msgs);e.target.reset();toast("Message sent to "+g.name.split(" ")[0]+" — see it in your dashboard")};
 bindCards();
}
/* tours list + detail */
function pageTours(){
 const fill=(id,vals)=>{const s=$(id);vals.forEach(v=>s.add(new Option(v,v)))};
 fill("#tCity",CITIES.map(c=>c.name));fill("#tCat",[...new Set(TOURS.map(t=>t.cat))].sort());
 function run(){const q=$("#tQ").value.toLowerCase(),city=$("#tCity").value,cat=$("#tCat").value,max=+$("#tMax").value||999999,sort=$("#tSort").value;
  let list=TOURS.filter(t=>(!q||(t.title+" "+t.city+" "+t.cat).toLowerCase().includes(q))&&(!city||t.city===city)&&(!cat||t.cat===cat)&&t.price<=max);
  if(sort==="low")list.sort((a,b)=>a.price-b.price);else if(sort==="high")list.sort((a,b)=>b.price-a.price);else if(sort==="long")list.sort((a,b)=>b.hours-a.hours);
  $("#tourCount").textContent=list.length+" tour experiences";
  $("#tourGrid").innerHTML=list.length?list.map(tourCard).join(""):`<div class="empty" style="grid-column:1/-1"><h3>No tours match</h3><p class="muted">Loosen a filter or browse all guides for a custom route.</p><a class="btn" href="guides.html">Browse guides</a></div>`}
 ["tQ","tCity","tCat","tMax","tSort"].forEach(id=>$("#"+id).addEventListener("input",run));run();
}
function pageTour(){
 const t=tourById(new URLSearchParams(location.search).get("id"))||TOURS[0];const g=guideById(t.guideId);
 document.title=t.title+" | GuideLocal";
 $("#tourDetail").innerHTML=`<p><a href="tours.html">← All tours</a></p><div class="detail"><div>
 <img src="images/${t.img}.jpg" alt="${esc(t.title)}" style="width:100%;height:420px;object-fit:cover;border-radius:22px">
 <h1 style="margin-top:20px">${esc(t.title)}</h1><p class="muted">📍 ${esc(t.city)} · ${t.hours} hours · up to ${t.group} guests · ${t.cat}</p>
 <p style="font-size:1.08rem">${esc(t.desc)}</p><h2>Route highlights</h2>
 <ol>${t.stops.map(s=>`<li style="margin-bottom:8px"><b>${esc(s)}</b></li>`).join("")}</ol>
 <h2>Included</h2><ul><li>Licensed local guide for the full route</li><li>Meeting-point pickup within the city centre</li><li>Route planning, photo stops and local introductions</li><li>Free cancellation up to 48 hours before</li></ul>
 <p class="muted small">Entrance tickets, meals and transport beyond the walking route are paid locally unless your guide confirms otherwise in messages.</p></div>
 <aside class="panel sticky"><div class="price" style="font-size:1.6rem">${money(t.price)} <span class="small muted">/ group</span></div>
 <p>With <a href="guide.html?id=${g.id}"><b>${esc(g.name)}</b></a><br><span class="muted small">${stars(g.rating)} (${g.reviews} reviews) · responds ${g.resp}</span></p>
 <img src="images/${g.img}.jpg" alt="Portrait of ${esc(g.name)}" style="width:100%;height:200px;object-fit:cover;border-radius:14px">
 <p><a class="btn" style="width:100%" href="booking.html?tour=${t.id}">Book this tour</a></p>
 <p><a class="btn ghost" style="width:100%" href="guide.html?id=${g.id}">Message the guide</a></p></aside></div>`;
}
/* booking */
function pageBooking(){
 const p=new URLSearchParams(location.search);
 const tour=p.get("tour")?tourById(p.get("tour")):null;
 const g=guideById(p.get("guide")||(tour&&tour.guideId))||GUIDES[0];
 let step=1,promo=null;
 const u=currentUser();
 $("#bkTitle").textContent=tour?("Book: "+tour.title):("Book "+g.name);
 $("#bkSub").textContent=tour?(tour.hours+" hours · "+tour.city+" · up to "+tour.group+" guests"):(g.city+" · responds "+g.resp+" · free cancellation 48h+");
 $("#bkSummary").innerHTML=`<img src="images/${tour?tour.img:g.img}.jpg" alt="${esc(tour?tour.title:g.name)}" style="width:100%;height:190px;object-fit:cover;border-radius:14px"><h3 style="margin-top:14px">${esc(tour?tour.title:g.name+" — private guiding")}</h3><p class="muted small">📍 ${esc(tour?tour.city:g.city)} · Guide: <a href="guide.html?id=${g.id}">${esc(g.name)}</a> · ${stars(g.rating)}</p><div id="bkLines"></div>`;
 const dateEl=$("#bkDate");dateEl.min=new Date().toISOString().slice(0,10);dateEl.value=p.get("date")||new Date(Date.now()+864e5*4).toISOString().slice(0,10);
 if(p.get("dur"))$("#bkDur").value=p.get("dur");if(p.get("guests"))$("#bkGuests").value=p.get("guests");
 if(u){$("#bkName").value=u.name;$("#bkEmail").value=u.email;if(u.phone)$("#bkPhone").value=u.phone}
 function totals(){const dur=$("#bkDur").value,guests=Math.max(1,+$("#bkGuests").value||1);
  const base=tour?tour.price:(dur==="half"?g.half:g.full);
  const extraGuests=Math.max(0,guests-4)*400;
  const extras=$$(".bk-extra:checked").reduce((s,c)=>s+ +c.value,0);
  const sub=base+extraGuests+extras;const disc=promo?Math.round(sub*promo.pct/100):0;const fee=Math.round((sub-disc)*0.08);
  return{base,extraGuests,extras,sub,disc,fee,total:sub-disc+fee,guests,dur}}
 function render(){const x=totals();
  $("#bkLines").innerHTML=`<table><tr><td>${tour?"Tour fee":"Guide fee ("+(x.dur==="half"?"half":"full")+" day)"}</td><td style="text-align:right">${money(x.base)}</td></tr>${x.extraGuests?`<tr><td>Extra guests</td><td style="text-align:right">${money(x.extraGuests)}</td></tr>`:""}${x.extras?`<tr><td>Extras</td><td style="text-align:right">${money(x.extras)}</td></tr>`:""}${x.disc?`<tr><td>Promo saving</td><td style="text-align:right">−${money(x.disc)}</td></tr>`:""}<tr><td>Service & protection (8%)</td><td style="text-align:right">${money(x.fee)}</td></tr><tr><th>Total due</th><th style="text-align:right">${money(x.total)}</th></tr></table><p class="small muted">Free cancellation up to 48 hours before the tour. Loyalty points earned: <b>${Math.floor(x.total/100)}</b>.</p>`;
  $$(".bk-step").forEach((s,i)=>s.style.display=i===step-1?"block":"none");
  $$("#bkProgress span").forEach((s,i)=>s.classList.toggle("on",i<step));
  $("#bkBack").style.display=step===1?"none":"inline-block";
  $("#bkNext").textContent=step===3?"Confirm booking":"Continue";
 }
 ["bkDur","bkGuests","bkDate"].forEach(id=>$("#"+id).addEventListener("input",render));
 $$(".bk-extra").forEach(c=>c.addEventListener("change",render));
 $("#promoBtn").onclick=()=>{const code=$("#bkPromo").value.trim().toUpperCase();if(PROMOS[code]){promo=PROMOS[code];toast("Promo applied: "+PROMOS[code].label)}else{promo=null;toast("That promo code is not recognised")}render()};
 $("#bkBack").onclick=()=>{if(step>1){step--;render()}};
 $("#bkNext").onclick=()=>{
  if(step===1){const ok=[validField(dateEl,dateEl.value&&dateEl.value>=dateEl.min),validField($("#bkGuests"),+$("#bkGuests").value>=1&&+$("#bkGuests").value<=(tour?tour.group:g.group)),validField($("#bkMeet"),$("#bkMeet").value.trim().length>=3)].every(Boolean);if(!ok){toast("Please complete step 1");return}step=2;render();return}
  if(step===2){const ok=[validField($("#bkName"),$("#bkName").value.trim().length>=2),validField($("#bkEmail"),emailOk($("#bkEmail").value)),validField($("#bkPhone"),phoneOk($("#bkPhone").value))].every(Boolean);if(!ok){toast("Please check traveller details");return}step=3;render();return}
  const pay=$("input[name=pay]:checked").value;
  if(pay!=="cash"){const ref=$("#bkPayRef");if(!validField(ref,ref.value.trim().length>=6)){toast("Enter the transaction reference, or choose pay in cash");return}}
  const x=totals();const ref="GL-"+Math.random().toString(36).slice(2,8).toUpperCase();
  const booking={ref,guideId:g.id,guideName:g.name,tourId:tour?tour.id:null,title:tour?tour.title:"Private guiding with "+g.name,city:tour?tour.city:g.city,date:dateEl.value,time:$("#bkTime").value,dur:x.dur,guests:x.guests,meet:$("#bkMeet").value.trim(),name:$("#bkName").value.trim(),email:$("#bkEmail").value.trim(),phone:$("#bkPhone").value.trim(),pay,total:x.total,points:Math.floor(x.total/100),status:"Confirmed",created:new Date().toISOString()};
  const all=store.get("bookings",[]);all.unshift(booking);store.set("bookings",all);
  $("#bkMain").innerHTML=`<div class="panel" style="text-align:center;padding:40px"><div style="font-size:3rem">📍</div><h2>Booking confirmed</h2><p>Reference <b style="font-size:1.3rem">${ref}</b></p><p>${esc(booking.title)}<br>${booking.date} at ${booking.time} · ${booking.guests} guests · meet at ${esc(booking.meet)}</p><p>Total ${money(booking.total)} via ${pay==="cash"?"cash to your guide":pay} · ${booking.points} loyalty points earned</p><p class="muted">${esc(g.name)} typically responds ${g.resp} and will message your meeting details.</p><p><a class="btn" href="dashboard.html">View in dashboard</a> <a class="btn ghost" href="guides.html">Browse more guides</a></p></div>`;
  toast("Booking "+ref+" confirmed");
 };
 render();
}
/* become a guide */
function pageBecome(){
 const citySel=$("#bgCity");CITIES.forEach(c=>citySel.add(new Option(c.name,c.name)));
 function calc(){const days=+$("#earnDays").value,rate=+$("#earnRate").value;$("#earnDaysOut").textContent=days+" days / month";$("#earnRateOut").textContent=money(rate)+" / day";const gross=days*rate;$("#earnOut").innerHTML=`<b style="font-size:1.5rem">${money(gross*0.88)}</b> estimated monthly take-home<br><span class="muted small">After the 12% GuideLocal service fee, before your own costs. Top guides in Dhaka and Cox's Bazar earn ${money(65000)}+ in peak months.</span>`}
 ["earnDays","earnRate"].forEach(id=>$("#"+id).addEventListener("input",calc));calc();
 $("#bgForm").onsubmit=e=>{e.preventDefault();
  const ok=[validField($("#bgName"),$("#bgName").value.trim().length>=2),validField($("#bgEmail"),emailOk($("#bgEmail").value)),validField($("#bgPhone"),phoneOk($("#bgPhone").value)),validField($("#bgLangs"),$("#bgLangs").value.trim().length>=2),validField($("#bgBio"),$("#bgBio").value.trim().length>=40),validField($("#bgAgree"),$("#bgAgree").checked)].every(Boolean);
  if(!ok){toast("Please complete the application fields");return}
  const apps=store.get("guideApps",[]);apps.unshift({name:$("#bgName").value.trim(),city:citySel.value,email:$("#bgEmail").value.trim(),at:new Date().toISOString(),status:"Under review"});store.set("guideApps",apps);
  e.target.innerHTML=`<div class="notice"><h3>Application received, ${esc($("#bgName").value.trim().split(" ")[0])}!</h3><p>Our guide team reviews every application within 5 working days. Next steps: identity verification, a short video call, and your first route review. A summary is saved in your dashboard.</p><p><a class="btn" href="dashboard.html">Go to dashboard</a></p></div>`;
  toast("Guide application submitted")};
}
/* auth pages */
function pageSignup(){
 $("#suForm").onsubmit=e=>{e.preventDefault();const name=$("#suName").value.trim(),email=$("#suEmail").value.trim().toLowerCase(),phone=$("#suPhone").value.trim(),pw=$("#suPw").value;
  const ok=[validField($("#suName"),name.length>=2),validField($("#suEmail"),emailOk(email)),validField($("#suPhone"),!phone||phoneOk(phone)),validField($("#suPw"),pw.length>=8),validField($("#suAgree"),$("#suAgree").checked)].every(Boolean);if(!ok)return;
  const all=users();if(all.some(u=>u.email===email)){toast("An account with that email already exists — try logging in");return}
  const salt=Math.random().toString(36).slice(2,10);all.push({name,email,phone,salt,hash:hashPw(pw,salt),created:new Date().toISOString()});store.set("users",all);store.set("session",email);
  toast("Welcome to GuideLocal, "+name.split(" ")[0]+"!");setTimeout(()=>location.href="dashboard.html",700)};
}
function pageLogin(){
 const next=new URLSearchParams(location.search).get("next")||"dashboard.html";
 $("#liForm").onsubmit=e=>{e.preventDefault();const email=$("#liEmail").value.trim().toLowerCase(),pw=$("#liPw").value;
  const u=users().find(x=>x.email===email);
  if(!u||u.hash!==hashPw(pw,u.salt)){validField($("#liPw"),false);toast("Email or password not recognised");return}
  store.set("session",email);toast("Welcome back, "+u.name.split(" ")[0]+"!");setTimeout(()=>location.href=next,600)};
}
function pageForgot(){
 let stage=1;
 $("#fpForm").onsubmit=e=>{e.preventDefault();const email=$("#fpEmail").value.trim().toLowerCase();
  if(stage===1){if(!validField($("#fpEmail"),emailOk(email)))return;
   if(!users().some(u=>u.email===email)){toast("No account found for that email");return}
   const code=String(Math.floor(100000+Math.random()*900000));store.set("reset",{email,code,exp:Date.now()+900000});
   $("#fpNotice").innerHTML=`<div class="notice">Your reset code is <b style="font-size:1.3rem">${code}</b> — shown here because this browser holds your account. It expires in 15 minutes.</div>`;
   $("#fpStage2").style.display="block";$("#fpBtn").textContent="Reset password";stage=2;return}
  const r=store.get("reset",null);const code=$("#fpCode").value.trim(),pw=$("#fpPw").value;
  const ok=[validField($("#fpCode"),r&&r.email===email&&r.code===code&&Date.now()<r.exp),validField($("#fpPw"),pw.length>=8)].every(Boolean);
  if(!ok){toast("Check the code and choose a password of 8+ characters");return}
  const all=users();const u=all.find(x=>x.email===email);u.salt=Math.random().toString(36).slice(2,10);u.hash=hashPw(pw,u.salt);store.set("users",all);store.set("reset",null);store.set("session",email);
  toast("Password reset — you are logged in");setTimeout(()=>location.href="dashboard.html",700)};
}
/* dashboard */
function pageDashboard(){
 const u=currentUser();const root=$("#dashRoot");
 if(!u){root.innerHTML=`<div class="empty"><h2>Log in to see your dashboard</h2><p class="muted">Bookings, favourites, messages and loyalty points live here.</p><p><a class="btn" href="login.html?next=dashboard.html">Log in</a> <a class="btn ghost" href="signup.html">Create account</a></p></div>`;return}
 const bookings=store.get("bookings",[]),msgs=store.get("messages",[]),apps=store.get("guideApps",[]);
 const points=bookings.filter(b=>b.status==="Confirmed").reduce((s,b)=>s+(b.points||0),0);
 const tier=points>=500?"Gold Explorer":points>=200?"Silver Explorer":"Bronze Explorer";
 const nextTier=points>=500?"Top tier reached — enjoy priority guide matching.":(points>=200?`Earn ${500-points} more points for Gold.`:`Earn ${200-points} more points for Silver.`);
 root.innerHTML=`
 <h1>Assalamu alaikum, ${esc(u.name.split(" ")[0])}</h1>
 <div class="stats"><div class="stat"><b>${bookings.filter(b=>b.status==="Confirmed").length}</b>upcoming bookings</div><div class="stat"><b>${favs().length}</b>favourite guides</div><div class="stat"><b>${points}</b>loyalty points</div><div class="stat"><b style="font-size:1.25rem">${tier}</b>${nextTier}</div></div>
 <div class="tabs">${["Bookings","Favourites","Messages","Profile"].map((t,i)=>`<button class="tab ${i===0?"on":""}" data-tab="${t}">${t}</button>`).join("")}</div>
 <div id="tabBody"></div>`;
 function show(tab){$$(".tab").forEach(b=>b.classList.toggle("on",b.dataset.tab===tab));const body=$("#tabBody");
  if(tab==="Bookings"){body.innerHTML=bookings.length?bookings.map((b,i)=>`<div class="panel" style="margin-bottom:14px"><div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap"><div><b>${esc(b.title)}</b><br><span class="muted small">${b.ref} · ${b.date} ${b.time} · ${b.guests} guests · meet: ${esc(b.meet)} · ${money(b.total)} via ${esc(b.pay)}</span></div><span class="chip ${b.status==="Confirmed"?"verified":"top"}">${b.status}</span></div>${b.status==="Confirmed"?`<p class="small muted">Cancellation: full refund 48h+ before, 50% within 48h, guide fee kept within 12h.</p><button class="btn ghost small" data-cancel="${i}">Cancel booking</button>`:""}</div>`).join(""):`<div class="empty"><h3>No bookings yet</h3><p class="muted">Your first local guide is one search away.</p><a class="btn" href="guides.html">Find a guide</a></div>`;
   $$("[data-cancel]").forEach(btn=>btn.onclick=()=>{const b=bookings[+btn.dataset.cancel];const hrs=(new Date(b.date+"T"+b.time)-Date.now())/36e5;const refund=hrs>=48?b.total:hrs>=12?Math.round(b.total/2):0;b.status="Cancelled";store.set("bookings",bookings);toast("Booking "+b.ref+" cancelled. Refund due: "+money(refund));pageDashboard()});}
  if(tab==="Favourites"){const list=favs().map(guideById).filter(Boolean);body.innerHTML=list.length?`<div class="cards">${list.map(guideCard).join("")}</div>`:`<div class="empty"><h3>No favourites yet</h3><p class="muted">Tap the heart on any guide to save them here.</p><a class="btn" href="guides.html">Browse guides</a></div>`;bindCards(body)}
  if(tab==="Messages"){body.innerHTML=msgs.length?msgs.map(m=>`<div class="panel" style="margin-bottom:14px"><b>${esc(m.guideName)}</b> <span class="muted small">${new Date(m.at).toLocaleString()}</span><p>You: ${esc(m.text)}</p><div class="notice">${esc(m.reply)}</div></div>`).join(""):`<div class="empty"><h3>No messages yet</h3><p class="muted">Message a guide from their profile page.</p><a class="btn" href="guides.html">Find a guide</a></div>`}
  if(tab==="Profile"){body.innerHTML=`<div class="panel"><h3>Profile</h3><p><b>${esc(u.name)}</b><br>${esc(u.email)}${u.phone?"<br>"+esc(u.phone):""}<br><span class="muted small">Member since ${new Date(u.created).toLocaleDateString()} · ${tier} · ${points} points</span></p>${apps.length?`<h3>Guide application</h3><p>${esc(apps[0].name)} — ${esc(apps[0].city)} · <span class="chip top">${esc(apps[0].status)}</span></p>`:""}<form id="pfForm" novalidate><div class="form-grid" style="grid-template-columns:1fr 1fr"><div class="field"><label>Display name</label><input id="pfName" value="${esc(u.name)}"><span class="err">At least 2 characters.</span></div><div class="field"><label>Phone</label><input id="pfPhone" value="${esc(u.phone||"")}"><span class="err">Enter a valid Bangladeshi mobile.</span></div></div><p><button class="btn" type="submit">Save profile</button></p></form></div>`;
   $("#pfForm").onsubmit=e=>{e.preventDefault();const ok=[validField($("#pfName"),$("#pfName").value.trim().length>=2),validField($("#pfPhone"),!$("#pfPhone").value.trim()||phoneOk($("#pfPhone").value))].every(Boolean);if(!ok)return;const all=users();const me=all.find(x=>x.email===u.email);me.name=$("#pfName").value.trim();me.phone=$("#pfPhone").value.trim();store.set("users",all);toast("Profile saved");renderAuth()}}
 }
 $$(".tab").forEach(b=>b.onclick=()=>show(b.dataset.tab));show("Bookings");
}
/* faq + contact */
function pageFaq(){$$(".faq-item button").forEach(b=>b.onclick=()=>b.parentElement.classList.toggle("open"))}
function pageContact(){
 $("#ctForm").onsubmit=e=>{e.preventDefault();const ok=[validField($("#ctName"),$("#ctName").value.trim().length>=2),validField($("#ctEmail"),emailOk($("#ctEmail").value)),validField($("#ctMsg"),$("#ctMsg").value.trim().length>=10)].every(Boolean);if(!ok)return;
  const all=store.get("contactMsgs",[]);all.unshift({name:$("#ctName").value.trim(),topic:$("#ctTopic").value,at:new Date().toISOString()});store.set("contactMsgs",all);e.target.reset();toast("Thanks — we reply within one working day")};
}
/* shared init */
document.addEventListener("DOMContentLoaded",()=>{
 const theme=store.get("theme","light");document.documentElement.dataset.theme=theme;
 const tb=$("#themeBtn");if(tb){tb.textContent=theme==="dark"?"☀":"☾";tb.onclick=()=>{const n=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=n;store.set("theme",n);tb.textContent=n==="dark"?"☀":"☾"}}
 const burger=$("#burgerBtn");if(burger)burger.onclick=()=>$("#navLinks").classList.toggle("open");
 const page=document.body.dataset.page;
 $$("nav.links a[data-nav]").forEach(a=>{if(a.dataset.nav===page)a.classList.add("active")});
 renderAuth();renderCompareBar();
 const news=$("#newsForm");if(news)news.onsubmit=e=>{e.preventDefault();const em=$("#newsEmail");if(!emailOk(em.value)){toast("Enter a valid email for the newsletter");return}const all=store.get("newsletter",[]);if(!all.includes(em.value))all.push(em.value);store.set("newsletter",all);em.value="";toast("Subscribed — one thoughtful travel letter a month")};
 const pages={home:pageHome,guides:pageGuides,guide:pageGuide,tours:pageTours,tour:pageTour,booking:pageBooking,become:pageBecome,signup:pageSignup,login:pageLogin,forgot:pageForgot,dashboard:pageDashboard,faq:pageFaq,contact:pageContact};
 if(pages[page])pages[page]();
});
