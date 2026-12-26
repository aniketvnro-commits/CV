
const $=s=>document.getElementById(s),body=document.body,frame=$('frame'),stage=$('stage'),plate=$('plate'),cut=$('cut'),motion=$('motion'),landing=$('landing'),badge=$('badge'),word=$('word'),sign=$('sign'),hanger=$('hanger'),ticket=$('ticket'),desc=$('desc'),screenEl=$('screen'),preview=$('preview'),info=$('info'),hint=$('hint'),rm=matchMedia('(prefers-reduced-motion:reduce)'),phone=matchMedia('(max-width:1100px) and (orientation:portrait)');
$('fullcv').href=$('cv').href;
const base='https://aniketvnro-commits.github.io/';
let busy=false,active=false,index=0,sway,entered=false,ready=false,turn=0;
const ease='cubic-bezier(.2,.8,.2,1)',exitEase='cubic-bezier(.5,0,.75,0)',spring='cubic-bezier(.3,1.5,.5,1)';
const wait=t=>new Promise(r=>setTimeout(r,rm.matches?0:t)),raf=()=>new Promise(r=>requestAnimationFrame(r));
function animate(el,keys,d,delay=0,easing=ease,extra={}){
 if(rm.matches)return;
 return el.animate(keys,{duration:d,delay,easing,fill:'backwards',...extra})
}
function reset(el){el.getAnimations().forEach(a=>a.cancel())}
function fit(c=active){
 const w=innerWidth,h=innerHeight,u=Math.min(w/1440,h/900),cover=Math.max(w/1440,h/810),m=phone.matches;
 let s=h/810,x=(w-s*1440)/2,y=0;
 const parent=m?stage:frame;
 for(let el of [word,sign,hanger])if(el.parentNode!==parent)parent.append(el);
 if(m){
  sign.style.fontSize='';let k=Math.min(w*.39,h*.202)/582;
  Object.assign(hanger.style,{scale:k,left:w-445*k+'px',top:Math.max(88,Math.min(h*.12,110))+w*.158+'px'});
  if(!c){s=Math.min(w/570,.645*h/810);x=w/2-720*s;y=h-810*s}
  else{
   document.documentElement.style.setProperty('--th',ticket.offsetHeight+'px');
   let bottom=h-70-(parseFloat(getComputedStyle($('prev')).bottom)||0),start=desc.offsetTop+desc.offsetHeight+10;
   s=Math.min((w-32)/936,Math.max(.14,(bottom-start)/683));x=w/2-720*s;y=(start+bottom)/2-421*s
  }
 }else if(!c){
  let vl=Math.max(0,-x/s),vr=Math.min(1440,(w-x)/s),pad=18/s;
  Object.assign(word.style,{left:vl+.6*pad+'px',width:vr-vl-1.2*pad+'px'});
  sign.style.left=vl+pad+21+'px';sign.style.fontSize=Math.min(70,(vr-vl)*.048)+'px';let t=word.querySelectorAll('text'),q=1440/(vr-vl-1.2*pad);t[1].setAttribute('textLength',700-133*q);t[2].setAttribute('x',720+104*q);t[2].setAttribute('textLength',708-104*q);
  let k=Math.min(.87,w/h*.57);
  Object.assign(hanger.style,{scale:k,left:vr-pad-425*k+'px',top:Math.min(-120*k,(h-60)/s-935*k)+'px'});
 }else{
  const top=Math.max(55,66*u),fit=(h-top-28*u)/683;
  s=Math.min(cover,fit,w/1420);
  y=(h+top-28*u)/2-420.5*s;x=(w-1440*s)/2;
 }
 frame.style.transform='translate('+x+'px,'+y+'px) scale('+s+')';
 frame.classList.toggle('c',c);stage.classList.toggle('c',c);
 hint.querySelector('span').textContent=m?'swipe into the work':'scroll into the work';
}
function enter(first=false){
 if(first&&entered)return;
 entered=true;stage.classList.add('loaded');body.classList.add('loaded');
 animate($('intro'),[{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],700,first?1050:180);if(first)document.querySelectorAll('.tag').forEach((a,i)=>animate(a,[{opacity:0,transform:'translateY(-40px) rotate(-4deg)'},{opacity:1,transform:'none'}],700,120+i*80,spring));
 [word,sign,badge,hint].forEach(reset);
 animate(word,[{opacity:0,transform:'translateY(60px)',clipPath:'inset(100% 0 0)'},{opacity:1,transform:'none',clipPath:'inset(0)'}],first?1100:700,first?260:0);
 animate(sign,[{opacity:0,clipPath:'inset(0 100% 0 0)'},{opacity:1,clipPath:'inset(0)'}],900,first?1050:250,'cubic-bezier(.5,0,.3,1)');
 animate(hint,[{opacity:0},{opacity:1}],600,first?1800:300);
 const drop=animate(badge,[{opacity:0,transform:'translateY(-120%) rotate(8deg)'},{opacity:1,transform:'rotate(-3deg)',offset:.6},{transform:'rotate(1.6deg)',offset:.8},{transform:'rotate(0)'}],first?1500:1100,first?700:0);
 if(drop)drop.onfinish=()=>{if(!active&&!rm.matches)sway=badge.animate([{transform:'rotate(-1.1deg)'},{transform:'rotate(1.1deg)'}],{duration:3200,iterations:Infinity,direction:'alternate',easing:'ease-in-out'})};
}
$('hit').onpointerenter=()=>{if(!active&&!busy)animate(badge,[0,-6,4,-2,0].map(x=>({transform:'rotate('+x+'deg)'})),1400,0,'ease-out',{composite:'add'})};
function lock(b){busy=b;body.classList.toggle('busy',b);$('home').textContent=active?'home':'profile'}
function glide(t){frame.style.setProperty('--glide',t+'s');frame.classList.add('glide');fit()}
const out=(el,transform,d,delay=0)=>{reset(el);animate(el,[{opacity:1,transform:'none'},{opacity:0,transform}],d,delay,exitEase,{fill:'forwards'})}
const projects=[
 ['STALL DASHBOARD','SUNDER NURSERY','MONITORING SYSTEM','Stall performance','I linked 1,656 assessments with sales records so teams could compare food quality, hygiene and daily trends.',['sunder_nursery_dashboard'],['assets/stalls.webp','assets/trends.webp']],
 ['FIELD PORTAL','MALAPPURAM SARAS','OPERATIONS','Mentor tools','One place to assign mentors, check pending reports and keep late-night submissions with the right shift across 32 stalls.',['saras_mela_kerala_2026_admin'],['assets/portal.webp']],
 ['DIGITAL MENUS','SARAS KERALA','32 MOBILE SITES','Regional recipes','I built 32 digital menus. Explore the dishes, ingredients and stories behind recipes from Assam, Kerala and Andhra Pradesh.',['saras_mela_kerala_2026_2','saras_mela_kerala_2026_9','saras_mela_kerala_2026_1'],['assets/assam.webp','assets/kannur.webp','assets/andhra.webp']],
 ['KIOSK IN 3D','RASHTRAPATI UDYAN','DEHRADUN','Space planning','I translated site measurements into a 3D walkthrough to review equipment, storage and staff movement across six kiosks.',['ssc_3D'],['assets/kiosk.webp','assets/frontage.webp']],
 ['STATE REPORTS','SARAS SHAKTI','REPORTING','State reviews','State teams can filter daily results, inspect individual stalls and download reports for their review meetings.',['sunder_nursery_state_report'],['assets/states.webp','assets/register.webp']],
 ['PRODUCT SALES','SUNDER NURSERY','SALES ANALYSIS','Natural foods','I built this dashboard to compare daily sales and identify reporting gaps across 35 natural-food stalls.',['sunder_nursery_natural_food'],['assets/sales.webp','assets/products.webp']]
];
let timer;
function fill(i){
 index=i;let [title,place,type,name,description,links,pics]=projects[i];
 ticket.querySelector('h2').textContent=title;ticket.querySelectorAll('span').forEach((el,n)=>el.textContent=[place,type,2026][n]);
 $('key').textContent='// '+name.toLowerCase();desc.querySelector('p').textContent=description;
 $('num').textContent=String(i+1).padStart(2,'0')+' / '+String(projects.length).padStart(2,'0');
 $('prev').style.opacity=i?1:.55;
 $('visit').href=base+links[0]+'/';$('visit').textContent=links.length===1?'Open project ↗':'Open Assam ↗';
 preview.src=pics[0];preview.alt=name+' preview';
}
function show(first){
 let token=++turn,n=0,[,,,,,links,pics]=projects[index];
 reset(preview);reset(ticket);
 animate(ticket,[{opacity:0,transform:'translateY(-60px) rotate(-6deg)'},{opacity:1,transform:'translateY(6px) rotate(1.2deg)',offset:.7},{transform:'none'}],800,first?150:0);
 [...desc.children].forEach((el,i)=>{reset(el);animate(el,[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],600,(first?250:80)+70*i)});
 animate($('flash'),[{opacity:0},{opacity:first?.55:.35},{opacity:0}],first?600:420);
 animate(preview,[{opacity:first?1:0,scale:first?1:1.06},{opacity:1,scale:1}],first?700:500);
 if(pics.length===1&&!rm.matches)animate(preview,[{scale:1},{scale:1.045}],6000,700,'ease-in-out',{iterations:Infinity,direction:'alternate'});
 if(pics.length>1&&!rm.matches)timer=setInterval(async()=>{
  if(document.hidden||info.open||$('visit').matches(':hover,:focus')||busy)return;
  let old=preview.cloneNode();old.removeAttribute('id');screenEl.prepend(old);
  n=(n+1)%pics.length;preview.src=pics[n];
  if(links.length>1){$('visit').href=base+links[n]+'/';$('visit').textContent='Open '+['Assam','Kerala','Andhra'][n]+' ↗'}
  if(token===turn)animate(preview,[{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],680);
  await wait(700);old.remove()
 },4200)
}
function hide(){
 ++turn;clearInterval(timer);out(ticket,'translateY(-40px) rotate(4deg)',380);
 [...desc.children].forEach((el,i)=>out(el,'translateY(-10px)',300,i*30));out(preview,'none',350)
}
async function dive(n=0){
 if(typeof n!=="number")n=0;
 if(busy||active)return;
 entered=true;stage.classList.add('loaded');body.classList.add('loaded');lock(true);out(word,'translateY(-40px)',380);out(sign,'none',380);out(badge,'translateY(-110%) rotate(-6deg)',380);
 await wait(230);fill(n);active=true;
 await fly();
 body.classList.add('in');$('home').textContent='home';fit();screenEl.style.visibility='visible';screenEl.style.opacity=1;
 frame.classList.remove('glide');show(true);await wait(520);lock(false);
}
async function back(){
 if(!active||busy)return;
 lock(true);hide();await wait(380);screenEl.style.visibility='hidden';screenEl.style.opacity=0;
 active=false;body.classList.remove('in');glide(1.02);

 await wait(250);enter();await wait(800);frame.classList.remove('glide');lock(false);
}
async function step(d){
 if(busy||info.open)return;
 if(!active)return d>0&&dive();
 if(index===0&&d<0)return back();
 return swap((index+d)%projects.length)
}
async function swap(i){if(busy)return;lock(true);hide();await wait(400);fill(i);fit();show(false);await wait(520);lock(false)
}
const block=(title,copy,date='')=>'<section>'+(date?'<small>'+date+'</small>':'')+'<h3>'+title+'</h3><p>'+copy+'</p></section>';
const act=(i,t)=>'<button class="action" data-chapter="'+i+'">'+t+'</button>';
const menus=['Andhra Pradesh','Assam','Bihar','Jammu & Kashmir','Karnataka','Kerala · Alappuzha','Kerala · Ernakulam','Kerala · Idukki','Kerala · Kannur','Kerala · Kasaragod','Kerala · Kollam','Kerala · Kottayam','Kerala · Kozhikode','Kerala · Malappuram · Kondotty','Kerala · Malappuram · Vengara','Kerala · Malappuram','Kerala · Palakkad · Ottapalam','Kerala · Pathanamthitta','Kerala · Thrissur','Kerala · Thiruvananthapuram','Kerala · Wayanad','Lakshadweep','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Uttar Pradesh','Kerala · Palakkad · PKD Block','Kerala · Attappady','Kerala · Kannur Ice Cream'];
const pages=[
['Overview','Aniket Verma',()=>`<p class="lead">I work with rural women entrepreneurs and government teams to improve market access and build tools that make field reporting useful.</p>
<p>I’m the Marketing Thematic Anchor at Kudumbashree National Resource Organisation, supporting DAY–NRLM at the Ministry of Rural Development in New Delhi. I joined Kudumbashree NRO in June 2024 as Programme Coordinator for India Food Court.</p>
<div class="totals"><div><strong>12+</strong>Food court events supported</div><div><strong>16</strong>Digital forms developed</div><div><strong>100+</strong>Training and orientation sessions</div></div>
${block('From fieldwork to technology','A mentor finishing a shift at 1 am needs the submission to count towards the previous evening. I built that rule into the Malappuram tracker so the team can see which stalls still need a closing check.')}
<button class="action" data-project="0">Explore the laptop showcase</button>${act(1,'View experience')}
${block('Reported enterprise sales','Participating enterprises reported over ₹11.6 crore in combined sales across six events I supported in 2025 and 2026. These included SARAS Delhi, World Food India, Guntur, Gurugram and two editions at Sunder Nursery.')}
<p>Based in New Delhi. Open to relocating to Itanagar and travelling extensively in rural areas. I work in English and Hindi.</p><button class="action" data-download>Download CV ↓</button>`],
['Experience','Professional experience',()=>
block('Marketing Thematic Anchor','I work with the Ministry of Rural Development and State Rural Livelihoods Missions on marketing, enterprise development and monitoring under the National Rural Livelihoods Mission. I define performance indicators for state reviews and prepare government advisories, proposals, budgets and briefing notes.','Current role · Kudumbashree NRO · New Delhi')+
block('Enterprise and retail development','I developed a 35-point product assessment covering 11 categories of market readiness and supported a pilot in two Kerala districts. I contributed to SHE-MART guidance on product selection, retail margins, staffing, governance and supply chains.')+
block('Operating procedures and training','I wrote 15 standard operating procedures covering operations, finance, logistics, guest relations and outreach. I drafted a national food service curriculum with practical training for self-help group entrepreneurs and coaching guidance for community resource persons.')+
block('Institutional partnerships','At Rashtrapati Udyan, Dehradun, I worked with the President’s Secretariat and livelihoods missions to plan five food kiosks and one product kiosk. I used site measurements to model equipment placement, storage and staff movement. I also coordinated planning for a 23-stall SHG product showcase at the BRICS Ministerial Meeting in Kochi.')+
block('Programme Coordinator · India Food Court','I coordinated operations and mentor deployment across 10 national and regional events and facilitated more than 100 training and orientation sessions. I developed 16 digital forms, tracked eight programme components weekly and monitored expenditure across eight budgets. I trained state coordinators in financial reporting.','Previous role · Kudumbashree NRO · Kerala')+
block('Communications and knowledge products','I led campaigns with 90+ communication assets and a combined digital reach of over 3.5 million. My work included recipe books, entrepreneur stories, event reports, operating manuals, signage and 3D stall layouts.')+act(2,'Explore events')+act(3,'View digital projects')],
['Events','Field assignments',()=>
block('SARAS Kerala · Malappuram','Built the field portal, shift tracker and state reporting tools for 32 stalls. Published a mobile menu for each stall.','December 2026')+
block('SARAS Shakti · Sunder Nursery, New Delhi','Combined daily sales across 90 stalls over 18 days. I linked 1,656 opening and closing assessments to sales records covering 2,56,466 units at 55 live-food stalls across 28 States and Union Territories. Participating enterprises reported ₹5.47 crore in sales across both food categories.','November–December 2026')+
block('SARAS Mela · Gurugram and Guntur','Supported food court delivery, digital menus and reporting in Gurugram. Advised the Guntur team on food court layout and operations.','2026')+
block('World Food India and SARAS','Supported World Food India and managed food court operations at SARAS events in Noida, Delhi and Sunder Nursery. Conducted enterprise profiling and market documentation in Punjab.','2025')+
block('India Food Court and enterprise marketing','Supported World Food India, SARAS Mela Gurugram, the Connaught Place food festival and the TNULM Food Festival. Worked on enterprise marketing in Sawai Madhopur, Rajasthan.','2024')+act(3,'View project gallery')],
['Projects','Selected work',()=>projects.map(([title,place,type,name,copy,links,pics],i)=>`<section class="feature"><button data-project="${i}" aria-label="Show ${name} in laptop"><img alt="${name}" src="${pics[0]}"></button><div><small>${place} · 2026</small><h3>${name}</h3><p>${copy}</p><button class="action" data-project="${i}">Laptop preview</button> <a target="_blank" rel="noopener" href="${base+links[0]}/">${i===2?'Assam menu':'Live project'} ↗</a></div></section>`).join('')+act(4,'Browse all 32 menus')],
['Digital menus','32 digital menus',()=>`<p>Each SARAS Kerala stall has its own page featuring dishes, culinary history, ingredients, preparation methods and nutrition information.</p><a href="${base}indiafoodcourt2026/" target="_blank" rel="noopener">Also explore the Gurugram 2026 menu ↗</a><input id="filter" type="search" aria-label="Filter menus" placeholder="Find a state, district or stall number"><div id="list"></div>`],
['Skills','Skills and tools',()=>block('Data and monitoring','Google Sheets, Excel, Google Forms, CSV integration, data validation, weighted scoring, dashboards and PDF reports. I combine sales data with quality assessments to identify gaps and support state reviews.')+block('AI-assisted development · Vibe coding','I use AI to write and refine HTML, CSS and JavaScript, then test the result against real field workflows. I publish browser-based tools on GitHub Pages.')+block('Programme management','State coordination, government proposals, policy notes, financial tracking, procurement planning, bills of quantities, mentor deployment and event operations.')+block('Training and facilitation','Curriculum writing, training delivery, stakeholder consultations, orientation for state coordinators and coaching materials for community resource persons.')+block('Marketing and visual communication','Product assessment, retail planning, branding, digital campaigns, visual merchandising, PowerPoint, 3D layout planning and recipe documentation.')],
['Education','Education and training',()=>block('MA in Social Work · Counselling','Tata Institute of Social Sciences, Guwahati<br>CGPA 7.5 · <b>Best Research Work Award</b>','2022–2024')+block('BSc (Honours) in Community Science','G. B. Pant University of Agriculture and Technology, Pantnagar, Uttarakhand<br>CGPA 7.9','2018–2022')+block('Professional courses','Excel Formulas, Features and Functions · Udemy, 2025<br>Project Management Fundamentals · Udemy, 2024<br>Creative Infographic in PowerPoint · Udemy, 2023<br>Building Gender IQ · UN Women, 2023<br>WHO’s New Policy and Strategy on Preventing and Addressing Sexual Misconduct · OpenWHO, 2023')+act(7,'See internships')],
['Internships','Research and internships',()=>block('Committee on Socio Economic and Health Development','Supported outreach and documentation across three drug demand reduction programmes, including community intervention and rehabilitation.','Assam · March–April 2024')+block('State Hub for Empowerment of Women','Contributed to a research proposal on financial literacy among women survivors of domestic violence and participated in the Women in Governance seminar.','Assam · August–November 2023')+block('Aaranyak','Analysed pre- and post-programme responses for Gajah Katha, a wildlife awareness initiative. Supported conservation education and observed elephant research.','Assam · April–May 2023')+block('Society for Social Uplift Through Rural Action','Helped collect interview data from 199 respondents for a study of menstrual concerns. Participated in training on gender and masculinity.','Solan, Himachal Pradesh · April–May 2023')+block('DOERS','Helped design a mental health questionnaire for emergency responders and police personnel, developed a disaster risk learning activity and facilitated a session on psychological first aid.','Shimla · November–December 2022')],
['Contact','Get in touch',()=>`<p class="lead">For conversations about rural livelihoods, digital monitoring or enterprise development, reach me directly.</p><a href="mailto:aniketvnro@gmail.com">aniketvnro@gmail.com ↗</a><a href="tel:+917817804843">+91 78178 04843</a><a href="https://www.linkedin.com/in/aniket-verma-ksnro/" target="_blank" rel="noopener">LinkedIn ↗</a><a href="${base}CV/" target="_blank" rel="noopener">Interactive CV ↗</a><p>New Delhi, India · English and Hindi</p><button class="action" data-download>Download CV ↓</button><p class="note">The studio portrait was created with AI using my photograph.</p>`]
];
$('chapters').innerHTML=pages.map(([name],i)=>'<button data-chapter="'+i+'"><span>0'+(i+1)+'</span>'+name+'</button>').join('');
function chapter(i){
 $('content').innerHTML='<small>ANIKET VERMA &nbsp; / &nbsp; 0'+(i+1)+'</small><h2>'+pages[i][1]+'</h2>'+pages[i][2]();
 [...$('chapters').children].forEach((el,j)=>el.setAttribute('aria-current',i===j));
 $('chapters').children[i].scrollIntoView({block:'nearest',inline:'center'});
 $('paper').scrollTop=0;animate($('content'),[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],330);
 if(i===4){let f=$('filter');f.oninput=()=>{$('list').innerHTML=menus.map((v,j)=>(String(j+1).padStart(2,'0')+' '+v).toLowerCase().includes(f.value.toLowerCase().trim())?'<a target="_blank" rel="noopener" href="'+base+'saras_mela_kerala_2026_'+(j+1)+'/"><small>'+String(j+1).padStart(2,'0')+'</small>'+v+'</a>':'').join('')||'<p>No matching menus. Try another district or state.</p>'};f.oninput()}
 if(i<8)$('content').insertAdjacentHTML('beforeend','<p>'+act(i+1,'Next · '+pages[i+1][0])+'</p>')
}
function profile(i=0){if(busy)return;info.showModal();chapter(i);animate(info,[{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],300)}
$('contact').onclick=()=>profile(8);$('hit').onclick=()=>profile();$('browse').onclick=()=>profile(active?3:0);
info.addEventListener('click',e=>{
 const t=e.target.closest('button');if(!t)return;
 if(t.hasAttribute('data-download'))$('cv').click();
 if(t.dataset.chapter!==undefined)chapter(+t.dataset.chapter);
 if(t.dataset.project!==undefined){info.close();let i=+t.dataset.project;if(active)swap(i);else dive(i)}
});
async function fly(){glide(1.38);await wait(1390)}
$('close').onclick=()=>info.close();
info.onclick=e=>{let b=info.getBoundingClientRect();if(e.target===info&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))info.close()};
$('home').onclick=()=>active?back():profile();$('logo').onclick=back;
$('work').onclick=()=>active?step(1):dive();hint.onclick=dive;$('intro').onclick=$('backcover').onclick=dive;
$('prev').onclick=()=>step(-1);$('next').onclick=screenEl.onclick=()=>step(1);
let stamp=-1000,touch=null;
addEventListener('wheel',e=>{if(info.open||e.ctrlKey)return;e.preventDefault();if(Math.abs(e.deltaY)<18||busy||performance.now()-stamp<900)return;stamp=performance.now();step(Math.sign(e.deltaY))},{passive:false});
addEventListener('touchstart',e=>touch=info.open||e.touches.length!==1?null:e.touches[0],{passive:true});
addEventListener('touchend',e=>{if(!touch||info.open)return;let x=touch.clientX-e.changedTouches[0].clientX,y=touch.clientY-e.changedTouches[0].clientY;touch=null;let d=Math.abs(x)>Math.abs(y)?x:y;if(Math.abs(d)>=40)step(Math.sign(d))},{passive:true});
addEventListener('keydown',e=>{
 if(info.open||e.altKey||e.metaKey||e.ctrlKey||e.repeat)return;
 if(e.key==='Escape'||e.key==='Home')return back();
 if(e.key===' '&&e.target.matches('button,a')&&e.target.matches(':focus-visible'))return;
 let d=['ArrowDown','ArrowRight','PageDown',' '].includes(e.key)?1:['ArrowUp','ArrowLeft','PageUp'].includes(e.key)?-1:0;if(d){e.preventDefault();step(d)}
});
addEventListener('resize',()=>{frame.classList.remove('glide');fit()});
fit();fill(0);
function handleMotion(){reset(badge);if(rm.matches)clearInterval(timer)}
rm.addEventListener('change',handleMotion);
function start(){if(!entered){fit();enter(true)}}
Promise.race([Promise.all([document.fonts.ready,plate.decode().catch(()=>{})]),new Promise(r=>setTimeout(r,2500))]).then(()=>requestAnimationFrame(start));
setTimeout(start,4000);
