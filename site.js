(function(){
var b=document.querySelector('.menu'),n=document.getElementById('nav');
b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
n.addEventListener('click',function(e){if(e.target.tagName==='A'){n.classList.remove('open');b.setAttribute('aria-expanded','false')}});
document.querySelectorAll('.filter button').forEach(function(btn){btn.addEventListener('click',function(){
 document.querySelectorAll('.filter button').forEach(function(x){x.setAttribute('aria-pressed',x===btn)});
 var f=btn.dataset.f;document.querySelectorAll('.card').forEach(function(c){c.hidden=!(f==='all'||c.dataset.type===f)})})});
// Enquiry form: sends through Web3Forms to John's Gmail. Paste the access key below.
if(document.getElementById('enq')){var KEY='bc404f40-ce0f-4e44-b717-8261d3fe5e23',fm=document.getElementById('enq'),st=document.getElementById('enq-status');
fm.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(fm);
 if(d.get('botcheck'))return;
 if(KEY.indexOf('PASTE')===0){st.textContent='The form is not connected yet. Please call 250 469 1957 or email riverviewconstruction.john@gmail.com.';return}
 d.append('access_key',KEY);d.append('subject','Website enquiry from '+d.get('name'));d.append('from_name','Riverview website');
 var b=fm.querySelector('button[type=submit]');b.disabled=true;st.textContent='Sending...';
 fetch('https://api.web3forms.com/submit',{method:'POST',body:d}).then(function(r){return r.json()}).then(function(j){
  if(j.success){fm.reset();st.textContent='Thanks! Your enquiry has been sent. John will be in touch soon.'}else{throw 0}
 }).catch(function(){st.textContent='Sorry, something went wrong. Please call 250 469 1957 or email riverviewconstruction.john@gmail.com.'}).finally(function(){b.disabled=false})});}
var lb=document.getElementById('lb');
if(lb){var shots=[].slice.call(document.querySelectorAll('.pgal button')),cur=0,li=lb.querySelector('img'),lc=lb.querySelector('figcaption');
 function show(i){cur=(i+shots.length)%shots.length;var im=shots[cur].querySelector('img');li.src=im.src;li.alt=im.alt;lc.textContent=(cur+1)+' of '+shots.length}
 shots.forEach(function(s,i){s.addEventListener('click',function(){show(i);if(lb.showModal)lb.showModal();else lb.setAttribute('open','')})});
 lb.querySelector('.x').addEventListener('click',function(){lb.close()});
 lb.querySelector('.pv').addEventListener('click',function(){show(cur-1)});
 lb.querySelector('.nx').addEventListener('click',function(){show(cur+1)});
 lb.addEventListener('click',function(e){if(e.target===lb||e.target.tagName==='FIGURE')lb.close()});
 document.addEventListener('keydown',function(e){if(!lb.open)return;if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});}
})();
