// PŘEPÍNAČ WEBU: napiš 1 nebo 2
// 0 = buldozer, 1 = normální web, 2 = Awards of the Year
var REZIM = 1;

(function () {
  var uvod = !/\/(blog|status|edu|agro|posadka|awards)(\.html)?$/.test(location.pathname);
  if (REZIM == 2) location.replace("awards.html");
  else if (REZIM == 1 && uvod) location.replace("blog.html");
})();
