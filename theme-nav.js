(function(){
  'use strict';

  var themeBtn = document.getElementById('theme-toggle');

  function syncThemeButton(){
    if(!themeBtn) return;
    var isLight = document.documentElement.getAttribute('data-theme') === 'light';
    var label = isLight ? themeBtn.getAttribute('data-label-dark') : themeBtn.getAttribute('data-label-light');
    if(label) themeBtn.setAttribute('aria-label', label);
  }

  syncThemeButton();

  if(themeBtn){
    themeBtn.addEventListener('click', function(){
      var current = document.documentElement.getAttribute('data-theme');
      var next = current === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      try{ localStorage.setItem('sagenya-theme', next); }catch(e){}
      syncThemeButton();
    });
  }

  var disclosures = document.querySelectorAll('.nav-disclosure');

  disclosures.forEach(function(details){
    var summary = details.querySelector('summary');

    details.addEventListener('toggle', function(){
      if(summary) summary.setAttribute('aria-expanded', details.open ? 'true' : 'false');
    });

    var nav = details.querySelector('.site-nav');
    if(nav){
      nav.querySelectorAll('a').forEach(function(link){
        link.addEventListener('click', function(){
          details.open = false;
        });
      });
    }
  });

  document.addEventListener('click', function(e){
    disclosures.forEach(function(details){
      if(details.open && !details.contains(e.target)){
        details.open = false;
      }
    });
  });

  document.addEventListener('keydown', function(e){
    if(e.key !== 'Escape') return;
    disclosures.forEach(function(details){
      if(details.open){
        details.open = false;
        var summary = details.querySelector('summary');
        if(summary) summary.focus();
      }
    });
  });

  if(window.matchMedia){
    var desktopQuery = window.matchMedia('(min-width:1024px)');
    var closeAllOnDesktop = function(e){
      if(!e.matches) return;
      disclosures.forEach(function(details){ details.open = false; });
    };
    if(desktopQuery.addEventListener) desktopQuery.addEventListener('change', closeAllOnDesktop);
    else if(desktopQuery.addListener) desktopQuery.addListener(closeAllOnDesktop);
  }
})();
