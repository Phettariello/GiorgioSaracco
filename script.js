// Email assembled at runtime to reduce scraping
(function(){
  var u='saracco249', d='gmail.com';
  var m=document.getElementById('mail');
  if(m){m.href='mailto:'+u+'@'+d;}
  var y=document.getElementById('year'); if(y) y.textContent=new Date().getFullYear();
  var els=document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return;}
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});
  },{threshold:.12});
  els.forEach(function(e){io.observe(e)});
})();
