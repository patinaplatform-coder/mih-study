/* Patina study runtime (17 Dec 2026).
   The page itself is static on GitHub Pages: nothing is loaded from Google to show it,
   so it opens inside Instagram, Facebook, TikTok and WhatsApp in-app browsers.
   Saving: a plain fetch POST (text/plain, no preflight) to the Apps Script web app,
   which answers with JSON. No redirect page, no Google frame, no cookies needed. */
(function(){
var EXEC='https://script.google.com/macros/s/AKfycbz4PTH6yHVGSI1vOOMLtXW9zIqil75YyWZ9WpNyhUeN0R9Ufu085vivqwLRKhHaPILDGQ/exec';
var LANGS=[['en','English'],['pt','Português'],['es','Español'],['de','Deutsch'],['fr','Français'],['ja','日本語'],['zh','中文']];
var q=new URLSearchParams(location.search),P={};
['p','lang','src','r','s'].forEach(function(k){var v=q.get(k);if(v)P[k]=v.slice(0,80)});
if(!P.src){var ua=navigator.userAgent;P.src=/Instagram/i.test(ua)?'instagram':/FBAN|FBAV|FB_IAB/.test(ua)?'facebook':/WhatsApp/i.test(ua)?'whatsapp':/musical_ly|TikTok|BytedanceWebview/i.test(ua)?'tiktok':'';if(!P.src)delete P.src}
var lang=(P.lang||'').toLowerCase();if(!LANGS.some(function(x){return x[0]===lang}))lang='en';
window.LANG=lang;window.SRC=P.src||'';window.SID=P.s||'';window.RK=P.r||'';
window.PAGE_KIND=P.p==='artist'?'artist':(P.p&&P.p!=='booker')?'legacy':'booker';
window.STUDY_EXEC=EXEC;

function call(fn,args,ok,bad){
  var tries=0;
  (function attempt(){
    tries++;
    fetch(EXEC,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({fn:fn,args:args}),redirect:'follow',credentials:'omit',cache:'no-store'})
      .then(function(r){return r.json()})
      .then(function(j){if(j&&j.ok){ok&&ok(j.v)}else{bad&&bad(new Error((j&&j.err)||'error'))}})
      .catch(function(e){if(tries<3&&fn!=='upload'){setTimeout(attempt,800*tries)}else{bad&&bad(e)}});
  })();
}
function runner(ok,bad){return new Proxy({},{get:function(_,k){
  if(k==='withSuccessHandler')return function(h){return runner(h,bad)};
  if(k==='withFailureHandler')return function(h){return runner(ok,h)};
  if(k==='withUserObject')return function(){return runner(ok,bad)};
  return function(){call(k,[].slice.call(arguments),ok,bad)}}})}
window.google={script:{run:runner(null,null),url:{getLocation:function(cb){cb({parameter:P,parameters:{},hash:''})}},host:{close:function(){},setHeight:function(){},setWidth:function(){}}}};

/* Language picker: a native select (best on phones). Same page, new ?lang=. */
window.PATINA_LG=function(){
  var w=document.getElementById('lg');if(!w)return;
  var s=document.createElement('select');s.className='lgs';s.setAttribute('aria-label','Language');s.setAttribute('translate','no');
  LANGS.forEach(function(x){var o=document.createElement('option');o.value=x[0];o.textContent=x[0].toUpperCase()+' · '+x[1];o.lang=x[0];if(x[0]===lang)o.selected=true;s.appendChild(o)});
  s.addEventListener('change',function(){var n=new URLSearchParams(location.search);n.set('lang',s.value);if(!n.get('src')&&P.src)n.set('src',P.src);location.href=location.pathname+'?'+n.toString()});
  w.appendChild(s);
};

/* Save-status dot: called by the apps with the English status before translation. */
window.PATINA_ST=function(t){var e=document.getElementById('st');if(e)e.dataset.s=/^Saved/.test(t)?'ok':/^Not saved/.test(t)?'bad':/…/.test(t)?'busy':''};
})();
