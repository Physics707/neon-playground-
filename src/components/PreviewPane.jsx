import { useEffect, useRef } from "react";

export default function PreviewPane({ html }) {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current && html) {
      const blob = new Blob([html], { type: "text/html" });
      const url = URL.createObjectURL(blob);
      ref.current.src = url;
      return () => URL.revokeObjectURL(url);
    }
  }, [html]);

  return (
    <div className="w-full h-full border border-cyan-400/20 rounded-lg overflow-hidden bg-panel/60">
      <iframe ref={ref} title="preview" className="w-full h-full"></iframe>
    </div>
  );
}
