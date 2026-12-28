// The one setting for the WEB4 address. Only our own live sites use the live address they pass in;
// dev.* hosts use dev, and every other copy calls itself unless OASIS_WEB4_SETTING is set here.
window.OASIS_WEB4_SETTING = window.OASIS_WEB4_SETTING || '';
window.oasisWeb4 = function (live) {
  if (window.OASIS_WEB4_SETTING) return window.OASIS_WEB4_SETTING.replace(/\/+$/, '');
  var host = window.location.hostname.toLowerCase();
  if (/^(www\.)?oasisweb4\.(com|one)$/.test(host) || host === 'oasisweb4com.vercel.app') return live;
  return /^dev\./.test(host) ? 'https://dev.api.web4.oasisomniverse.one' : window.location.origin;
};
