// Mobile nav toggle
(function () {
  var toggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('main-nav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', function () {
    nav.classList.toggle('open');
  });
  nav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { nav.classList.remove('open'); });
  });
})();

// Shared footer, injected on every page
(function () {
  var footer = document.getElementById('site-footer');
  if (!footer) return;
  footer.innerHTML = [
    '<div class="wrap">',
    '  <img src="assets/logo-wolf.webp" alt="Elazion" style="height:48px;margin:0 auto 20px;">',
    '  <p class="brand-name">Elazion</p>',
    '  <blockquote>&ldquo;To practice any art, no matter how well or badly, is a way to make your soul grow. So do it.&rdquo;</blockquote>',
    '  <p class="quote-attr">&mdash; Kurt Vonnegut</p>',
    '  <div class="footer-streaming">',
    '    <a href="https://music.apple.com/ca/artist/elazion/1092937068" target="_blank" rel="noopener">Apple Music</a>',
    '    <a href="https://open.spotify.com/artist/5zjGP0tRonShOFS1uYZ9hL" target="_blank" rel="noopener">Spotify</a>',
    '    <a href="https://soundcloud.com/elazionmusic" target="_blank" rel="noopener">SoundCloud</a>',
    '  </div>',
    '  <div class="footer-socials">',
    '    <a href="http://instagram.com/elazionmusic" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.2c3.2 0 3.6 0 4.8.07 1.2.05 2 .25 2.5.42.6.24 1 .53 1.5 1 .47.47.76.9 1 1.5.17.5.37 1.3.42 2.5.06 1.2.07 1.6.07 4.8s0 3.6-.07 4.8c-.05 1.2-.25 2-.42 2.5-.24.6-.53 1-1 1.5-.47.47-.9.76-1.5 1-.5.17-1.3.37-2.5.42-1.2.06-1.6.07-4.8.07s-3.6 0-4.8-.07c-1.2-.05-2-.25-2.5-.42-.6-.24-1-.53-1.5-1-.47-.47-.76-.9-1-1.5-.17-.5-.37-1.3-.42-2.5C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.8c.05-1.2.25-2 .42-2.5.24-.6.53-1 1-1.5.47-.47.9-.76 1.5-1 .5-.17 1.3-.37 2.5-.42C8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.15 0-3.52 0-4.76.07-1 .04-1.5.2-1.86.34-.47.18-.8.4-1.15.75-.35.35-.57.68-.75 1.15-.14.36-.3.86-.34 1.86C3.07 9.36 3.07 9.72 3.07 12s0 2.64.07 3.83c.04 1 .2 1.5.34 1.86.18.47.4.8.75 1.15.35.35.68.57 1.15.75.36.14.86.3 1.86.34C8.48 19.93 8.85 19.93 12 19.93s3.52 0 4.76-.07c1-.04 1.5-.2 1.86-.34.47-.18.8-.4 1.15-.75.35-.35.57-.68.75-1.15.14-.36.3-.86.34-1.86.07-1.19.07-1.55.07-3.83s0-2.64-.07-3.83c-.04-1-.2-1.5-.34-1.86a3.1 3.1 0 0 0-.75-1.15 3.1 3.1 0 0 0-1.15-.75c-.36-.14-.86-.3-1.86-.34C15.52 4 15.15 4 12 4zm0 3.55A4.45 4.45 0 1 1 12 16.45 4.45 4.45 0 0 1 12 7.55zm0 1.8a2.65 2.65 0 1 0 0 5.3 2.65 2.65 0 0 0 0-5.3zm4.63-2a1.04 1.04 0 1 1 0 2.08 1.04 1.04 0 0 1 0-2.08z"/></svg></a>',
    '    <a href="http://facebook.com/elazionmusic" target="_blank" rel="noopener" aria-label="Facebook"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-7.9h2.66l.4-3.09h-3.06V8.04c0-.9.25-1.5 1.53-1.5h1.64V3.77C15.8 3.6 14.9 3.5 13.9 3.5c-2.4 0-4.05 1.47-4.05 4.17v2.34H7.18v3.09h2.67V21h3.65z"/></svg></a>',
    '    <a href="http://twitter.com/elazionmusic" target="_blank" rel="noopener" aria-label="Twitter"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 5.9c-.7.32-1.46.53-2.25.63a3.93 3.93 0 0 0 1.72-2.17c-.76.45-1.6.78-2.5.96A3.9 3.9 0 0 0 12.1 8.1c0 .31.03.6.1.89-3.24-.16-6.12-1.72-8.05-4.08a3.9 3.9 0 0 0-.53 1.96c0 1.35.69 2.55 1.73 3.24a3.9 3.9 0 0 1-1.77-.49v.05c0 1.89 1.34 3.46 3.13 3.82-.33.09-.67.14-1.03.14-.25 0-.5-.02-.74-.07a3.9 3.9 0 0 0 3.65 2.72A7.84 7.84 0 0 1 2 18.4a11.06 11.06 0 0 0 6 1.76c7.2 0 11.14-5.97 11.14-11.14 0-.17 0-.34-.01-.5A7.9 7.9 0 0 0 22 5.9z"/></svg></a>',
    '    <a href="https://www.tiktok.com/@elazionmusic" target="_blank" rel="noopener" aria-label="TikTok"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 3c.28 2.3 1.6 3.7 3.9 3.9v2.6c-1.36.1-2.55-.32-3.9-1.1v6.5c0 4.9-5.3 8.1-9.6 5.5-2.8-1.7-3.7-5.5-1.9-8.3 1.3-2 3.6-3 5.9-2.6v2.7c-.9-.28-1.9-.14-2.6.4-1.05.8-1.3 2.3-.55 3.4.8 1.15 2.4 1.4 3.55.5.75-.6 1.1-1.5 1.1-2.5V3h3.06z"/></svg></a>',
    '  </div>',
    '  <div class="footer-contact">',
    '    <p class="contact-row">Bookings &amp; general: <a href="mailto:elazionmusic@gmail.com">elazionmusic@gmail.com</a></p>',
    '    <p class="contact-row">Promos: <a href="mailto:elazionpromo@gmail.com">elazionpromo@gmail.com</a></p>',
    '  </div>',
    '</div>'
  ].join('');
})();

