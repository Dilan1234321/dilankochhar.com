"use client";

export default function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="btn-3d btn-navy">
      Print
    </button>
  );
}
