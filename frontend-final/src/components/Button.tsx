import React from "react";
type Props = React.ButtonHTMLAttributes<HTMLButtonElement>;
export default function Button(props: Props) {
  return <button {...props} className={`w-full rounded-xl px-4 py-3 font-medium text-white bg-blue-500 hover:bg-blue-600 transition ${props.className || ""}`} />;
}
