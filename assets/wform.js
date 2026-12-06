(function(){var f=document.querySelector('.wform');if(!f)return;
var T={en:['Hello, I would like a free quote from NAME.','Name','Work needed','Preferred date','Postcode','Message'],fr:['Bonjour, je souhaite un devis gratuit de NAME.','Nom','Travaux','Date souhaitée','Code postal','Message'],ar:['مرحبًا، أريد عرض سعر مجانيًا من NAME.','الاسم','العمل المطلوب','التاريخ المفضل','الرمز البريدي','رسالة']};
f.addEventListener('submit',function(ev){ev.preventDefault();var l=document.documentElement.lang;var t=T[l]||T.en;
var v=function(i){var e=document.getElementById(i);return e?e.value.trim():''};
var lines=[t[0].replace('NAME',f.dataset.name)];
[['w-n',1],['w-e',2],['w-d',3],['w-g',4],['w-m',5]].forEach(function(p){if(v(p[0]))lines.push(t[p[1]]+': '+v(p[0]))});
window.open('sms:+'+f.dataset.wa+'?&body='+encodeURIComponent(lines.join('\n')),'_blank');});})();
