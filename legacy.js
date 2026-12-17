/* Legacy route (17 Dec 2026): pages still served by Apps Script, e.g. ?p=picks&s=<sid> from the picks email.
   Same code as the 9 Dec gateway.
   Serves the study pages from a normal web address instead of Google's sandboxed frame,
   so they open inside Instagram, Facebook, TikTok and WhatsApp in-app browsers.
   Page HTML and saving both still go through the same Apps Script deployment. */
(function(){
var EXEC='https://script.google.com/macros/s/AKfycbz4PTH6yHVGSI1vOOMLtXW9zIqil75YyWZ9WpNyhUeN0R9Ufu085vivqwLRKhHaPILDGQ/exec';
var SELF=location.origin+location.pathname;
var q=new URLSearchParams(location.search), P={};
['p','lang','src','r','s'].forEach(function(k){var v=q.get(k);if(v)P[k]=v.slice(0,80)});
if(!P.src){var ua=navigator.userAgent;P.src=/Instagram/i.test(ua)?'instagram':/FBAN|FBAV|FB_IAB/.test(ua)?'facebook':/WhatsApp/i.test(ua)?'whatsapp':/musical_ly|TikTok/i.test(ua)?'tiktok':''; if(!P.src)delete P.src}
var qs=Object.keys(P).map(function(k){return k+'='+encodeURIComponent(P[k])}).join('&');
var direct=EXEC+(qs?'?'+qs:'');
var T={en:'This is taking longer than usual.',pt:'Está demorando mais que o normal.',es:'Está tardando más de lo normal.',de:'Das dauert länger als sonst.',fr:'Le chargement prend plus de temps que prévu.',ja:'読み込みに時間がかかっています。',zh:'加载时间比平时长。'};
var O={en:'Open the study directly',pt:'Abrir o estudo diretamente',es:'Abrir el estudio directamente',de:'Studie direkt öffnen',fr:'Ouvrir l’étude directement',ja:'調査を直接開く',zh:'直接打开调研'};
function slow(){var l=T[P.lang]?P.lang:'en';(document.getElementById('main')||document.body).innerHTML=T[l]+'<br><a href="'+direct+'">'+O[l]+'</a>'}
var w=document.getElementById('main');if(w)w.innerHTML='<p class="step">Loading…</p>';
var timer=setTimeout(slow,15000);

/* Stand-in for google.script.run: same calls, sent to the Apps Script doPost. */
var SHIM='<script>(function(){var EXEC='+JSON.stringify(EXEC)+',PARAMS='+JSON.stringify(P)+';'+
 'function call(fn,args,ok,bad){fetch(EXEC,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({fn:fn,args:args})})'+
 '.then(function(r){return r.json()}).then(function(j){if(j&&j.ok){ok&&ok(j.v)}else{bad&&bad(new Error((j&&j.err)||"error"))}}).catch(function(e){bad&&bad(e)})}'+
 'function runner(ok,bad){return new Proxy({},{get:function(_,k){if(k==="withSuccessHandler")return function(h){return runner(h,bad)};'+
 'if(k==="withFailureHandler")return function(h){return runner(ok,h)};if(k==="withUserObject")return function(){return runner(ok,bad)};'+
 'return function(){call(k,[].slice.call(arguments),ok,bad)}}})}'+
 'window.google={script:{run:runner(null,null),url:{getLocation:function(cb){cb({parameter:PARAMS,parameters:{},hash:""})}},host:{close:function(){},setHeight:function(){},setWidth:function(){}}}};})();<\/script>';

fetch(EXEC+'?api=page'+(qs?'&'+qs:''),{method:'GET'})
 .then(function(r){return r.json()})
 .then(function(j){
   if(!j||!j.html)throw new Error('no page');
   clearTimeout(timer);
   var html=j.html.split(EXEC).join(SELF).replace(/target="_top"/g,'');
   html=/<head[^>]*>/i.test(html)?html.replace(/<head[^>]*>/i,function(m){return m+SHIM}):SHIM+html;
   document.open();document.write(html);document.close();
   if(j.title)document.title=j.title;
 })
 .catch(function(){clearTimeout(timer);slow()});
})();
