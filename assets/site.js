(function(){
  var b = document.getElementById('to-top');
  if (b) {
    var t = function(){ b.classList.toggle('show', window.scrollY > 600); };
    window.addEventListener('scroll', t, {passive: true}); t();
    b.addEventListener('click', function(){ window.scrollTo({top: 0, behavior: 'smooth'}); });
  }
  var f = document.querySelector('form.contact-form');
  if (f && window.fetch && window.FormData) {
    f.addEventListener('submit', function(e){
      e.preventDefault();
      var btn = f.querySelector('button[type=submit]');
      var msg = document.getElementById('form-status');
      var label = btn.textContent;
      btn.disabled = true; btn.textContent = 'Sending…';
      fetch(f.action, {method: 'POST', body: new FormData(f), headers: {'Accept': 'application/json'}})
        .then(function(r){
          if (!r.ok) throw new Error('send failed');
          f.reset();
          msg.className = 'form-status ok';
          msg.textContent = 'Thank you! We received your message and will be in touch soon.';
        })
        .catch(function(){
          msg.className = 'form-status err';
          msg.innerHTML = 'Something went wrong. Please try again, or email us at <a href="mailto:hello@thrufin.com">hello@thrufin.com</a>.';
        })
        .then(function(){ btn.disabled = false; btn.textContent = label; msg.focus(); });
    });
  }
})();
