export default function ConsolePane({ logs }) {
  return (
    <div className="mt-2 border border-cyan-400/20 rounded-lg bg-panel/60 overflow-hidden">
      <div className="px-3 py-2 text-cyan-200/90 text-sm border-b border-cyan-400/20 bg-panel/80">
        Console
      </div>
      <div className="p-2 text-sm font-mono h-40 overflow-auto">
        {logs.length === 0 ? (
          <div className="text-cyan-200/50">Нет сообщений…</div>
        ) : (
          logs.map((l, i) => (
            <div key={i} className="mb-1">
              {l.level === "error" && <span className="text-red-400">✖ </span>}
              {l.level === "warn" && <span className="text-yellow-300">⚠ </span>}
              {!["error", "warn"].includes(l.level) && <span className="text-cyan-300">● </span>}
              <span className="text-cyan-100/90 whitespace-pre-wrap">
                {l.text}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
