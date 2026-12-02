var SKILLS=[
 ["Mobile development",["Flutter","Dart","Firebase","Android Studio"],1],
 ["Programming languages",["Python","Java","C","C++","Dart"],1],
 ["AI and machine learning",["Scikit-Learn","TensorFlow","PyTorch","OpenAI Whisper","Speech-to-Text"]],
 ["Databases",["MySQL","Cloud Firestore","Firebase Realtime Database"],1],
 ["Web technologies",["HTML","CSS","JavaScript","PHP"]],
 ["Data analysis and visualization",["Pandas","NumPy","R","Power BI","Tableau","Seaborn"]],
 ["GUI development",["Tkinter"]],
 ["Other tools",["Microsoft Office Suite"]]
];
var CORE=["Flutter","Dart","Python","Firebase","Cloud Firestore"];
var PROJECTS=[
 {n:1,t:"Customized Staff Attendance Management Application",d:"QR-based staff attendance management application featuring GPS verification, branch-specific QR scanning, and location-restricted attendance tracking.",
  tech:["Flutter","Dart","Firebase","Android Studio","QR Code Scanning","GPS/Location Services"],cats:["flutter","firebase"],status:"Developed and delivered for institutional use",done:1,platform:"Mobile (Flutter)",
  about:"A customized mobile attendance application built for three office branches.",
  feats:["Mobile attendance app built with Flutter and Dart, integrated with Firebase","Branch-specific QR code scanning for attendance verification","GPS location check against registered branch coordinates","15-meter geofence: attendance can only be marked inside the permitted office radius","Check-in and check-out with duplicate attendance prevention","Separate staff and administrator access","Administrators manage staff details, branches, attendance records and reports","Tested at both office branches, then delivered for institutional use"],
  mock:["QR scanning","Check-in screen","Location verification","Attendance dashboard"]},
 {n:2,t:"AI-Based Voice Recognition Oral Examination System",d:"AI-powered oral examination prototype that converts spoken responses into text and evaluates student answers using semantic comparison.",
  tech:["Python","OpenAI Whisper","Tkinter","Text-to-Speech","Speech-to-Text","Semantic Evaluation"],cats:["python","ai"],status:"Prototype developed",done:1,platform:"Desktop (Python and Tkinter)",
  about:"A prototype that runs voice-based examinations and evaluates answers by meaning rather than exact wording.",
  feats:["Automated oral examination workflow in Python","Text-to-Speech displays and reads out each question","Microphone input captures the student’s spoken answer","OpenAI Whisper converts speech to text","Semantic comparison with predefined expected answers instead of exact string matching","Answers classified as Correct, Partially Correct or Wrong","Automatic mark allocation and move to the next question","Supports examinations with multiple students","Results with total marks, percentage, PASS/FAIL status and ranking","Stores exam details, answer transcripts, marks and results"],
  note:"Only text transcripts are stored. Original audio recordings are not saved.",
  mock:["Question display","Microphone input","Speech-to-text","Answer evaluation","Result dashboard"]},
 {n:3,t:"Computer Center Management System",d:"Cross-platform educational management application designed to streamline student enrollment, faculty allocation, batch management, timetable organization, and attendance tracking.",
  tech:["Flutter","Dart","Firebase Authentication","Cloud Firestore","Realtime Database","Firebase Hosting","Android Studio"],cats:["flutter","firebase"],status:"In progress: about 80% complete",done:0,platform:"Android and Web (single Flutter codebase)",
  about:"An individual project, built with mentor and instructor guidance, with separate access for administrators, faculty and students.",
  feats:["Student enrollment and account creation","Course creation and course allocation to students","Batch creation and student allocation","Timetable management","Faculty accounts and batch assignment","Faculty-based student attendance tracking with daily records","Monthly attendance summaries and attendance percentage","Students can view their own attendance","Separate Admin, Faculty and Student roles with Firebase Authentication","Cloud Firestore and Firebase Realtime Database integration"],
  remaining:["Homework assignment","Student homework submission","Homework evaluation"],
  mock:["Admin dashboard","Student management","Faculty management","Batch management","Monthly attendance"]},
 {n:4,t:"Smart EB Reading: Electricity Consumption Monitoring & Bill Estimation",d:"Electricity consumption monitoring and bill estimation application designed to help consumers manage multiple connections, record meter readings, and estimate electricity bills using Tamil Nadu EB tariff rates.",
  tech:["Flutter","Dart","Firebase Authentication","Cloud Firestore","Python"],cats:["flutter","python","firebase"],status:"In progress",done:0,platform:"Targets Android, iOS and Web. Manually tested on Android and Web only.",
  about:"An individually developed cross-platform application for managing electricity connections and meter readings.",
  feats:["Multiple electricity connection management","Manual meter reading entry with previous and current readings","Consumption calculation","Tamil Nadu EB tariff-based bill estimation for domestic and commercial connections","Historical consumption tracking","Daily and monthly usage analysis and visualization","Firebase Authentication and Cloud Firestore","Offline reading entry with cloud sync when internet returns"],
  planned:["Electricity consumption forecasting","Anomaly detection","Predictive bill estimation","Advanced data analytics using Python"],
  note:"iOS testing has not been completed. The Python data science features above are planned and not yet implemented.",
  mock:["Meter reading input","Connection cards","Estimated bill","Consumption graphs","Usage history"]}
];
var FILT=[["all","All Projects"],["flutter","Flutter Applications"],["python","Python Applications"],["ai","AI/ML Projects"],["firebase","Firebase Applications"]];
var $=function(s){return document.querySelector(s)};
function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
function chips(list){var w=el("div","chips");list.forEach(function(x){w.appendChild(el("span","chip"+(CORE.indexOf(x)>-1?" core":""),x))});return w}

