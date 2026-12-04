// Pendo analytics for this portfolio site.
// Visitors are anonymous: each browser gets a random ID stored on that device,
// so Pendo can count unique visitors without collecting names or emails.
(function (apiKey) {
  (function (p, e, n, d, o) {
    var v, w, x, y, z; o = p[d] = p[d] || {}; o._q = o._q || [];
    v = ['initialize', 'identify', 'updateOptions', 'pageLoad', 'track', 'trackAgent'];
    for (w = 0, x = v.length; w < x; ++w) (function (m) {
      o[m] = o[m] || function () { o._q[m === v[0] ? 'unshift' : 'push']([m].concat([].slice.call(arguments, 0))); };
    })(v[w]);
    y = e.createElement(n); y.async = !0; y.src = 'https://cdn.pendo.io/agent/static/' + apiKey + '/pendo.js';
    z = e.getElementsByTagName(n)[0]; z.parentNode.insertBefore(y, z);
  })(window, document, 'script', 'pendo');

  var visitorId;
  try {
    visitorId = localStorage.getItem('portfolioVisitorId');
    if (!visitorId) {
      visitorId = 'visitor-' + Math.random().toString(36).slice(2, 12);
      localStorage.setItem('portfolioVisitorId', visitorId);
    }
  } catch (err) {
    visitorId = 'visitor-' + Math.random().toString(36).slice(2, 12);
  }

  pendo.initialize({
    visitor: { id: visitorId },
    account: { id: 'portfolio-site' }
  });
})('fe72508f-99fe-4bd0-a910-c8b0d5a2e597');
