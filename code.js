const HTML = `<!DOCTYPE html>
<html lang="fa" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>سامانه مدیریت درخواست</title><style>
body{font-family:Tahoma,sans-serif;background:#f0f4f8;margin:0;color:#333}
.top-bar{background:#1e3a8a;color:#fff;padding:8px 15px;display:flex;justify-content:space-between;align-items:center;font-size:13px}
.container{padding:15px}
.card{background:#fff;border-radius:12px;padding:15px;margin-bottom:15px;box-shadow:0 2px 8px rgba(0,0,0,.08)}
h2{margin-top:0;color:#1a56db;font-size:17px}
h3{font-size:14px;color:#334155;margin:12px 0 6px}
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
