import { useState } from "react";

export function Color() {
  const [color, setColor] = useState(true);
  function Set() {
    setColor(!color);
    console.log(color);
  }
  return (
    <div>
      <button
        className="m-3 p-3 rounded-lg bg-orange-400 hover:text-orange-50"
        onClick={Set}
      >
        Change Color
      </button>

      <div
        className={`w-96 shadow-xl rounded-lg h-20 ml-3 ${color ? "bg-blue-400" : "bg-orange-400"} `}
      ></div>
    </div>
  );
}
