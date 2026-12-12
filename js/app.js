// Demonstration administrator account. This is a front-end prototype only.
const DEMO_USERS = {
  admin: {email:"admin@gmail.com", password:"admin123", name:"Clinic Admin", role:"admin"}
};
const seedAppointments = [
{id:1001,patient:"Sarah Lee",email:"sarah.lee@example.com",service:"Dental Check-up",dentist:"Dr. Amelia Tan",date:"2026-12-10",time:"10:00",status:"Approved"},
{id:1002,patient:"Daniel Wong",email:"daniel.wong@example.com",service:"Teeth Cleaning",dentist:"Dr. Amir Hakim",date:"2026-12-11",time:"11:30",status:"Pending"},
{id:1003,patient:"Sarah Lee",email:"sarah.lee@example.com",service:"Teeth Whitening",dentist:"Dr. Amelia Tan",date:"2026-11-20",time:"14:00",status:"Completed"},
{id:1004,patient:"Aisyah Rahman",email:"aisyah.rahman@example.com",service:"Tooth Filling",dentist:"Dr. Amir Hakim",date:"2026-12-12",time:"09:00",status:"Pending"},
{id:1005,patient:"Muhammad Hakim",email:"m.hakim@example.com",service:"Dental Check-up",dentist:"Dr. Chloe Lim",date:"2026-11-25",time:"10:30",status:"Completed"},
{id:1006,patient:"Priya Nair",email:"priya.nair@example.com",service:"Teeth Cleaning",dentist:"Dr. Amelia Tan",date:"2026-12-13",time:"14:00",status:"Approved"},
{id:1007,patient:"Chloe Lim",email:"chloe.lim@example.com",service:"Tooth Filling",dentist:"Dr. Chloe Lim",date:"2026-10-18",time:"15:00",status:"Completed"},
{id:1008,patient:"Adam Faris",email:"adam.faris@example.com",service:"Tooth Extraction",dentist:"Dr. Amir Hakim",date:"2026-12-14",time:"09:30",status:"Pending"},
{id:1009,patient:"Nur Iman",email:"nur.iman@example.com",service:"Braces Consultation",dentist:"Dr. Amelia Tan",date:"2026-11-28",time:"11:00",status:"Completed"},
{id:1010,patient:"Jason Tan",email:"jason.tan@example.com",service:"Dental Check-up",dentist:"Dr. Chloe Lim",date:"2026-12-15",time:"13:00",status:"Approved"},
{id:1011,patient:"Siti Hajar",email:"siti.hajar@example.com",service:"Teeth Cleaning",dentist:"Dr. Amir Hakim",date:"2026-12-16",time:"10:00",status:"Pending"},
{id:1012,patient:"Amirul Iskandar",email:"amirul.iskandar@example.com",service:"Teeth Whitening",dentist:"Dr. Amelia Tan",date:"2026-10-30",time:"14:30",status:"Completed"},
{id:1013,patient:"Mei Xin",email:"mei.xin@example.com",service:"Tooth Filling",dentist:"Dr. Amir Hakim",date:"2026-12-17",time:"15:00",status:"Pending"},
{id:1014,patient:"Farah Nadia",email:"farah.nadia@example.com",service:"Tooth Extraction",dentist:"Dr. Chloe Lim",date:"2026-11-05",time:"09:00",status:"Completed"},
{id:1015,patient:"Arjun Kumar",email:"arjun.kumar@example.com",service:"Braces Consultation",dentist:"Dr. Amelia Tan",date:"2026-12-18",time:"11:30",status:"Approved"},
{id:1016,patient:"Hannah Ong",email:"hannah.ong@example.com",service:"Dental Check-up",dentist:"Dr. Amir Hakim",date:"2026-12-19",time:"10:30",status:"Pending"},
{id:1017,patient:"Aisyah Rahman",email:"aisyah.rahman@example.com",service:"Teeth Cleaning",dentist:"Dr. Chloe Lim",date:"2026-12-20",time:"14:00",status:"Cancelled"},
{id:1018,patient:"Priya Nair",email:"priya.nair@example.com",service:"Teeth Whitening",dentist:"Dr. Amelia Tan",date:"2026-11-30",time:"09:30",status:"Completed"},
{id:1019,patient:"Adam Faris",email:"adam.faris@example.com",service:"Tooth Filling",dentist:"Dr. Amir Hakim",date:"2026-12-21",time:"13:30",status:"Pending"},
{id:1020,patient:"Jason Tan",email:"jason.tan@example.com",service:"Tooth Extraction",dentist:"Dr. Chloe Lim",date:"2026-12-22",time:"15:00",status:"Approved"},
{id:1021,patient:"Amirul Iskandar",email:"amirul.iskandar@example.com",service:"Braces Consultation",dentist:"Dr. Amelia Tan",date:"2026-11-15",time:"10:00",status:"Completed"},
{id:1022,patient:"Farah Nadia",email:"farah.nadia@example.com",service:"Dental Check-up",dentist:"Dr. Amir Hakim",date:"2026-12-23",time:"11:00",status:"Pending"},
{id:1023,patient:"Daniel Wong",email:"daniel.wong@example.com",service:"Teeth Cleaning",dentist:"Dr. Chloe Lim",date:"2026-12-24",time:"14:30",status:"Rejected"},
{id:1024,patient:"Hannah Ong",email:"hannah.ong@example.com",service:"Teeth Whitening",dentist:"Dr. Amelia Tan",date:"2026-12-26",time:"09:00",status:"Approved"}
];
const patients = [
{id:"P1001",name:"Sarah Lee",email:"sarah.lee@example.com",phone:"012-345 6701",registered:"2025-02-14"},
{id:"P1002",name:"Daniel Wong",email:"daniel.wong@example.com",phone:"012-345 6702",registered:"2025-03-08"},
{id:"P1003",name:"Aisyah Rahman",email:"aisyah.rahman@example.com",phone:"012-345 6703",registered:"2025-03-21"},
{id:"P1004",name:"Muhammad Hakim",email:"m.hakim@example.com",phone:"012-345 6704",registered:"2025-04-02"},
{id:"P1005",name:"Priya Nair",email:"priya.nair@example.com",phone:"012-345 6705",registered:"2025-04-19"},
{id:"P1006",name:"Chloe Lim",email:"chloe.lim@example.com",phone:"012-345 6706",registered:"2025-05-11"},
{id:"P1007",name:"Adam Faris",email:"adam.faris@example.com",phone:"012-345 6707",registered:"2025-06-03"},
{id:"P1008",name:"Nur Iman",email:"nur.iman@example.com",phone:"012-345 6708",registered:"2025-06-18"},
{id:"P1009",name:"Jason Tan",email:"jason.tan@example.com",phone:"012-345 6709",registered:"2025-07-09"},
{id:"P1010",name:"Siti Hajar",email:"siti.hajar@example.com",phone:"012-345 6710",registered:"2025-08-15"},
{id:"P1011",name:"Amirul Iskandar",email:"amirul.iskandar@example.com",phone:"012-345 6711",registered:"2025-09-01"},
{id:"P1012",name:"Mei Xin",email:"mei.xin@example.com",phone:"012-345 6712",registered:"2025-09-23"},
{id:"P1013",name:"Farah Nadia",email:"farah.nadia@example.com",phone:"012-345 6713",registered:"2025-10-07"},
{id:"P1014",name:"Arjun Kumar",email:"arjun.kumar@example.com",phone:"012-345 6714",registered:"2025-11-12"},
{id:"P1015",name:"Hannah Ong",email:"hannah.ong@example.com",phone:"012-345 6715",registered:"2026-01-05"}
];
const dentists = [{name:"Dr. Amelia Tan",specialty:"General Dentist",experience:"8 years"},{name:"Dr. Amir Hakim",specialty:"Orthodontist",experience:"6 years"},{name:"Dr. Chloe Lim",specialty:"Paediatric Dentist",experience:"5 years"}];
const services = [{name:"Dental Check-up",desc:"Routine examination to keep your teeth and gums healthy.",price:50,icon:"🦷"},{name:"Teeth Cleaning",desc:"Professional scaling and polishing.",price:100,icon:"✨"},{name:"Teeth Whitening",desc:"A brighter smile with professional whitening.",price:250,icon:"😁"},{name:"Tooth Filling",desc:"Treatment for cavities and minor tooth damage.",price:120,icon:"＋"},{name:"Tooth Extraction",desc:"Removal of a damaged or problematic tooth.",price:180,icon:"✚"},{name:"Braces Consultation",desc:"Assessment and advice about orthodontic treatment.",price:80,icon:"◈"}];
function getUser(){try{return JSON.parse(sessionStorage.getItem("dentalUser"))}catch(e){return null}}
// Load saved appointments, or initialise the browser with the sample records.
function getAppointments(){
  try {
    const saved = localStorage.getItem("dentalAppointments_v2");
    if (saved) return JSON.parse(saved);
    localStorage.setItem("dentalAppointments_v2", JSON.stringify(seedAppointments));
    return [...seedAppointments];
  } catch (error) {
    console.error("Unable to access appointment storage:", error);
    return [...seedAppointments];
  }
}
function saveAppointments(a){
  try {
    localStorage.setItem("dentalAppointments_v2", JSON.stringify(a));
  } catch (error) {
    alert("Your browser could not save this appointment data. Please check your browser storage settings.");
    console.error("Unable to save appointment data:", error);
  }
}
function money(n){return "RM "+Number(n).toFixed(2)}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function login(e){e.preventDefault();const email=document.getElementById("email").value.trim().toLowerCase(),pass=document.getElementById("password").value;const u=DEMO_USERS.admin;if(email===u.email&&pass===u.password){sessionStorage.setItem("dentalUser",JSON.stringify(u));location.href="dashboard.html"}else document.getElementById("loginError").textContent="Invalid administrator email or password. Please try again."}
function logout(){sessionStorage.removeItem("dentalUser");location.href="index.html"}
const adminLinks=[["dashboard.html","⌂","Dashboard"],["manage-appointments.html","▤","Manage Appointments"],["patients.html","♙","Patients"],["dentists.html","♧","Dentists"],["services.html","✦","Dental Services"],["reports.html","▥","Reports"],["settings.html","⚙","Settings"]];
// Open or close the compact navigation menu on small screens.
function toggleSidebar(button){
  const sidebar = document.getElementById("sidebar");
  const isOpen = sidebar.classList.toggle("mobile-open");
  button.setAttribute("aria-expanded", String(isOpen));
}

