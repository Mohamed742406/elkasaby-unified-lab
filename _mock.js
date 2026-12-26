(function(){
 var D={};function e(v){if(v==null)return{nullValue:null};if(typeof v==='string')return{stringValue:v};if(typeof v==='number')return Number.isInteger(v)?{integerValue:String(v)}:{doubleValue:v};if(typeof v==='boolean')return{booleanValue:v};if(Array.isArray(v))return{arrayValue:{values:v.map(e)}};var f={};Object.keys(v).forEach(function(k){f[k]=e(v[k])});return{mapValue:{fields:f}}}
 function d(v){if(!v)return null;if('stringValue'in v)return v.stringValue;if('integerValue'in v)return Number(v.integerValue);if('doubleValue'in v)return v.doubleValue;if('booleanValue'in v)return v.booleanValue;if('nullValue'in v)return null;if('arrayValue'in v)return(v.arrayValue.values||[]).map(d);if('mapValue'in v){var o={},f=v.mapValue.fields||{};Object.keys(f).forEach(function(k){o[k]=d(f[k])});return o}return null}
 function ok(b,s){return Promise.resolve({ok:(s||200)<400,status:s||200,json:function(){return Promise.resolve(b)},text:function(){return Promise.resolve(JSON.stringify(b))}})}
 function realFetch(u){return new Promise(function(res,rej){var x=new XMLHttpRequest();x.open('GET',u);x.onload=function(){res({ok:x.status<400,status:x.status,json:function(){return Promise.resolve(JSON.parse(x.responseText||'{}'))},text:function(){return Promise.resolve(x.responseText)}})};x.onerror=rej;x.send()})}
 window.fetch=function(u,o){o=o||{};var m=(o.method||'GET').toUpperCase();if(u.indexOf('build.json')>=0)return realFetch(u);if(u.indexOf('securetoken')>=0)return ok({id_token:'x',refresh_token:'x',expires_in:'3600'});if(u.indexOf('firestore.googleapis.com')<0)return ok({});
  var r=u.slice(u.indexOf('/documents/')+11),q=r.indexOf('?'),p=decodeURIComponent(q>=0?r.slice(0,q):r),b=null;try{b=o.body?JSON.parse(o.body):null}catch(x){}
  if(m==='GET'){if(D[p])return ok({name:'x',fields:e(D[p]).mapValue.fields});var pre=p+'/';var ks=Object.keys(D).filter(function(k){return k.indexOf(pre)===0&&k.slice(pre.length).indexOf('/')<0});if(ks.length)return ok({documents:ks.map(function(k){return{name:'x/'+k,fields:e(D[k]).mapValue.fields}})});if(/(samples|clients|projects|reports|refs|counters|roleperm|users|members|notifs|workspaces)$/.test(p))return ok({documents:[]});return ok({error:{message:'NOT_FOUND'}},404)}
  if(m==='PATCH'){var c=D[p]||{};var f=(b&&b.fields)||{};var mask=/updateMask/.test(u)?null:Object.keys(f);Object.keys(f).forEach(function(k){if(mask&&mask.indexOf(k)<0)return;c[k]=d(f[k])});D[p]=c;return ok({name:'x',fields:e(c).mapValue.fields})}
  if(m==='DELETE'){delete D[p];return ok({})}return ok({})};
 window.ElkAuthFactory=function(){return{configured:true,email:function(){return'test@lab.sa'},signedIn:function(){return true},token:function(){return Promise.resolve('t')},uid:function(){return'u'},signInGoogle:function(){return Promise.resolve({email:'test@lab.sa',name:'م. محمد'})},finishRedirect:function(){return Promise.resolve(null)},signOut:function(){}}};
 window.__mock={docs:D,dump:function(pre){return Object.keys(D).filter(function(k){return k.indexOf(pre)===0}).map(function(k){return[k,D[k]]})}};
 D['lab_users/test@lab.sa']={lab:'jeddah',role:'gm',labs:{jeddah:'gm'},name:'م. محمد',active:true,uid:'u'};
 D['workspaces/jeddah']={name:'معمل سمارت تك',owner:'test@lab.sa'};
 D['labs/jeddah/members/test@lab.sa']={email:'test@lab.sa',name:'م. محمد',role:'gm',active:true,pages:[]};
 D['labs/jeddah/settings/main']={name:'معمل سمارت تك',codePrefix:'ST',labelSize:'58'};
D['labs/jeddah/settings/letterhead']={
  header:'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="90"><rect width="800" height="90" fill="%231f3a5f"/><text x="400" y="58" font-size="30" fill="white" text-anchor="middle">SMART LAB HEADER</text></svg>',
  footer:'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="60"><rect width="800" height="60" fill="%23e2e8f0"/><text x="400" y="40" font-size="22" fill="%23334155" text-anchor="middle">SMART LAB FOOTER</text></svg>'
};
})();
