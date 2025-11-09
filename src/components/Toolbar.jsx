export default function Toolbar({ onRun, onFormat, onClear, onReset, onShare }) {
  return (
    <div className="flex gap-2 p-2 border-b border-cyan-400/20 bg-panel/70 sticky top-0 z-10">
      <button className="neon-btn" onClick={onFormat}>Format</button>
      <button className="neon-btn" onClick={onRun}>Run</button>
      <button className="neon-btn" onClick={onShare}>Share</button>
      <button className="neon-btn" onClick={onClear}>Clear</button>
      <button className="neon-btn" onClick={onReset}>Reset</button>
      <div className="ml-auto text-cyan-200/80 select-none">Neon Playground</div>
    </div>
  );
}
