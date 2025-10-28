// script.js - simple frontend logic
const API_BASE = 'https://yuvan-backend.onrender.com/api';

function qs(id){return document.getElementById(id);}
function show(id){document.getElementById(id).classList.remove('hidden');}
function hide(id){document.getElementById(id).classList.add('hidden');}

async function doSignup(){ const name=qs('su_name').value.trim(), email=qs('su_email').value.trim(), pass=qs('su_pass').value; const err=qs('signupError'); err.classList.add('hidden'); if(!name||!email||!pass){ err.innerText='Fill all fields'; err.classList.remove('hidden'); return; } try{ const res=await fetch(API_BASE + '/register',{ method:'POST', headers:{'content-type':'application/json'}, body: JSON.stringify({ name, email, password: pass }) }); const j=await res.json(); if(!res.ok){ err.innerText=j.error||j.message||'Signup failed'; err.classList.remove('hidden'); return; } alert('Account created. Please login.'); show('loginBox'); hide('signupBox'); }catch(e){ err.innerText='Network error'; err.classList.remove('hidden'); } }

async function doLogin(){ const email=qs('email').value.trim(), pass=qs('password').value; const err=qs('loginError'); err.classList.add('hidden'); if(!email||!pass){ err.innerText='Fill both fields'; err.classList.remove('hidden'); return; } try{ const res=await fetch(API_BASE + '/login',{ method:'POST', headers:{'content-type':'application/json'}, body: JSON.stringify({ email, password: pass }) }); const j=await res.json(); if(!res.ok){ err.innerText=j.error||j.message||'Login failed'; err.classList.remove('hidden'); return; } const token=j.token, user=j.user; try{ localStorage.setItem('yv_token', token); localStorage.setItem('yv_user', JSON.stringify(user)); }catch(e){} if(user.role==='admin'){ window.location.href='admin.html'; return; } window.location.href='dashboard.html'; }catch(e){ err.innerText='Network or server error'; err.classList.remove('hidden'); } }

function showSignup(){ hide('loginBox'); show('signupBox'); }
function showLogin(){ show('loginBox'); hide('signupBox'); }
function logout(){ try{ localStorage.removeItem('yv_token'); localStorage.removeItem('yv_user'); }catch(e){} window.location.href='index.html'; }