/* skills */
SKILLS.forEach(function(s){var c=el("div","card skill"+(s[2]?" feature":""));c.appendChild(el("h3",null,s[0]));c.appendChild(chips(s[1]));$("#skillGrid").appendChild(c)});

/* projects */
var cur="all";
function renderFilters(){var f=$("#filters");f.textContent="";FILT.forEach(function(x){var b=el("button",null,x[1]);b.type="button";b.setAttribute("aria-pressed",String(cur===x[0]));b.onclick=function(){cur=x[0];renderFilters();renderProjects()};f.appendChild(b)})}
function renderProjects(){var g=$("#pgrid");g.textContent="";PROJECTS.filter(function(p){return cur==="all"||p.cats.indexOf(cur)>-1}).forEach(function(p){
 var c=el("article","card proj");
 var m=el("div","meta");m.appendChild(el("span",null,"Project "+p.n));m.appendChild(el("span","status "+(p.done?"done":"wip"),p.status));c.appendChild(m);
 c.appendChild(el("h3",null,p.t));c.appendChild(el("p",null,p.d));
 c.appendChild(chips(p.tech));
 c.appendChild(el("div","meta","Platform: "+p.platform));
 var b=el("button","btn","View Details");b.type="button";b.setAttribute("aria-label","View details for "+p.t);b.onclick=function(){openProject(p,b)};c.appendChild(b);g.appendChild(c)})}
