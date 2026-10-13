// Fills in GitHub star counts on publication entries.
(function () {
  var TTL = 6 * 60 * 60 * 1000;

  function cached(key) {
    try {
      var v = JSON.parse(localStorage.getItem(key));
      if (v && Date.now() - v.t < TTL) return v.d;
    } catch (e) {}
    return null;
  }

  function store(key, d) {
    try { localStorage.setItem(key, JSON.stringify({ t: Date.now(), d: d })); } catch (e) {}
  }

  function show(el, html) {
    el.innerHTML = html;
    el.hidden = false;
  }

  function fillStars(repo, n) {
    document.querySelectorAll('.pub-stars[data-repo="' + repo + '"]').forEach(function (el) {
      if (typeof n === 'number') show(el, '<i class="fas fa-star" aria-hidden="true"></i>' + n);
    });
  }

  var repos = [];
  document.querySelectorAll('.pub-stars[data-repo]').forEach(function (el) {
    if (repos.indexOf(el.dataset.repo) < 0) repos.push(el.dataset.repo);
  });
  repos.forEach(function (repo) {
    var skey = 'pubstats:stars:' + repo;
    var s = cached(skey);
    if (s !== null) return fillStars(repo, s);
    fetch('https://api.github.com/repos/' + repo)
      .then(function (r) { if (!r.ok) throw r.status; return r.json(); })
      .then(function (d) { store(skey, d.stargazers_count); fillStars(repo, d.stargazers_count); })
      .catch(function () {});
  });
})();
