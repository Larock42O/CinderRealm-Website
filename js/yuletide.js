/* Yuletide decor for cinderrealm.com — falling snow + a string of glowing
   Christmas lights along the top of every page. Seasonal: it only activates
   December 1 through January 1 and removes itself on January 2, matching the
   in-game winter flag. The script tags come out in the January tidy-up. */
(function () {
  var now = new Date();
  var m = now.getMonth(), d = now.getDate();
  var active = (m === 11 && d >= 1) || (m === 0 && d < 2);
  if (!active) return;

  var css = ''
    + '.yule-lights{position:fixed;top:0;left:0;right:0;height:26px;z-index:9998;pointer-events:none;'
    + 'display:flex;justify-content:space-around;align-items:flex-start;overflow:visible}'
    + '.yule-lights:before{content:"";position:absolute;top:0;left:0;right:0;height:2px;background:#1c1410;opacity:.85}'
    + '.yule-bulb{display:flex;flex-direction:column;align-items:center}'
    + '.yule-drop{width:2px;background:#1c1410;opacity:.85}'
    + '.yule-dot{width:9px;height:12px;border-radius:50% 50% 50% 50%/58% 58% 42% 42%;animation:yuleTwinkle 1.6s ease-in-out infinite alternate}'
    + '@keyframes yuleTwinkle{from{filter:brightness(.82)}to{filter:brightness(1.3)}}'
    + '.yule-snow{position:fixed;inset:0;z-index:9997;pointer-events:none;overflow:hidden}'
    + '.yule-flake{position:absolute;top:-4vh;color:#fff;border-radius:50%;background:#fff;opacity:.85;'
    + 'animation-name:yuleFall;animation-timing-function:linear;animation-iteration-count:infinite}'
    + '@keyframes yuleFall{to{transform:translate3d(3vw,108vh,0)}}'
    + '@media (prefers-reduced-motion: reduce){.yule-snow{display:none}.yule-dot{animation:none}}';
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  /* The light string: bulbs hang on drops of varying length, each glowing its own colour. */
  var colours = [
    ['#ff4747', 'rgba(255,60,60,.95)'],
    ['#ffd23e', 'rgba(255,205,60,.95)'],
    ['#43e06a', 'rgba(60,230,110,.95)'],
    ['#4da6ff', 'rgba(80,160,255,.95)'],
    ['#ff7ad9', 'rgba(255,120,215,.95)']
  ];
  var strip = document.createElement('div');
  strip.className = 'yule-lights';
  var count = Math.max(14, Math.floor(window.innerWidth / 64));
  var html = '';
  for (var i = 0; i < count; i++) {
    var c = colours[i % colours.length];
    var drop = 4 + ((i * 7) % 9);
    html += '<span class="yule-bulb"><span class="yule-drop" style="height:' + drop + 'px"></span>'
      + '<span class="yule-dot" style="background:' + c[0] + ';box-shadow:0 0 10px 3px ' + c[1]
      + ';animation-delay:' + (i % 5) * 0.33 + 's"></span></span>';
  }
  strip.innerHTML = html;
  document.body.appendChild(strip);

  /* Santa hat on the logo's C — Jacob's hat art, placed to his approved
     mockup (back half of the C, raised, tipped back). Recomputed on resize. */
  function placeHats() {
    var logos = document.querySelectorAll('img[src*="logo.png"]');
    logos.forEach(function (img) {
      var parent = img.parentElement;
      if (!parent) return;
      if (getComputedStyle(parent).position === 'static') parent.style.position = 'relative';
      var hat = parent.querySelector('.yule-hat');
      if (!hat) {
        hat = document.createElement('img');
        hat.className = 'yule-hat';
        hat.src = 'img/santa-hat.png?v=1';
        hat.alt = '';
        hat.style.cssText = 'position:absolute;pointer-events:none;z-index:5;transform:rotate(-14deg)';
        parent.appendChild(hat);
      }
      var w = img.offsetWidth, h = img.offsetHeight;
      var hatW = w * 0.211, hatH = hatW * 0.608;
      hat.style.width = hatW + 'px';
      hat.style.height = hatH + 'px';
      hat.style.left = (img.offsetLeft + w * 0.054 - hatW / 2) + 'px';
      hat.style.top = (img.offsetTop + h * 0.048 - hatH / 2) + 'px';
    });
  }
  if (document.readyState === 'complete') placeHats();
  else window.addEventListener('load', placeHats);
  var yuleResize;
  window.addEventListener('resize', function () { clearTimeout(yuleResize); yuleResize = setTimeout(placeHats, 150); });

  /* Falling snow. */
  if (!window.matchMedia || !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var snow = document.createElement('div');
    snow.className = 'yule-snow';
    var flakes = '';
    for (var j = 0; j < 55; j++) {
      var size = 2 + (j % 4);
      flakes += '<span class="yule-flake" style="left:' + ((j * 37) % 100) + 'vw;width:' + size + 'px;height:' + size
        + 'px;opacity:' + (0.35 + (j % 5) * 0.13) + ';animation-duration:' + (7 + (j % 6) * 2.3)
        + 's;animation-delay:-' + ((j * 1.7) % 11) + 's"></span>';
    }
    snow.innerHTML = flakes;
    document.body.appendChild(snow);
  }
})();