function list(title,items){var f=document.createDocumentFragment();f.appendChild(el("h4",null,title));var u=el("ul");items.forEach(function(i){u.appendChild(el("li",null,i))});f.appendChild(u);return f}
function openProject(p,opener){
 var b=$("#dbody");b.textContent="";
 var top=el("div","dtop");var l=el("div");var m=el("div","meta");m.appendChild(el("span",null,"Project "+p.n));m.appendChild(el("span","status "+(p.done?"done":"wip"),p.status));l.appendChild(m);
 var h=el("h3",null,p.t);h.id="dtitle";l.appendChild(h);top.appendChild(l);
 var x=el("button","icon-btn","✕");x.type="button";x.setAttribute("aria-label","Close details");x.onclick=function(){$("#dlg").close()};top.appendChild(x);b.appendChild(top);
 b.appendChild(el("p",null,p.about));b.appendChild(el("div","meta","Platform: "+p.platform));
 b.appendChild(el("h4",null,"Technology stack"));b.appendChild(chips(p.tech));
 b.appendChild(list(p.planned||p.remaining?"Implemented features":"Key features",p.feats));
 if(p.remaining)b.appendChild(list("Still under development",p.remaining));
 if(p.planned)b.appendChild(list("Planned, not yet implemented",p.planned));
 if(p.note)b.appendChild(el("div","ph","Note: "+p.note));
 b.appendChild(el("h4",null,"Concept screens"));
 var mk=el("div","mock");p.mock.forEach(function(s){mk.appendChild(el("div",null,s))});b.appendChild(mk);
 b.appendChild(el("div","ph","Screenshot placeholder: real screenshots, repository and demo links will be added here when supplied. These tiles are illustrative concepts only."));
 var d=$("#dlg");d._opener=opener;d.showModal();b.scrollTop=0}
$("#dlg").addEventListener("click",function(e){if(e.target===this)this.close()});
$("#dlg").addEventListener("close",function(){if(this._opener)this._opener.focus()});
renderFilters();renderProjects();

/* theme */
var root=document.documentElement,tb=$("#themeBtn");
function isLight(){var t=root.getAttribute("data-theme");return t?t==="light":window.matchMedia("(prefers-color-scheme: light)").matches}
function paintBtn(){var l=isLight();tb.textContent=l?"☾":"☀";tb.setAttribute("aria-label",l?"Switch to dark theme":"Switch to light theme")}
try{var sv=localStorage.getItem("theme");if(sv)root.setAttribute("data-theme",sv)}catch(e){}
tb.onclick=function(){var n=isLight()?"dark":"light";root.setAttribute("data-theme",n);try{localStorage.setItem("theme",n)}catch(e){}paintBtn()};
paintBtn();

/* nav */
var mb=$("#menuBtn"),lk=$("#links");
mb.onclick=function(){var o=lk.classList.toggle("open");mb.setAttribute("aria-expanded",String(o));mb.setAttribute("aria-label",o?"Close menu":"Open menu")};
lk.addEventListener("click",function(e){if(e.target.tagName==="A"){lk.classList.remove("open");mb.setAttribute("aria-expanded","false")}});
var secs=[].slice.call(document.querySelectorAll("main section"));
if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){lk.querySelectorAll("a").forEach(function(a){a.classList.toggle("active",a.getAttribute("href")==="#"+en.target.id)})}})},{rootMargin:"-40% 0px -55% 0px"});secs.forEach(function(s){io.observe(s)})}
$("#yr").textContent=new Date().getFullYear();

/* contact form */
var F=[["fn","e-fn","Enter your full name."],["fe","e-fe","Enter a valid email address."],["fs","e-fs","Enter a subject."],["fm","e-fm","Write a message of at least 10 characters."]];
function check(){var ok=true;F.forEach(function(f){var i=$("#"+f[0]),v=i.value.trim(),bad=!v||(f[0]==="fe"&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))||(f[0]==="fm"&&v.length<10);i.setAttribute("aria-invalid",String(bad));$("#"+f[1]).textContent=bad?f[2]:"";if(bad)ok=false});return ok}
$("#cform").addEventListener("submit",function(e){e.preventDefault();var s=$("#status");
 if(!check()){s.style.color="#f87171";s.textContent="Fix the highlighted fields and try again.";var first=document.querySelector('[aria-invalid="true"]');if(first)first.focus();return}
 var body="Name: "+$("#fn").value.trim()+"\nEmail: "+$("#fe").value.trim()+"\n\n"+$("#fm").value.trim();
 var url="mailto:promodmuthuram29@gmail.com?subject="+encodeURIComponent($("#fs").value.trim())+"&body="+encodeURIComponent(body);
 s.style.color="var(--ok)";s.textContent="Opening your email app. Press send there to deliver the message.";window.location.href=url});
