const HTML = `
<!DOCTYPE html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>سامانه مدیریت درخواست</title>
<style>
body{font-family:Tahoma,sans-serif;background:#f0f4f8;margin:0;color:#333}
.top-bar{background:#1e3a8a;color:#fff;padding:8px 15px;display:flex;justify-content:space-between;align-items:center;font-size:13px}
.container{padding:15px}
.card{background:#fff;border-radius:12px;padding:15px;margin-bottom:15px;box-shadow:0 2px 8px rgba(0,0,0,.08)}
h2{margin-top:0;color:#1a56db;font-size:17px}h3{font-size:14px;color:#334155;margin:12px 0 6px}
input,select,textarea{width:100%;padding:10px;margin:6px 0 12px;border:1px solid #ccc;border-radius:8px;font-family:inherit;font-size:14px}
button{width:100%;padding:11px;background:#1a56db;color:#fff;border:none;border-radius:8px;font-size:14px;cursor:pointer;margin-top:5px}
button.secondary{background:#64748b}button.success{background:#16a34a}button.warn{background:#d97706}button.danger{background:#dc2626}
button.small{width:auto;padding:6px 12px;margin:0;font-size:12px}
.hidden{display:none!important}
.req-item{border:1px solid #e2e8f0;border-radius:10px;padding:12px;margin-bottom:10px;cursor:pointer}
.badge{display:inline-block;padding:3px 8px;border-radius:6px;font-size:11px;background:#e0e7ff;color:#1e40af;margin-right:4px}
.progress-ring{display:flex;align-items:center;gap:12px;margin:8px 0}
.ring{width:56px;height:56px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:bold;font-size:13px;color:#1a56db;flex-shrink:0;border:1px solid #cbd5e1}
.guide{font-size:11px;color:#64748b;background:#f8fafc;padding:6px 8px;border-radius:6px;margin-top:4px;line-height:1.6}
.log-item{font-size:12px;color:#475569;border-right:3px solid #94a3b8;padding-right:8px;margin-bottom:8px;line-height:1.5}
.shortage{color:#b91c1c;font-weight:bold;background:#fee2e2;padding:4px 8px;border-radius:6px;display:inline-block;margin-top:4px;font-size:12px}
.money{font-weight:bold;color:#0f766e}
.header-brand{display:flex;align-items:center;gap:10px}
.header-brand img{height:36px;width:auto;background:#fff;border-radius:6px;padding:2px}
.login-logo{text-align:center;margin-bottom:10px}
.login-logo img{max-height:80px;width:auto}
.top-actions{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
</style></head><body>
<div class="top-bar"><div class="header-brand"><img src="https://cdn.imgurl.ir/uploads/e48202_.png" alt="لوگو"><span>سامانه مدیریت درخواست</span></div><div id="todayDate"></div></div>
<div class="container">
<div id="loginView"><div class="card"><div class="login-logo"><img src="https://cdn.imgurl.ir/uploads/e48202_.png" alt="لوگو"></div><h2 style="text-align:center">ورود به سامانه</h2><input id="username" placeholder="نام کاربری"><input id="password" type="password" placeholder="رمز عبور"><button onclick="doLogin()">ورود</button></div></div>
<div id="appView" class="hidden">
<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px"><div><b id="meName"></b> <span id="meRole" class="badge"></span></div><div class="top-actions"><button class="secondary small" onclick="showProfile()">پروفایل</button><button class="secondary small" onclick="doLogout()">خروج</button></div></div></div>
<div class="card hidden" id="profileBox"><h2>پروفایل کاربری</h2><label>نام نمایشی:</label><input id="profName" placeholder="نام نمایشی"><button class="success" onclick="saveProfile()">ذخیره نام</button><hr style="margin:15px 0;border:none;border-top:1px solid #e2e8f0"><label>تغییر رمز:</label><input id="oldPass" type="password" placeholder="رمز فعلی"><input id="newPass" type="password" placeholder="رمز جدید (حداقل ۶ کاراکتر)"><button class="warn" onclick="changePassword()">تغییر رمز</button><button class="secondary" style="margin-top:10px" onclick="hideProfile()">بستن</button></div>
<div class="card" id="createBox"><h2>ثبت درخواست جدید</h2><input id="newTitle" placeholder="عنوان درخواست"><textarea id="newDesc" rows="2" placeholder="شرح درخواست"></textarea><button onclick="createRequest()">ثبت درخواست</button></div>
<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><h2 style="margin:0">کارتابل</h2><button class="success small" onclick="exportExcel()">خروجی اکسل</button></div><div id="inboxList">در حال بارگذاری...</div></div>
<div class="card hidden" id="detailBox"><h2>جزئیات درخواست</h2><div id="detailContent"></div><button class="secondary" onclick="closeDetail()">بستن</button></div>
</div></div><script>
var token=localStorage.getItem("token")||"",me=null,lastInbox=[];
function esc(s){return String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function toFa(s){var m=["۰","۱","۲","۳","۴","۵","۶","۷","۸","۹"];return String(s).replace(/[0-9]/g,d=>m[Number(d)])}
function formatMoney(v){if(v===null||v===undefined||v==="")return "-";var n=Number(v);if(isNaN(n))return String(v);var p=Math.round(n).toString().split(".");p[0]=p[0].replace(/\B(?=(\d{3})+(?!\d))/g,",");return toFa(p.join("."))}
function updateTodayDate(){try{var n=new Date();document.getElementById("todayDate").textContent=n.toLocaleDateString("fa-IR-u-ca-persian",{weekday:"long",year:"numeric",month:"long",day:"numeric"})}catch(e){}}
function api(p,m,b){if(!m)m="GET";var h={"Content-Type":"application/json"};if(token)h["Authorization"]="Bearer "+token;return fetch(p,{method:m,headers:h,body:b?JSON.stringify(b):undefined}).then(r=>r.json().catch(()=>({})).then(d=>{if(!r.ok)throw new Error(d.error||"خطا");return d}))}
function doLogin(){api("/api/login","POST",{username:document.getElementById("username").value.trim(),password:document.getElementById("password").value}).then(d=>{token=d.token;localStorage.setItem("token",token);me=d.user;showApp()}).catch(e=>alert("خطا: "+e.message))}
function doLogout(){token="";me=null;localStorage.removeItem("token");document.getElementById("appView").classList.add("hidden");document.getElementById("loginView").classList.remove("hidden")}
function showApp(){document.getElementById("loginView").classList.add("hidden");document.getElementById("appView").classList.remove("hidden");document.getElementById("meName").textContent=me.display_name||me.username;document.getElementById("meRole").textContent=me.role;document.getElementById("createBox").classList.toggle("hidden",!(me.role==="requester"||me.role==="super_admin"));loadInbox()}
function showProfile(){document.getElementById("profName").value=me.display_name||"";document.getElementById("oldPass").value="";document.getElementById("newPass").value="";document.getElementById("profileBox").classList.remove("hidden")}
function hideProfile(){document.getElementById("profileBox").classList.add("hidden")}
function saveProfile(){var n=document.getElementById("profName").value.trim();if(!n){alert("نام الزامی است");return}api("/api/me/update","POST",{display_name:n}).then(()=>{me.display_name=n;document.getElementById("meName").textContent=n;alert("ذخیره شد")}).catch(e=>alert(e.message))}
function changePassword(){var o=document.getElementById("oldPass").value,n=document.getElementById("newPass").value;if(!o||!n){alert("رمز فعلی و جدید الزامی است");return}api("/api/me/password","POST",{old_password:o,new_password:n}).then(()=>{alert("رمز تغییر کرد. لطفاً دوباره وارد شوید.");doLogout()}).catch(e=>alert(e.message))}
function statusFa(s){return {submitted:"ثبت شده",reviewing:"در حال بررسی",approved:"تأیید شده",in_progress:"در حال اجرا",completed:"خاتمه یافته",returned:"برگشتی"}[s]||s}
function ringHtml(p){var d=(p/100)*360;return '<div class="ring" style="background:conic-gradient(#1a56db '+d+'deg,#e2e8f0 0deg)">'+toFa(p||0)+'٪</div>'}
var GUIDE="ثبت درخواست ۱۰-۱۵ درصد؛ تأیید اعتبار ۱۵-۴۰ درصد؛ مرحله خرید ۴۰-۶۰ درصد؛ مرحله اجرا ۶۰-۱۰۰ درصد";
function loadInbox(){var l=document.getElementById("inboxList");l.innerHTML="در حال بارگذاری...";api("/api/inbox").then(rows=>{lastInbox=rows;if(!rows.length){l.innerHTML="<p style='color:#888'>کارتابل خالی است</p>";return}var h="";rows.forEach(r=>{h+='<div class="req-item" onclick="openDetail('+r.id+')"><div style="display:flex;justify-content:space-between"><b>'+esc(r.title)+'</b><span class="badge">'+statusFa(r.status)+'</span></div><div style="font-size:12px;color:#666">درخواست دهنده: '+esc(r.requester_name||"-")+'</div>';if(r.required_amount!=null)h+='<div style="font-size:12px">مبلغ نیاز: <span class="money">'+formatMoney(r.required_amount)+'</span> ریال</div>';if(r.required_amount>0&&r.budget&&r.budget<r.required_amount)h+='<div class="shortage">کمبود اعتبار: '+formatMoney(r.required_amount-r.budget)+' ریال</div>';h+='<div class="progress-ring">'+ringHtml(r.progress||0)+' <span style="font-size:12px">پیشرفت</span></div><div class="guide">'+GUIDE+'</div></div>'});l.innerHTML=h}).catch(e=>{l.innerHTML='<p style="color:red">'+esc(e.message)+'</p>'})}
function openDetail(id){api("/api/request/"+id).then(res=>{var q=res.request,logs=res.logs,d=document.getElementById("detailContent"),h='<div class="req-item"><b>'+esc(q.title)+'</b> <span class="badge">'+statusFa(q.status)+'</span><p>'+esc(q.description||"")+'</p><div class="progress-ring">'+ringHtml(q.progress||0)+' <span>پیشرفت پروژه</span></div><div class="guide">'+GUIDE+'</div><div style="font-size:12px;margin-top:8px">مبلغ نیاز: <span class="money">'+(q.required_amount?formatMoney(q.required_amount)+" ریال":"-")+'</span><br>بودجه: <span class="money">'+(q.budget?formatMoney(q.budget)+" ریال":"-")+'</span><br>';if(q.required_amount>0&&q.budget&&q.budget<q.required_amount)h+='<span class="shortage">کمبود اعتبار: '+formatMoney(q.required_amount-q.budget)+' ریال</span><br>';h+='اهمیت: '+esc(q.priority||"-")+'</div></div><h3>سوابق:</h3>';logs.forEach(l=>{h+='<div class="log-item"><b>'+esc(l.actor_name)+'</b> ('+esc(l.action)+') - '+new Date(l.created_at).toLocaleString("fa-IR")+'<br>'+esc(l.note||"")+'</div>'});if((me.role==="reviewer"||me.role==="super_admin")&&["submitted","reviewing","returned"].includes(q.status))h+='<h3>بررسی</h3><input id="revNotes" placeholder="توضیحات"><input id="revAmount" type="number" min="1" placeholder="مبلغ مورد نیاز"><button onclick="doReview('+id+')">ارسال به تأیید</button>';if((me.role==="approver"||me.role==="super_admin")&&q.status==="approved")h+='<h3>تأیید بودجه</h3><input id="appBudget" type="number" min="0" placeholder="بودجه"><select id="appPriority"><option value="low">کم</option><option value="medium">متوسط</option><option value="high">زیاد</option><option value="urgent">فوری</option></select><button onclick="doApprove('+id+')">تأیید نهایی</button>';if((me.role==="supervisor"||me.role==="super_admin")&&q.status==="in_progress")h+='<h3>نظارت</h3><input id="supProgress" type="number" min="0" max="100" value="'+(q.progress||0)+'"><div class="guide">'+GUIDE+'</div><button class="success" onclick="doProgress('+id+')">ثبت پیشرفت</button><h3>بازگشت</h3><input id="retReason" placeholder="علت بازگشت (اجباری)"><button class="warn" onclick="doReturn('+id+')">بازگشت به بررسی</button><button class="danger" onclick="doComplete('+id+')">خاتمه</button>';d.innerHTML=h;document.getElementById("detailBox").classList.remove("hidden")}).catch(e=>alert(e.message))}
function closeDetail(){document.getElementById("detailBox").classList.add("hidden")}
function createRequest(){var t=document.getElementById("newTitle").value.trim();if(!t){alert("عنوان الزامی است");return}api("/api/request","POST",{title:t,description:document.getElementById("newDesc").value}).then(()=>{document.getElementById("newTitle").value="";document.getElementById("newDesc").value="";loadInbox();alert("ثبت شد")}).catch(e=>alert(e.message))}
function doReview(id){var a=Number(document.getElementById("revAmount").value);if(!a||a<=0){alert("مبلغ باید بزرگتر از صفر باشد");return}api("/api/review","POST",{request_id:id,notes:document.getElementById("revNotes").value,amount:a}).then(()=>{alert("ارسال شد");closeDetail();loadInbox()}).catch(e=>alert(e.message))}
function doApprove(id){api("/api/approve","POST",{request_id:id,budget:Number(document.getElementById("appBudget").value),priority:document.getElementById("appPriority").value}).then(()=>{alert("تأیید شد");closeDetail();loadInbox()}).catch(e=>alert(e.message))}
function doProgress(id){api("/api/supervise","POST",{request_id:id,progress:Number(document.getElementById("supProgress").value),action:"progress"}).then(()=>{alert("ثبت شد");closeDetail();loadInbox()}).catch(e=>alert(e.message))}
function doReturn(id){var r=document.getElementById("retReason").value.trim();if(!r){alert("علت الزامی است");return}api("/api/supervise","POST",{request_id:id,progress:Number(document.getElementById("supProgress").value)||0,action:"return",note:r}).then(()=>{alert("بازگشت");closeDetail();loadInbox()}).catch(e=>alert(e.message))}
function doComplete(id){api("/api/supervise","POST",{request_id:id,progress:100,action:"complete",note:"خاتمه"}).then(()=>{alert("خاتمه یافت");closeDetail();loadInbox()}).catch(e=>alert(e.message))}
function exportExcel(){var rows=lastInbox;if(!rows.length)return alert("خالی است");var h='<html><head><meta charset="utf-8"></head><body><table border="1" dir="rtl"><tr><th>شناسه</th><th>عنوان</th><th>درخواست دهنده</th><th>وضعیت</th><th>مبلغ نیاز</th><th>بودجه</th><th>کمبود</th><th>اهمیت</th><th>پیشرفت</th><th>تاریخ</th></tr>';rows.forEach(r=>{var s=(r.required_amount>0&&r.budget&&r.budget<r.required_amount)?(r.required_amount-r.budget):"";h+='<tr><td>'+r.id+'</td><td>'+esc(r.title)+'</td><td>'+esc(r.requester_name||"")+'</td><td>'+statusFa(r.status)+'</td><td>'+(r.required_amount||0)+'</td><td>'+(r.budget||0)+'</td><td>'+s+'</td><td>'+esc(r.priority||"")+'</td><td>'+(r.progress||0)+'%</td><td>'+new Date(r.created_at).toLocaleDateString("fa-IR")+'</td></tr>'});h+="</table></body></html>";var b=new Blob([h],{type:"application/vnd.ms-excel"});var u=URL.createObjectURL(b),a=document.createElement("a");a.href=u;a.download="requests.xls";a.click();URL.revokeObjectURL(u)}
(function(){updateTodayDate();if(token)api("/api/me").then(u=>{me=u;showApp()}).catch(doLogout)})();
</script></body></html>`;
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method;
    const json = (d, s) => new Response(JSON.stringify(d), { status: s || 200, headers: { "Content-Type": "application/json;charset=utf-8" } });
    const err = (m, s) => json({ error: m }, s || 400);
    const sha256 = async (t) => { const d = new TextEncoder().encode(t); const h = await crypto.subtle.digest("SHA-256", d); return Array.from(new Uint8Array(h)).map(b => b.toString(16).padStart(2, "0")).join(""); };
    const randomToken = () => { const b = new Uint8Array(32); crypto.getRandomValues(b); return Array.from(b).map(x => x.toString(16).padStart(2, "0")).join(""); };
    const getUser = async (r) => { const a = r.headers.get("Authorization") || ""; const t = a.replace("Bearer ", "").trim(); if (!t) return null; return await env.DB.prepare("SELECT u.id,u.username,u.password_hash,u.display_name,u.role FROM users u JOIN sessions s ON u.id=s.user_id WHERE s.token=? AND s.expires_at>datetime('now')").bind(t).first(); };
    const createSession = async (uid) => { const t = randomToken(); await env.DB.prepare("INSERT INTO sessions (token,user_id,expires_at) VALUES (?,?,datetime('now','+1 day'))").bind(t, uid).run(); return t; };
    try {
      if (path === "/" && method === "GET") return new Response(HTML, { headers: { "Content-Type": "text/html;charset=utf-8" } });
      if (path === "/api/login" && method === "POST") {
        const b = await request.json();
        if (!b.username || !b.password) return err("نام کاربری و رمز الزامی است");
        const u = await env.DB.prepare("SELECT * FROM users WHERE username=?").bind(b.username).first();
        if (!u || (await sha256(b.password)) !== u.password_hash) return err("نام کاربری یا رمز اشتباه است", 401);
        const t = await createSession(u.id);
        return json({ token: t, user: { id: u.id, username: u.username, display_name: u.display_name, role: u.role } });
      }
      const user = await getUser(request);
      if (!user) return err("احراز هویت نشده", 401);
      if (path === "/api/me" && method === "GET") return json({ id: user.id, username: user.username, display_name: user.display_name, role: user.role });
      if (path === "/api/me/update" && method === "POST") { const b = await request.json(); const n = (b.display_name || "").trim(); if (!n) return err("نام الزامی است"); await env.DB.prepare("UPDATE users SET display_name=? WHERE id=?").bind(n, user.id).run(); return json({ ok: true }); }
      if (path === "/api/me/password" && method === "POST") { const b = await request.json(); if (!b.old_password || !b.new_password || b.new_password.length < 6) return err("رمز جدید باید حداقل ۶ کاراکتر باشد"); if ((await sha256(b.old_password)) !== user.password_hash) return err("رمز فعلی اشتباه است", 403); await env.DB.prepare("UPDATE users SET password_hash=? WHERE id=?").bind(await sha256(b.new_password), user.id).run(); await env.DB.prepare("DELETE FROM sessions WHERE user_id=?").bind(user.id).run(); return json({ ok: true }); }
      if (path === "/api/inbox" && method === "GET") {
        let q;
        if (user.role === "requester") q = await env.DB.prepare("SELECT r.*,u.display_name AS requester_name FROM requests r JOIN users u ON u.id=r.requester_id WHERE r.requester_id=? ORDER BY r.updated_at DESC").bind(user.id).all();
        else if (user.role === "reviewer") q = await env.DB.prepare("SELECT r.*,u.display_name AS requester_name FROM requests r JOIN users u ON u.id=r.requester_id WHERE r.status IN ('submitted','reviewing','returned') AND r.reviewer_id IS NULL ORDER BY r.updated_at ASC").all();
        else if (user.role === "approver") q = await env.DB.prepare("SELECT r.*,u.display_name AS requester_name FROM requests r JOIN users u ON u.id=r.requester_id WHERE r.status='approved' AND r.approver_id IS NULL ORDER BY r.updated_at ASC").all();
        else if (user.role === "supervisor") q = await env.DB.prepare("SELECT r.*,u.display_name AS requester_name FROM requests r JOIN users u ON u.id=r.requester_id WHERE r.status='in_progress' ORDER BY r.updated_at ASC").all();
        else q = await env.DB.prepare("SELECT r.*,u.display_name AS requester_name FROM requests r JOIN users u ON u.id=r.requester_id ORDER BY r.updated_at DESC").all();
        return json(q.results);
      }
      if (path.startsWith("/api/request/") && method === "GET") {
        const id = Number(path.split("/")[3]);
        const r = await env.DB.prepare("SELECT r.*,u.display_name AS requester_name FROM requests r JOIN users u ON u.id=r.requester_id WHERE r.id=?").bind(id).first();
        if (!r) return err("یافت نشد", 404);
        const l = await env.DB.prepare("SELECT l.*,u.display_name AS actor_name FROM workflow_logs l JOIN users u ON u.id=l.actor_id WHERE l.request_id=? ORDER BY l.created_at ASC").bind(id).all();
        return json({ request: r, logs: l.results });
      }
      if (path === "/api/request" && method === "POST") {
        if (user.role !== "requester" && user.role !== "super_admin") return err("فقط درخواست دهنده مجاز است", 403);
        const b = await request.json();
        if (!b.title || !b.title.trim()) return err("عنوان الزامی است");
        const r = await env.DB.prepare("INSERT INTO requests (title,description,requester_id,status) VALUES (?,?,?,'submitted')").bind(b.title.trim(), b.description || "", user.id).run();
        await env.DB.prepare("INSERT INTO workflow_logs (request_id,actor_id,action,from_status,to_status,note) VALUES (?,?,'submit',NULL,'submitted',?)").bind(r.meta.last_row_id, user.id, b.title).run();
        return json({ id: r.meta.last_row_id });
      }
      if (path === "/api/review" && method === "POST") {
        if (user.role !== "reviewer" && user.role !== "super_admin") return err("فقط بررسی کننده مجاز است", 403);
        const b = await request.json();
        if (!b.amount || b.amount <= 0) return err("مبلغ باید بزرگتر از صفر باشد");
        const r = await env.DB.prepare("UPDATE requests SET status='approved',reviewer_id=?,review_notes=?,required_amount=?,reviewed_at=datetime('now') WHERE id=? AND status IN ('submitted','reviewing','returned') AND reviewer_id IS NULL").bind(user.id, b.notes || "", b.amount, b.request_id).run();
        if (r.meta.changes === 0) return err("قبلاً پردازش شده", 409);
        await env.DB.prepare("INSERT INTO workflow_logs (request_id,actor_id,action,from_status,to_status,note) VALUES (?,?,'review','reviewing','approved',?)").bind(b.request_id, user.id, (b.notes || "") + " مبلغ:" + b.amount).run();
        return json({ ok: true });
      }
      if (path === "/api/approve" && method === "POST") {
        if (user.role !== "approver" && user.role !== "super_admin") return err("فقط تأیید کننده مجاز است", 403);
        const b = await request.json();
        const r = await env.DB.prepare("UPDATE requests SET status='in_progress',approver_id=?,budget=?,priority=?,approved_at=datetime('now') WHERE id=? AND status='approved' AND approver_id IS NULL").bind(user.id, b.budget || 0, b.priority || "medium", b.request_id).run();
        if (r.meta.changes === 0) return err("قبلاً پردازش شده", 409);
        await env.DB.prepare("INSERT INTO workflow_logs (request_id,actor_id,action,from_status,to_status,note) VALUES (?,?,'approve','approved','in_progress',?)").bind(b.request_id, user.id, "بودجه:" + b.budget).run();
        return json({ ok: true });
      }
      if (path === "/api/supervise" && method === "POST") {
        if (user.role !== "supervisor" && user.role !== "super_admin") return err("فقط ناظر مجاز است", 403);
        const b = await request.json();
        const c = await env.DB.prepare("SELECT status FROM requests WHERE id=?").bind(b.request_id).first();
        if (!c || c.status !== "in_progress") return err("در مرحله نظارت نیست", 409);
        if (b.action === "return") {
          if (!b.note || !b.note.trim()) return err("علت بازگشت الزامی است");
          await env.DB.prepare("UPDATE requests SET status='reviewing',reviewer_id=NULL,required_amount=NULL,progress=? WHERE id=?").bind(b.progress || 0, b.request_id).run();
          await env.DB.prepare("INSERT INTO workflow_logs (request_id,actor_id,action,from_status,to_status,note) VALUES (?,?,'return','in_progress','reviewing',?)").bind(b.request_id, user.id, b.note).run();
        } else if (b.action === "complete") {
          await env.DB.prepare("UPDATE requests SET status='completed',progress=100 WHERE id=?").bind(b.request_id).run();
          await env.DB.prepare("INSERT INTO workflow_logs (request_id,actor_id,action,from_status,to_status,note) VALUES (?,?,'complete','in_progress','completed',?)").bind(b.request_id, user.id, b.note || "خاتمه").run();
        } else {
          if (b.progress < 0 || b.progress > 100) return err("درصد ۰ تا ۱۰۰");
          await env.DB.prepare("UPDATE requests SET progress=? WHERE id=?").bind(b.progress, b.request_id).run();
          await env.DB.prepare("INSERT INTO workflow_logs (request_id,actor_id,action,from_status,to_status,note) VALUES (?,?,'progress_update','in_progress','in_progress',?)").bind(b.request_id, user.id, "پیشرفت:" + b.progress + "%").run();
        }
        return json({ ok: true });
      }
      return err("مسیر یافت نشد", 404);
    } catch (e) { return json({ error: "خطای سرور: " + e.message }, 500); }
  }
};