// Music catalog data + render
var CATALOG = [
  { title: "Elazion – Wanna Be Where You Are", img: "40-wanna-be-where-you-are.jpg", url: "https://open.spotify.com/track/7sQygx0voDs9WaPQpAWvoG?si=d42f3d573ffd4b2e" },
  { title: "Pineo & Loeb x Elazion x Britt – Too Close", img: "39-too-close.jpg", url: "https://open.spotify.com/track/5aDN20tPitRA5rycfZpdMz?si=ed84af53d9974849" },
  { title: "Elazion & Maui Sam – Nothing Back", img: "38-nothing-back.jpg", url: "https://open.spotify.com/track/3Yz3cund1Nsw3KE1D0ZnBP?si=6311c72f2d734686" },
  { title: "Elazion – Sanctuary", img: "35-sanctuary", url: "https://enormousvision.lnk.to/Sanctuary" },
  { title: "Elazion & Zextone – Even", img: "36-even", url: "https://open.spotify.com/track/1tOnsOtPQpr9QxKpsSH2Vz" },
  { title: "Elazion, Roamy & Okafuwa – Bad Influence", img: "37-bad-influence", url: "https://vyd.co/ElazionRoamyOkafuwa_BadInfluence" },
  { title: "Elazion & Maui Sam – Feel the Pressure", img: "01-feel-the-pressure", url: "https://ffm.to/feel-the-pressure" },
  { title: "Elazion – Falling For You Again", img: "02-falling-for-you-again", url: "https://sirupmusic.lnk.to/FallingForYouAgain" },
  { title: "Elazion – Oh My Love", img: "03-oh-my-love", url: "https://enormouschills.lnk.to/OhMyLove" },
  { title: "Elazion & Mr Duck – Oxygen ft. Erwin Kintop", img: "04-oxygen", url: "https://oxygen.eventlink.to/1" },
  { title: "Elazion & Okafuwa – Open Sky", img: "05-open-sky", url: "https://gameroom.lnk.to/opensky" },
  { title: "Jay Bird & Elazion ft. Okafuwa – Call On Me", img: "06-call-on-me", url: "https://gameroom.complete.me/callonme" },
  { title: "Elazion & George Sunday – One Step Closer", img: "07-one-step-closer", url: "https://gameroom.complete.me/onestepcloser" },
  { title: "Tanae – Higher (Elazion Remix)", img: "08-higher-remix", url: "https://unitedmasters.com/m/62a9d7aa5086673b7cefc555" },
  { title: "Maui Sam & Elazion – More Than Paradise", img: "09-more-than-paradise", url: "https://open.spotify.com/track/43M4lXjxNuHJfiz81XMmGq?si=917ab6ad1ab14afe" },
  { title: "Foldes & Elazion – Good With the Bad", img: "10-good-with-the-bad", url: "https://open.spotify.com/track/5U2SHRyDdAKun1GeeHUtQe?si=70d579e817384321" },
  { title: "Maui Sam & Elazion – Leave This Place", img: "11-leave-this-place", url: "https://found.ee/elazionmauisam_leavethisplace" },
  { title: "Elazion & Brent Betit – Sugar We're Going Down", img: "12-sugar-were-going-down", url: "https://open.spotify.com/track/5xAcDIpJtRwF9n225KFAKA?si=2ce311d1d49f4ab0" },
  { title: "Elazion & Brent Betit – Overdose", img: "13-overdose", url: "https://open.spotify.com/track/2Ig9j0LrB5eYmX0HWEer9S?si=093510eeb9134d51" },
  { title: "Nicholas Jay, Elazion & Dread MC – Silent", img: "14-silent", url: "https://open.spotify.com/track/1ECRwp7Q36ZgY35c6E96wh?si=bf09a97b368e4267" },
  { title: "Elazion – Lost EP", img: "15-lost-ep", url: "https://ffm.to/elazion-lost" },
  { title: "Elazion – Strong Enough", img: "16-strong-enough", url: "https://open.spotify.com/track/2hjnAc8RZXgU4pKdr5hWWy?si=58028c4907e74827" },
  { title: "Elazion – Wild and Free", img: "17-wild-and-free", url: "https://open.spotify.com/track/1VMe7ExNsISy142X2fqkeW?si=8095f4585e7d46e0" },
  { title: "Elazion – Feel It Tonight", img: "18-feel-it-tonight", url: "https://open.spotify.com/track/2g8xP4GfDChpe09hXPtr30?si=29f9fd48444d4c82" },
  { title: "Elazion – Wicked Game", img: "19-wicked-game", url: "https://fanlink.to/Elazion-wicked-game" },
  { title: "Elazion – Power", img: "20-power", url: "https://westwood.fanlink.to/xsvol4" },
  { title: "Elazion – I Surrender", img: "21-i-surrender", url: "https://open.spotify.com/track/2kpPvQFZgndo8C0z8utHLP" },
  { title: "Elazion – A Little Deeper", img: "22-a-little-deeper", url: "https://open.spotify.com/track/0CASNxbulLn64z2fmhj47W" },
  { title: "Elazion – Wait For You", img: "23-wait-for-you", url: "https://soundcloud.com/phunkjunkmusicgroup/elazion-wait-for-you-original" },
  { title: "Love Inc – Broken Bones (Elazion Remix)", img: "24-broken-bones", url: "https://soundcloud.com/elazionmusic/broken-bones" },
  { title: "Elazion ft. Eileen Jaime – You and I", img: "25-you-and-i", url: "https://fanlink.to/elazion-you-and-i" },
  { title: "Elazion – All I Want", img: "26-all-i-want", url: "https://smarturl.it/3b2e29" },
  { title: "Marina and the Diamonds – Immortal (Elazion Remix)", img: "27-immortal-remix", url: "https://soundcloud.com/elazionmusic/immortal-remix" },
  { title: "Elazion – Departure", img: "28-departure", url: "https://smarturl.it/kybpr3" },
  { title: "Zhu – Faded (Elazion Remix)", img: "29-faded-remix", url: "https://soundcloud.com/elazionmusic/faded-remix" },
  { title: "Virtual Self – Ghost Voices (Elazion Remix)", img: "30-ghost-voices", url: "https://soundcloud.com/elazionmusic/ghost-voices" },
  { title: "Elazion – Voyager", img: "31-voyager", url: "https://smarturl.it/jkq1nb" },
  { title: "Elazion – Something About You", img: "32-something-about-you", url: "https://soundcloud.com/elazionmusic/something-about-you" },
  { title: "aThousandKings & Elazion – Prophecy", img: "33-prophecy", url: "https://soundcloud.com/athousandkings/athousandkings-x-elazion-prophecy" },
  { title: "Elazion – All Eyes On Me", img: "34-all-eyes-on-me", url: "https://hyperurl.co/13xgmo" }
];

(function () {
  var grid = document.getElementById('catalog-grid');
  if (!grid) return;
  var html = CATALOG.map(function (track) {
    var file = track.img.indexOf('.') > -1 ? track.img : track.img + '.webp';
    return '<a class="catalog-item" href="' + track.url + '" target="_blank" rel="noopener">' +
      '<img src="assets/catalog/' + file + '" alt="' + track.title + '" loading="lazy">' +
      '<span class="catalog-caption">' + track.title + '</span>' +
      '</a>';
  }).join('');
  grid.innerHTML = html;
})();
