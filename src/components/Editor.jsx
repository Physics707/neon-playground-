export default function Editor({ label, value, setValue, placeholder }) {
  return (
    <div className="border border-cyan-400/20 rounded-lg overflow-hidden bg-panel/60">
      <div className="px-3 py-2 text-cyan-200/90 text-sm border-b border-cyan-400/20 bg-panel/80">
        {label}
      </div>
      <textarea
        className="neon-input min-h-[180px] h-[220px] resize-y rounded-none !bg-transparent !border-0"
        spellCheck={false}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}
