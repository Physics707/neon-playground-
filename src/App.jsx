import { useCallback, useEffect, useMemo, useState } from "react";
import Toolbar from "./components/Toolbar.jsx";
import Editor from "./components/Editor.jsx";
import PreviewPane from "./components/PreviewPane.jsx";
import ConsolePane from "./components/ConsolePane.jsx";
import { buildSandboxHtml } from "./utils/sandbox.js";

const DEFAULTS = {
  html: `<!-- HTML -->
<h1>Physics Teacher Kungozin Daulet ✨</h1>
<p>Измени код и нажми <b>Run</b>.</p>`,
  css: `/* CSS */
body { font-family: system-ui, ui-sans-serif; padding: 16px;  color: white;}
h1 { color: #22d3ee; text-shadow: 0 0 18px #22d3ee90; }`,
     
  js: `// JavaScript
const el = document.createElement('div');
el.textContent = 'JS подключен!';
el.style.marginTop = '8px';
document.body.appendChild(el);
console.log('JS работает');`,
};

const STORAGE_KEY = "neon-playground-v1";

export default function App() {
  const [html, setHtml] = useState(DEFAULTS.html);
  const [css, setCss] = useState(DEFAULTS.css);
  const [js, setJs] = useState(DEFAULTS.js);
  const [compiled, setCompiled] = useState("");
  const [logs, setLogs] = useState([]);

  // Восстановление
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const data = JSON.parse(raw);
        setHtml(data.html ?? DEFAULTS.html);
        setCss(data.css ?? DEFAULTS.css);
        setJs(data.js ?? DEFAULTS.js);
      } catch {}
    }
  }, []);

  // Автосохранение
  useEffect(() => {
    const toSave = JSON.stringify({ html, css, js });
    localStorage.setItem(STORAGE_KEY, toSave);
  }, [html, css, js]);

  // Приём сообщений из iframe
  useEffect(() => {
    const handler = (e) => {
      if (!e.data || !e.data.__fromSandbox) return;
      if (e.data.type === "console") {
        const { level, args } = e.data.payload;
        setLogs((prev) => [
          ...prev,
          { level, text: args.map(stringify).join(" ") },
        ]);
      } else if (e.data.type === "error") {
        const { message, stack } = e.data.payload;
        setLogs((prev) => [
          ...prev,
          { level: "error", text: `${message}\n${stack || ""}`.trim() },
        ]);
      }
    };
    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, []);

  const run = useCallback(() => {
    setLogs([]);
    const doc = buildSandboxHtml({ html, css, js });
    setCompiled(doc);
  }, [html, css, js]);

  const clearAll = () => {
    setHtml("");
    setCss("");
    setJs("");
    setLogs([]);
    setCompiled("");
  };

  const reset = () => {
    setHtml(DEFAULTS.html);
    setCss(DEFAULTS.css);
    setJs(DEFAULTS.js);
    setLogs([]);
    setCompiled("");
  };

  // Упрощённый форматтер через prettier (опционально, не обязателен)
  const format = async () => {
    try {
      const prettier = await import("prettier/standalone");
      const htmlParser = await import("prettier/plugins/html");
      const babel = await import("prettier/plugins/babel");
      const estree = await import("prettier/plugins/estree");
      const postcss = await import("prettier/plugins/postcss");

      const f = (code, parser, plugins) =>
        prettier.format(code, { parser, plugins: [htmlParser, babel, estree, postcss, ...plugins] });

      setHtml((v) => f(v, "html", []));
      setCss((v) => f(v, "css", []));
      setJs((v) => f(v, "babel", []));
    } catch (e) {
      setLogs((prev) => [...prev, { level: "warn", text: "Format: " + e.message }]);
    }
  };

  const share = async () => {
    const payload = btoa(unescape(encodeURIComponent(JSON.stringify({ html, css, js }))));
    const url = `${location.origin}${location.pathname}#${payload}`;
    await navigator.clipboard.writeText(url);
    setLogs((p) => [...p, { level: "info", text: "Ссылка скопирована в буфер." }]);
  };

  // Поддержка открытия по ссылке (#base64)
  useEffect(() => {
    if (location.hash.length > 1) {
      try {
        const raw = decodeURIComponent(escape(atob(location.hash.substring(1))));
        const obj = JSON.parse(raw);
        setHtml(obj.html ?? "");
        setCss(obj.css ?? "");
        setJs(obj.js ?? "");
      } catch {}
    }
  }, []);

  const compiledDoc = useMemo(() => compiled, [compiled]);

  return (
    <div className="min-h-screen text-white bg-gradient-to-b from-base to-[#07101f]">
      <Toolbar
        onRun={run}
        onFormat={format}
        onClear={clearAll}
        onReset={reset}
        onShare={share}
      />

      <div className="grid lg:grid-cols-2 gap-3 p-3">
        {/* Левая колонка — редакторы */}
        <div className="flex flex-col gap-3">
          <Editor
            label="HTML"
            value={html}
            setValue={setHtml}
            placeholder="Введите HTML…"
          />
          <Editor
            label="CSS"
            value={css}
            setValue={setCss}
            placeholder="Введите CSS…"
          />
          <Editor
            label="JAVASCRIPT"
            value={js}
            setValue={setJs}
            placeholder="Введите JavaScript…"
          />
        </div>

        {/* Правая колонка — превью + консоль */}
        <div className="flex flex-col gap-3 min-h-[60vh]">
          <div className="flex-1 min-h-[380px]">
            <PreviewPane html={compiledDoc} />
          </div>
          <ConsolePane logs={logs} />
        </div>
      </div>
    </div>
  );
}

function stringify(v) {
  try {
    if (typeof v === "string") return v;
    return JSON.stringify(v, null, 2);
  } catch {
    return String(v);
  }
}
