// يفتح الإعلان داخل التطبيق؛ وإن لم يكن مثبتاً يعود إلى صفحة لُقيا
(function () {
  var id = new URLSearchParams(location.search).get('id') || '';
  if (!/^[0-9a-f-]{36}$/i.test(id)) return;
  var home = new URL('./', location.href).href;
  var android = /android/i.test(navigator.userAgent);
  var link = android
    ? 'intent://ad/' + id + '#Intent;scheme=luqya;package=luqya.com.om;S.browser_fallback_url=' + encodeURIComponent(home) + ';end'
    : 'luqya://ad/' + id;
  document.getElementById('open').href = link;
})();
