/* SHAVASANA : catalogue (vrais produits, vrais prix de shavasanashop.com au 02/12/2026), fiche produit, filtre */
(function () {
  'use strict';
  var S = 'https://shavasanashop.com/';
  var H = 'Handmade from natural crystals. Hypoallergenic.';
  var P = [
    { c: 'bracelet', n: 'Bracelet against sadness with lapis lazuli', p: 24, i: '1100', u: 'bg-product-details-225.html', d: 'Lapis lazuli to help you move through sadness more lightly.', f: [H] },
    { c: 'bracelet', n: 'Open heart & love bracelet with rose quartz', p: 22, o: 24, i: '1043', u: 'grivna-za-otvoreno-sartse-i-liubov-s-rozov-kvartz.html', d: 'Rose quartz to grow love for yourself and for others.', f: [H] },
    { c: 'bracelet', n: 'Protection bracelet with tourmaline', p: 24, i: '820', u: 'grivna-za-zashtita-s-turmalin.html', d: 'An energy bracelet that brings protection and strength.', f: [H] },
    { c: 'bracelet', n: 'Money & business success bracelet with garnet', p: 24, i: '1052', u: 'grivna-za-pari-i-uspeh-v-biznesa-s-granat.html', d: 'Garnet to help you move past money worries.', f: [H] },
    { c: 'bracelet', n: 'Anti-stress bracelet with tiger’s eye', p: 22.5, o: 24, i: '1096', u: 'bg-product-details-223.html', d: 'For calm and focus in everyday life.', f: [H] },
    { c: 'bracelet', n: 'Self-esteem bracelet with amazonite', p: 24, i: '1108', u: 'bg-product-details-224.html', d: 'Amazonite for confidence and self-esteem.', f: [H] },
    { c: 'bracelet', n: 'Moonstone bracelet for making wishes come true', p: 24, i: '863', u: 'bg-product-details-174.html', d: 'The magical moonstone, for your wishes.', f: [H] },
    { c: 'bracelet', n: 'Delicate lapis lazuli bracelet for wisdom & intuition', p: 16, o: 18, i: '1054', u: 'nejna-grivna-s-lapis-lazuli-za-mudrost-i-intuiciya.html', d: 'Lapis lazuli, the stone of truth, to awaken inner wisdom, intuition and clear communication.', f: [H] },
    { c: 'bracelet', n: 'Cosmic Talisman', p: 42, i: '1151', u: 'kosmicheski-talisman.html', d: 'A personal bracelet with stones chosen from your natal chart, by date and time of birth, plus your personal astrological reading.', f: ['Made to order for you'] },
    { c: 'necklace', n: 'Lapis lazuli necklace for courage', p: 40, i: '1089', u: 'kolie-lapis-lazuli-za-smelost-i-kuraz.html', d: 'Deep blue faceted lapis lazuli with a silver lotus.', f: ['Length 40 cm + 5 cm silver extender', 'Silver lotus pendant, silver clasp', 'Faceted crystal 4 mm', 'Handmade, hypoallergenic'] },
    { c: 'necklace', n: 'Moonstone & pearl necklace for feminine energy', p: 40, i: '986', u: 'kolie-s-lunen-kamuk-za-jenska-energiya.html', d: 'Soft moonstone with a pearl pendant.', f: ['Length 40 cm + 5 cm silver extender', 'Pearl pendant, silver clasp', 'Faceted crystal 4 mm', 'Handmade, hypoallergenic'] },
    { c: 'necklace', n: 'Amethyst necklace for spiritual protection', p: 40, i: '979', u: 'kolie-s-ametist-za-duhovna-zashtita.html', d: 'Faceted amethyst for spiritual protection.', f: ['Length 40 cm + 5 cm silver extender', 'Silver clasp', 'Faceted crystal 4 mm', 'Handmade, hypoallergenic'] },
    { c: 'mala', n: 'Mala against fatigue', p: 49, i: '418', u: 'bg-product-details-72.html', d: 'A mala that fills you with strength and energy all day long. For you if you feel tired and drained.', f: ['Handmade meditation mala'] },
    { c: 'mala', n: 'Garnet mala for success at work', p: 61, i: '961', u: 'mala-granat-za-uspeh-v-rabotata.html', d: 'Garnet for health, confidence, loyalty and success in business.', f: ['Handmade meditation mala'] },
    { c: 'bowl', n: 'Full Moon singing bowl, 16 cm', p: 110, i: '763', u: 'peeshta-kupa-full-moon.html', d: 'Tibetan singing bowl with a wooden striker, handmade in Nepal.', f: ['Weight 500 g', 'Striker included', 'Handmade in Nepal'] },
    { c: 'bowl', n: 'Huge Tibetan singing bowl, 30 cm', p: 246, i: '645', u: 'tibetska-peeshta-kupa-ogromna.html', d: 'Hand-hammered Nadayaga singing bowl from Nepal.', f: ['Diameter 29–30 cm', 'Weight about 2,450 g', 'Striker included'] }
  ];
  var CAT = { bracelet: 'Energy bracelet', necklace: 'Crystal necklace', mala: 'Meditation mala', bowl: 'Singing bowl' };
  function eur(v) { return '€' + (v % 1 ? v.toFixed(2) : v); }
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  var grid = document.getElementById('grid');
  grid.innerHTML = P.map(function (x, k) {
    return '<button class="item" data-c="' + x.c + '" data-k="' + k + '">' +
      '<span class="item-ph"><img src="img/' + x.i + '.jpg" alt="' + esc(x.n) + '" loading="lazy"></span>' +
      '<span class="item-cat">' + CAT[x.c] + '</span>' +
      '<span class="item-name">' + esc(x.n) + '</span>' +
      '<span class="item-price">' + (x.o ? '<s>' + eur(x.o) + '</s> ' : '') + eur(x.p) + '</span></button>';
  }).join('');

  [].forEach.call(document.querySelectorAll('.tabs button'), function (b) {
    b.addEventListener('click', function () {
      [].forEach.call(document.querySelectorAll('.tabs button'), function (o) { o.setAttribute('aria-selected', o === b ? 'true' : 'false'); });
      var f = b.dataset.f;
      [].forEach.call(grid.children, function (it) { it.hidden = !(f === 'all' || it.dataset.c === f); });
    });
  });

  var sheet = document.getElementById('sheet');
  grid.addEventListener('click', function (e) {
    var it = e.target.closest('.item'); if (!it) return;
    var x = P[+it.dataset.k];
    document.getElementById('sh-img').src = 'img/' + x.i + '.jpg';
    document.getElementById('sh-img').alt = x.n;
    document.getElementById('sh-cat').textContent = CAT[x.c];
    document.getElementById('sh-name').textContent = x.n;
    document.getElementById('sh-price').innerHTML = (x.o ? '<s>' + eur(x.o) + '</s> ' : '') + eur(x.p);
    document.getElementById('sh-desc').textContent = x.d;
    document.getElementById('sh-facts').innerHTML = x.f.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');
    document.getElementById('sh-buy').href = S + x.u;
    if (sheet.showModal) sheet.showModal(); else sheet.setAttribute('open', '');
  });
  document.getElementById('sheet-x').addEventListener('click', function () { sheet.close ? sheet.close() : sheet.removeAttribute('open'); });
  sheet.addEventListener('click', function (e) { if (e.target === sheet) sheet.close(); });
})();
