export function buildSandboxHtml({ html, css, js }) {
  const safe = `
<!doctype html>
<html>
<head>
<meta charset="utf-8"/>
<style>
html,body{margin:0;height:100%;overflow:auto;}
${css || ""}
</style>
</head>
<body>
${html || ""}

<script>
(function(){
  // Пересылка логов и ошибок
  function send(type, payload){
    parent.postMessage({ __fromSandbox: true, type, payload }, "*");
  }
  ["log","warn","error","info"].forEach(fn=>{
    const orig = console[fn];
    console[fn] = function(...args){ send("console", { level: fn, args }); orig.apply(console,args); };
  });
  window.addEventListener("error", function(e){
    send("error", { message: e.message, stack: e.error && e.error.stack });
  });
  window.addEventListener("unhandledrejection", function(e){
    send("error", { message: (e.reason && e.reason.message) || String(e.reason), stack: e.reason && e.reason.stack });
  });
})();
</script>

<script type="module">
try {
${js || ""}
// вывод для наглядности
console.log("✅ Script executed");
} catch(e) {
  console.error(e);
}
</script>
</body>
</html>`;
  return safe;
}
