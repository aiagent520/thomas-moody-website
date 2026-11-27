/* Sidebar table of contents: open <details> targets on click, highlight current section. */
(function(){
  var toc = document.querySelector('.toc');
  if (!toc) return;
  var links = Array.prototype.slice.call(toc.querySelectorAll('a[href^="#"]'));
  var targets = links.map(function(a){
    return document.getElementById(a.getAttribute('href').slice(1));
  });

  function openIfDetails(el){
    if (el && el.tagName === 'DETAILS') el.open = true;
  }
  links.forEach(function(a){
    a.addEventListener('click', function(){
      openIfDetails(document.getElementById(a.getAttribute('href').slice(1)));
    });
  });
  if (location.hash) openIfDetails(document.getElementById(location.hash.slice(1)));

  function spy(){
    var current = null;
    for (var i = 0; i < targets.length; i++){
      var t = targets[i];
      if (t && t.getBoundingClientRect().top <= 100) current = t;
    }
    links.forEach(function(a, i){
      a.classList.toggle('on', targets[i] === current && current !== null);
    });
  }
  window.addEventListener('scroll', spy, {passive:true});
  spy();
})();
