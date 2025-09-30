import { Button } from "./Button";
import { GoPlus } from "react-icons/go";
import { FiMinus } from "react-icons/fi";
import { useState } from "react";

export function Card() {
  const [value, setValue] = useState(0);

  function sum() {
    if (value >= 10) {
      alert("tidak bisa melebihi 10");
      return;
    }
    setValue(value + 1);
  }

  function subtraction() {
    if (value <= 0) {
      alert("tidak bisa kurang dari 0");
      return;
    }
    setValue(value - 1);
  }

  return (
    <div className="h-screen flex justify-center items-center">
    <div className="flex items-center gap-2 bg-white shadow-lg p-10 rounded-md border border-gray-300">
      <Button
        icon={<GoPlus />}
        event={sum}
      />
      <span>{value}</span>
      <Button
        icon={<FiMinus />}
        event={subtraction}
      />
    </div>
  </div>
  
  );
}
