import React from "react";

type Props = React.InputHTMLAttributes<HTMLInputElement> & { label?: string };

export default function Input({ label, ...props }: Props) {
  return (
    <div className="space-y-1">
      {label && <div className="text-xs text-gray-500">{label}</div>}
      <input {...props} className={`w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 ${props.className || ""}`} />
    </div>
  );
}
