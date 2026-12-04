// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
(function () {
  var t = localStorage.getItem('theme') || 'system'
  var dark = t === 'dark' || (t === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)
  if (dark) document.documentElement.classList.add('dark')
  // Astryx draws native controls from data-theme; without it a dark OS darkens them on a light page.
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
})()
