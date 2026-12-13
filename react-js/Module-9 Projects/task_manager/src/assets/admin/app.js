const DEMO_EMAIL = "admin@taskmanager.com";
const DEMO_PASSWORD = "Admin@123";
const $ = (id) => document.getElementById(id);

function isLoggedIn(){ return localStorage.getItem("tm_admin_logged_in") === "true"; }
function protectPage(){ if(!location.pathname.endsWith("index.html") && !location.pathname.endsWith("/") && !isLoggedIn()) location.href="index.html"; }
protectPage();

if($("loginForm")){
  $("loginForm").addEventListener("submit", e=>{
    e.preventDefault();
    const ok=$("email").value.trim()===DEMO_EMAIL && $("password").value===DEMO_PASSWORD;
    if(ok){localStorage.setItem("tm_admin_logged_in","true");location.href="dashboard.html";}
    else $("loginError").classList.remove("d-none");
  });
  $("togglePassword").addEventListener("click",()=>{$("password").type=$("password").type==="password"?"text":"password";});
}
if($("logoutBtn")) $("logoutBtn").addEventListener("click",e=>{e.preventDefault();localStorage.removeItem("tm_admin_logged_in");location.href="index.html";});
if($("sidebarToggle")) $("sidebarToggle").addEventListener("click",()=>{$("sidebar").classList.toggle("show");$("sidebarBackdrop").classList.toggle("show");});
if($("sidebarBackdrop")) $("sidebarBackdrop").addEventListener("click",()=>{$("sidebar").classList.remove("show");$("sidebarBackdrop").classList.remove("show");});