function shell(active,body){const u=getUser();const links=adminLinks;document.getElementById("app").innerHTML=`<div class="app-shell"><aside class="sidebar" id="sidebar"><div class="brand"><span class="brand-mark">✦</span><span>BluePearl Dental</span></div><div class="nav-label">MAIN MENU</div>${links.map(([href,ic,label])=>`<a class="side-link ${active===href?"active":""}" href="${href}"><span class="nav-icon">${ic}</span>${label}</a>`).join("")}<div class="sidebar-bottom"><a class="side-link" href="#" onclick="logout()"><span class="nav-icon">↪</span>Sign Out</a></div></aside><main class="main-area"><header class="topbar"><button class="btn btn-soft mobile-menu" type="button" aria-label="Toggle navigation menu" aria-controls="sidebar" aria-expanded="false" onclick="toggleSidebar(this)">☰</button><div><strong>${u.role==="admin"?"Admin Portal":"Patient Portal"}</strong><div class="small muted">BluePearl Dental Clinic</div></div><div class="topbar-right"><div class="text-end"><strong class="d-block">${esc(u.name)}</strong><span class="small muted text-capitalize">${u.role}</span></div><div class="avatar">${u.name.split(" ").map(x=>x[0]).slice(0,2).join("")}</div></div></header><section class="content">${body}</section><footer class="footer">© 2026 BluePearl Dental Clinic. Your smile, our priority.</footer></main></div>`}
function heading(kicker,title,desc,action=""){return `<div class="page-heading"><div><span class="eyebrow">${kicker}</span><h1>${title}</h1><p>${desc}</p></div>${action}</div>`}
function stat(label,value,icon,note){return `<div class="col-6 col-xl-3"><div class="stat-card"><div class="stat-top"><span>${label}</span><span class="stat-icon">${icon}</span></div><div class="stat-number">${value}</div><div class="stat-note">${note}</div></div></div>`}
function status(s){return `<span class="status status-${s.toLowerCase()}">${s}</span>`}
function appointmentTable(items,admin=false){if(!items.length)return `<div class="empty-state"><div class="empty-icon">🗓️</div><strong>No appointments found</strong><p class="mb-0">Appointments will appear here when they are available.</p></div>`;return `<div class="table-responsive"><table class="table mb-0"><thead><tr>${admin?"<th>Appointment ID</th><th>Patient</th>":""}<th>Service</th><th>Dentist</th><th>Date & Time</th><th>Status</th>${admin?"<th>Action</th>":""}</tr></thead><tbody>${items.map(a=>`<tr>${admin?`<td>APT-${a.id}</td><td><strong>${esc(a.patient)}</strong><div class="muted">${esc(a.email)}</div></td>`:""}<td>${esc(a.service)}</td><td>${esc(a.dentist)}</td><td>${esc(a.date)}<div class="muted">${esc(a.time)}</div></td><td>${status(a.status)}</td>${admin?`<td><select class="form-select form-select-sm" onchange="updateStatus(${a.id},this.value)"><option ${a.status==="Pending"?"selected":""}>Pending</option><option ${a.status==="Approved"?"selected":""}>Approved</option><option ${a.status==="Completed"?"selected":""}>Completed</option><option ${a.status==="Rejected"?"selected":""}>Rejected</option><option ${a.status==="Cancelled"?"selected":""}>Cancelled</option></select></td>`:""}</tr>`).join("")}</tbody></table></div>`}
function updateStatus(id,s){const a=getAppointments().map(x=>x.id===id?{...x,status:s}:x);saveAppointments(a);render()}
function dashboard(){const u=getUser(),all=getAppointments(),mine=all.filter(a=>a.email===u.email),items=u.role==="admin"?all:mine;const upcoming=items.filter(a=>["Pending","Approved"].includes(a.status));let stats=u.role==="admin"?[stat("Total appointments",all.length,"▤","All clinic bookings"),stat("Registered patients",new Set(all.map(a=>a.email)).size,"♙","Patients with bookings"),stat("Pending requests",all.filter(a=>a.status==="Pending").length,"◷","Awaiting review"),stat("Dentists",dentists.length,"✚","Available professionals")]:[stat("My appointments",mine.length,"▤","All your bookings"),stat("Upcoming visits",upcoming.length,"◷","Pending or approved"),stat("Completed visits",mine.filter(a=>a.status==="Completed").length,"✓","Successfully completed"),stat("Available services",services.length,"✦","Treatments offered")];const recent=[...items].sort((a,b)=>(b.date||"").localeCompare(a.date||"")).slice(0,5);shell("dashboard.html",`${heading("OVERVIEW",u.role==="admin"?"Clinic dashboard":`Welcome back, ${esc(u.name.split(" ")[0])}!`,u.role==="admin"?"Here is an overview of your clinic activity.":"Here is a quick overview of your dental care.")}<div class="row g-3">${stats.join("")}</div><div class="row g-3 mt-1"><div class="col-lg-7"><div class="panel"><div class="panel-title">Appointment activity</div><div class="panel-subtitle mb-3">Appointments by status</div><div class="chart-wrap"><canvas id="statusChart"></canvas></div></div></div><div class="col-lg-5"><div class="panel h-100"><div class="panel-title">${u.role==="admin"?"Clinic at a glance":"Your next step"}</div><p class="panel-subtitle mt-1">${u.role==="admin"?"Keep booking requests up to date.":"Need a dental check-up? Book your next visit online."}</p><div class="mt-4">${u.role==="admin"?`<div class="d-flex justify-content-between py-2 border-bottom"><span class="muted">Approved</span><strong>${all.filter(a=>a.status==="Approved").length}</strong></div><div class="d-flex justify-content-between py-2 border-bottom"><span class="muted">Completed</span><strong>${all.filter(a=>a.status==="Completed").length}</strong></div><div class="d-flex justify-content-between py-2"><span class="muted">Cancelled / Rejected</span><strong>${all.filter(a=>["Cancelled","Rejected"].includes(a.status)).length}</strong></div><a class="btn btn-primary w-100 mt-3" href="manage-appointments.html">Manage appointments</a>`:`<a class="btn btn-primary w-100 mt-2" href="book-appointment.html">Book an appointment →</a><a class="btn btn-soft w-100 mt-2" href="appointments.html">View my appointments</a>`}</div></div></div></div><div class="panel"><div class="d-flex justify-content-between align-items-center mb-3"><div><div class="panel-title">${u.role==="admin"?"Recent appointments":"Your appointments"}</div><div class="panel-subtitle">Latest appointment records</div></div><a href="${u.role==="admin"?"manage-appointments.html":"appointments.html"}">View all →</a></div>${appointmentTable(recent,u.role==="admin")}</div>`);const ctx=document.getElementById("statusChart");if(ctx&&window.Chart){const labels=["Pending","Approved","Completed","Cancelled","Rejected"];new Chart(ctx,{type:"doughnut",data:{labels,datasets:[{data:labels.map(s=>items.filter(a=>a.status===s).length),backgroundColor:["#A7D8F0","#245477","#75B99A","#E6A6A6","#E9C46A"],borderWidth:0}]},options:{maintainAspectRatio:false,plugins:{legend:{position:"bottom",labels:{usePointStyle:true,boxWidth:8,font:{size:11}}}}}})}}
function booking(){const u=getUser();shell("book-appointment.html",`${heading("APPOINTMENTS","Book an appointment","Complete the form below to request a visit.")}<div class="row"><div class="col-lg-8"><form id="bookingForm" class="form-section"><div class="row g-3"><div class="col-md-6"><label class="form-label">Patient name</label><input class="form-control" value="${esc(u.name)}" id="patientName" required></div><div class="col-md-6"><label class="form-label">Email address</label><input class="form-control" value="${esc(u.email)}" id="patientEmail" type="email" required></div><div class="col-md-6"><label class="form-label">Dental service</label><select class="form-select" id="service" required><option value="">Select a service</option>${services.map(s=>`<option>${s.name}</option>`).join("")}</select></div><div class="col-md-6"><label class="form-label">Preferred dentist</label><select class="form-select" id="dentist" required><option value="">Select a dentist</option>${dentists.map(d=>`<option>${d.name}</option>`).join("")}</select></div><div class="col-md-6"><label class="form-label">Appointment date</label><input class="form-control" id="date" type="date" min="${new Date().toISOString().slice(0,10)}" required></div><div class="col-md-6"><label class="form-label">Preferred time</label><select class="form-select" id="time" required><option value="">Select a time</option>${["09:00","10:00","11:00","12:00","14:00","15:00","16:00"].map(t=>`<option>${t}</option>`).join("")}</select></div><div class="col-12"><label class="form-label">Additional notes (optional)</label><textarea class="form-control" id="notes" rows="3" placeholder="Tell us if you have any special requests"></textarea></div><div class="col-12"><div id="bookingMessage" class="form-error"></div><button class="btn btn-primary" type="submit">Submit appointment request →</button></div></div></form></div><div class="col-lg-4 mt-3 mt-lg-0"><div class="content-card"><div class="service-icon">🦷</div><h5>Appointment information</h5><p class="muted">Your booking will be marked as Pending until clinic staff review it.</p><hr><div class="small"><strong>Clinic hours</strong><p class="muted mt-1">Monday – Saturday<br>9:00 AM – 5:00 PM</p><strong>Important</strong><p class="muted mt-1 mb-0">Please arrive 10 minutes before your confirmed appointment.</p></div></div></div></div>`);document.getElementById("bookingForm").onsubmit=e=>{e.preventDefault();const a=getAppointments();const date=document.getElementById("date").value,time=document.getElementById("time").value;if(a.some(x=>x.date===date&&x.time===time&&x.dentist===document.getElementById("dentist").value&&["Pending","Approved"].includes(x.status))){document.getElementById("bookingMessage").textContent="This dentist already has a booking at that time. Please choose another time.";return}a.push({id:Date.now(),patient:document.getElementById("patientName").value,email:document.getElementById("patientEmail").value,service:document.getElementById("service").value,dentist:document.getElementById("dentist").value,date,time,status:"Pending",notes:document.getElementById("notes").value});saveAppointments(a);alert("Appointment request submitted successfully!");location.href="appointments.html"}}
function appointments(admin=true){
  const items=getAppointments().sort((a,b)=>(b.date||"").localeCompare(a.date||""));
  shell("manage-appointments.html",`${heading("APPOINTMENTS","Manage appointments","Review patient bookings and update their status.")}<div class="panel">
    <div class="row g-2 mb-3"><div class="col-md-7"><label class="form-label" for="appointmentSearch">Search appointments</label><input id="appointmentSearch" class="form-control" placeholder="Search by patient, email, service or dentist" oninput="filterAppointments()"></div>
    <div class="col-md-5"><label class="form-label" for="appointmentFilter">Filter by status</label><select id="appointmentFilter" class="form-select" onchange="filterAppointments()"><option value="All">All statuses</option>${["Pending","Approved","Completed","Rejected","Cancelled"].map(s=>`<option>${s}</option>`).join("")}</select></div></div>
    <div id="appointmentTable">${appointmentTable(items,true)}</div></div>`);
}
function filterAppointments(){
  const term=(document.getElementById("appointmentSearch")?.value||"").toLowerCase();
  const filter=document.getElementById("appointmentFilter")?.value||"All";
  const items=getAppointments().filter(a=>(filter==="All"||a.status===filter)&&[a.patient,a.email,a.service,a.dentist].some(v=>String(v).toLowerCase().includes(term)));
  document.getElementById("appointmentTable").innerHTML=appointmentTable(items,true);
}
function dentistPage(){shell("dentists.html",`${heading("OUR TEAM","Meet our dentists","Get to know the professionals caring for your smile.")}<div class="row g-3">${dentists.map((d,i)=>`<div class="col-md-4"><div class="content-card"><div class="profile-avatar mb-3" style="width:55px;height:55px;font-size:20px">DR</div><h5>${d.name}</h5><p class="muted mb-2">${d.specialty}</p><span class="status status-approved">${d.experience} experience</span></div></div>`).join("")}</div>`)}
function servicePage(){shell("services.html",`${heading("TREATMENTS","Dental services","Explore our common dental treatments and consultation options.")}<div class="row g-3">${services.map(s=>`<div class="col-md-6 col-xl-4"><div class="content-card"><div class="service-icon">${s.icon}</div><h5>${s.name}</h5><p class="muted">${s.desc}</p><div class="d-flex justify-content-between align-items-center mt-3"><strong class="text-primary">${money(s.price)}</strong><a href="${getUser().role==="patient"?"book-appointment.html":"#"}" class="btn btn-soft btn-sm">${getUser().role==="patient"?"Book now":"Service"}</a></div></div></div>`).join("")}</div><p class="small muted mt-3">Prices shown are sample values for this academic prototype and may be changed.</p>`)}
function patientRowsHTML(list){
  const bookings=getAppointments();
  return list.map(p=>{
    const history=bookings.filter(a=>a.email===p.email);
    const latest=history.map(a=>a.date).sort().reverse()[0]||"No booking yet";
    return `<tr><td><strong>${esc(p.id)}</strong></td><td><strong>${esc(p.name)}</strong></td><td>${esc(p.email)}</td><td>${esc(p.phone)}</td><td>${esc(p.registered)}</td><td>${history.length}</td><td>${esc(latest)}</td></tr>`;
  }).join("")||'<tr><td colspan="7" class="text-center muted">No matching patient records.</td></tr>';
}
function patientsPage(){
  shell("patients.html",`${heading("RECORDS","Patient records","View and search the clinic's patient register and appointment history.")}<div class="row g-3 mb-3">${stat("Registered patients",patients.length,"♙","Sample patient profiles")}${stat("Patients with bookings",new Set(getAppointments().map(a=>a.email)).size,"▤","With appointment records")}${stat("Total appointments",getAppointments().length,"◷","Across all patients")}</div><div class="panel"><div class="row mb-3"><div class="col-md-7"><label class="form-label" for="patientSearch">Search patient records</label><input id="patientSearch" class="form-control" placeholder="Search by ID, name, email or phone" oninput="filterPatients()"></div></div><div class="table-responsive"><table class="table table-hover align-middle"><thead><tr><th>Patient ID</th><th>Patient name</th><th>Email address</th><th>Phone number</th><th>Registration date</th><th>Total appointments</th><th>Latest appointment</th></tr></thead><tbody id="patientRows">${patientRowsHTML(patients)}</tbody></table></div><p class="small muted mb-0">The records shown are fictional sample data created for this academic prototype.</p></div>`);
}
function filterPatients(){
  const term=(document.getElementById("patientSearch")?.value||"").toLowerCase();
  const filtered=patients.filter(p=>[p.id,p.name,p.email,p.phone].some(v=>String(v).toLowerCase().includes(term)));
  document.getElementById("patientRows").innerHTML=patientRowsHTML(filtered);
}
function reportsPage(){const a=getAppointments(),counts=["Pending","Approved","Completed","Cancelled","Rejected"].map(s=>({s,n:a.filter(x=>x.status===s).length}));shell("reports.html",`${heading("ANALYTICS","Appointment reports","A summary of appointment records stored in this prototype.")}<div class="row g-3">${counts.map(x=>stat(x.s,x.n,"▤","Appointment records")).join("")}</div><div class="panel"><div class="panel-title mb-3">Appointment summary</div>${appointmentTable(a,true)}</div>`)}
function settingsPage(){const u=getUser();shell("settings.html",`${heading("PREFERENCES",u.role==="admin"?"Clinic settings":"My profile","Basic account information for this demonstration.")}<div class="row"><div class="col-lg-7"><div class="form-section"><h5 class="mb-3">Account information</h5><label class="form-label">Full name</label><input class="form-control mb-3" value="${esc(u.name)}" readonly><label class="form-label">Email address</label><input class="form-control mb-3" value="${esc(u.email)}" readonly><label class="form-label">Account type</label><input class="form-control" value="${u.role}" readonly><p class="small muted mt-3 mb-0">Profile editing is not enabled in this starter prototype.</p></div></div></div>`)}
function render(){
  const u=getUser();
  if(!u || u.role!=="admin"){sessionStorage.removeItem("dentalUser");location.href="index.html";return;}
  const file=location.pathname.split("/").pop()||"dashboard.html";
  if(file==="dashboard.html")dashboard();
  else if(file==="manage-appointments.html")appointments(true);
  else if(file==="dentists.html")dentistPage();
  else if(file==="services.html")servicePage();
  else if(file==="patients.html")patientsPage();
  else if(file==="reports.html")reportsPage();
  else if(file==="settings.html")settingsPage();
  else location.href="dashboard.html";
}
document.addEventListener("DOMContentLoaded",()=>{if(document.getElementById("loginForm")){document.getElementById("loginForm").addEventListener("submit",login);}else if(document.getElementById("app"))render()});
