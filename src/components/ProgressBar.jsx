import React from "react";

export default function ProgressBar({ current, total }) {
  const percent = ((current + 1) / total) * 100;

  return (
    <div className="w-full bg-slate-200 rounded-full h-3 mb-4">
      <div
        className="h-3 rounded-full bg-gradient-to-r from-indigo-500 to-pink-500"
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