const seedTasks=[
 {id:1,name:"Update landing page design",assignee:"Priya Sharma",due:"2026-12-12",priority:"High",status:"In Progress"},
 {id:2,name:"Prepare monthly report",assignee:"Rahul Patel",due:"2026-12-14",priority:"Medium",status:"Completed"},
 {id:3,name:"Review customer feedback",assignee:"Neha Shah",due:"2026-12-16",priority:"Low",status:"Pending"},
 {id:4,name:"Fix mobile navigation",assignee:"Amit Verma",due:"2026-12-18",priority:"High",status:"In Progress"},
 {id:5,name:"Update service documentation",assignee:"Meera Joshi",due:"2026-12-19",priority:"Medium",status:"Pending"},
 {id:6,name:"Test booking workflow",assignee:"Karan Desai",due:"2026-12-20",priority:"High",status:"Completed"},
 {id:7,name:"Optimize dashboard loading",assignee:"Priya Sharma",due:"2026-12-21",priority:"Medium",status:"In Progress"},
 {id:8,name:"Prepare social media content",assignee:"Neha Shah",due:"2026-12-22",priority:"Low",status:"Completed"},
 {id:9,name:"Check payment integration",assignee:"Rahul Patel",due:"2026-12-23",priority:"High",status:"Pending"},
 {id:10,name:"Plan next sprint",assignee:"Amit Verma",due:"2026-12-24",priority:"Medium",status:"Completed"}
];
function getTasks(){try{return JSON.parse(localStorage.getItem("tm_tasks"))||seedTasks;}catch{return seedTasks;}}
function saveTasks(tasks){localStorage.setItem("tm_tasks",JSON.stringify(tasks));}
function formatDate(s){if(!s)return "—";return new Date(s+"T00:00:00").toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"});}
function updateTaskCounts(){let n=getTasks().length;if($("taskNavCount"))$("taskNavCount").textContent=n;if($("totalTasks"))$("totalTasks").textContent=String(n).padStart(2,"0");}
function renderTasks(){
 const body=$("taskTableBody");if(!body)return;
 const q=$("taskSearch").value.toLowerCase(), status=$("statusFilter").value;
 const list=getTasks().filter(t=>(t.name+" "+t.assignee).toLowerCase().includes(q)&&(!status||t.status===status));
 body.innerHTML=list.map(t=>`<tr><td><strong>${escapeHtml(t.name)}</strong><small>Task #${t.id}</small></td><td>${escapeHtml(t.assignee)}</td><td>${formatDate(t.due)}</td><td><span class="priority ${t.priority.toLowerCase()}">${t.priority}</span></td><td><span class="status ${t.status==="In Progress"?"progress":t.status.toLowerCase()}">${t.status}</span></td><td class="text-end"><button class="action-btn" title="Edit" onclick="editTask(${t.id})"><i class="bi bi-pencil-square"></i></button><button class="action-btn text-danger" title="Delete" onclick="deleteTask(${t.id})"><i class="bi bi-trash"></i></button></td></tr>`).join("")||'<tr><td colspan="6" class="text-center text-secondary py-4">No tasks found.</td></tr>';
 $("taskResultCount").textContent=`Showing ${list.length} of ${getTasks().length} tasks`;$("taskCountBadge").textContent=`${getTasks().length} tasks`;updateTaskCounts();
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
if($("taskTableBody")){
 if(!localStorage.getItem("tm_tasks"))saveTasks(seedTasks);
 $("taskSearch").addEventListener("input",renderTasks);$("statusFilter").addEventListener("change",renderTasks);
 $("taskForm").addEventListener("submit",e=>{
  e.preventDefault();let tasks=getTasks(),id=Number($("taskId").value);
  const item={id:id||Date.now(),name:$("taskName").value.trim(),assignee:$("taskAssignee").value.trim(),due:$("taskDue").value,priority:$("taskPriority").value,status:$("taskStatus").value};
  if(id)tasks=tasks.map(t=>t.id===id?item:t);else tasks.unshift(item);
  saveTasks(tasks);renderTasks();bootstrap.Modal.getInstance($("taskModal")).hide();$("taskForm").reset();$("taskId").value="";
 });
 $("taskModal").addEventListener("hidden.bs.modal",()=>{$("taskForm").reset();$("taskId").value="";$("taskModalTitle").textContent="Add New Task";});
 renderTasks();
}
window.editTask=id=>{let t=getTasks().find(x=>x.id===id);if(!t)return;$("taskId").value=t.id;$("taskName").value=t.name;$("taskAssignee").value=t.assignee;$("taskDue").value=t.due;$("taskPriority").value=t.priority;$("taskStatus").value=t.status;$("taskModalTitle").textContent="Update Task";bootstrap.Modal.getOrCreateInstance($("taskModal")).show();};
window.deleteTask=id=>{if(confirm("Delete this task?")){saveTasks(getTasks().filter(t=>t.id!==id));renderTasks();}};

const feedbackData=[
 {id:1,name:"Aarav Mehta",email:"aarav@example.com",message:"The task tracking experience is simple and very helpful for our team.",date:"10 Dec 2026",status:"New"},
 {id:2,name:"Diya Patel",email:"diya@example.com",message:"Please add an option to export completed tasks to Excel.",date:"09 Dec 2026",status:"New"},
 {id:3,name:"Rohan Shah",email:"rohan@example.com",message:"The dashboard is clean and easy to understand. Great work!",date:"08 Dec 2026",status:"Resolved"},
 {id:4,name:"Isha Desai",email:"isha@example.com",message:"I had trouble updating a task from my mobile browser.",date:"07 Dec 2026",status:"New"},
 {id:5,name:"Vivaan Joshi",email:"vivaan@example.com",message:"Notifications are working perfectly now. Thank you.",date:"06 Dec 2026",status:"Resolved"}
];
function getFeedback(){try{return JSON.parse(localStorage.getItem("tm_feedback"))||feedbackData;}catch{return feedbackData;}}
function renderFeedback(){if(!$("feedbackTable"))return;let f=getFeedback().filter(x=>!$("feedbackFilter").value||x.status===$("feedbackFilter").value);$("feedbackTable").innerHTML=f.map(x=>`<tr><td><strong>${escapeHtml(x.name)}</strong><small>${escapeHtml(x.email)}</small></td><td style="min-width:280px;white-space:normal">${escapeHtml(x.message)}</td><td>${x.date}</td><td><span class="status ${x.status==="New"?"pending":"completed"}">${x.status}</span></td><td class="text-end"><button class="btn btn-sm btn-outline-secondary" onclick="toggleFeedback(${x.id})">${x.status==="New"?"Mark resolved":"Reopen"}</button></td></tr>`).join("")||'<tr><td colspan="5" class="text-center py-4">No feedback found.</td></tr>';}
window.toggleFeedback=id=>{let f=getFeedback().map(x=>x.id===id?{...x,status:x.status==="New"?"Resolved":"New"}:x);localStorage.setItem("tm_feedback",JSON.stringify(f));renderFeedback();};
if($("feedbackTable")){$("feedbackFilter").addEventListener("change",renderFeedback);renderFeedback();}

const reviews=[
 {name:"Ananya Rao",initial:"A",date:"10 Dec 2026",rating:5,service:"Task Management",message:"A very smooth experience. I can organize my daily work without missing deadlines."},
 {name:"Dev Patel",initial:"D",date:"09 Dec 2026",rating:4,service:"Dashboard Experience",message:"The dashboard is helpful and the interface looks professional. Would love more filters."},
 {name:"Mira Shah",initial:"M",date:"08 Dec 2026",rating:5,service:"Task Management",message:"Easy to use, quick to update and perfect for keeping our team aligned."},
 {name:"Jay Mehta",initial:"J",date:"06 Dec 2026",rating:3,service:"Mobile Experience",message:"Good overall. Some pages could be more optimized for smaller screens."}
];
function renderReviews(){if(!$("reviewList"))return;let r=reviews.filter(x=>!$("ratingFilter").value||x.rating===Number($("ratingFilter").value));$("reviewList").innerHTML=r.map((x,i)=>`<article class="review-item"><div class="review-avatar">${x.initial}</div><div class="review-content"><div class="review-top"><div><strong>${x.name}</strong><div class="stars">${"★".repeat(x.rating)}${"☆".repeat(5-x.rating)}</div></div><span class="review-date">${x.date}</span></div><p>${x.message}</p><span class="review-service"><i class="bi bi-tag me-1"></i>${x.service}</span><div class="review-actions"><button onclick="alert('Review marked as featured (demo).')"><i class="bi bi-pin-angle me-1"></i>Feature</button><button onclick="alert('Reply workflow can be connected to your backend.')"><i class="bi bi-reply me-1"></i>Reply</button><button onclick="this.closest('.review-item').remove()"><i class="bi bi-eye-slash me-1"></i>Hide</button></div></div></article>`).join("")||'<p class="text-secondary text-center py-4">No reviews match this rating.</p>';}
if($("reviewList")){$("ratingFilter").addEventListener("change",renderReviews);renderReviews();}
