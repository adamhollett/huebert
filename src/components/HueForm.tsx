import { useState } from "react";
import { stringToColor } from "../utils/stringToColor";

export default function HueForm() {
  const [value, setValue] = useState("");

  const doChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target as HTMLInputElement;
    setValue(input.value);
    document.body.style.backgroundColor = stringToColor(input.value);
  };

  return (
    <div className="container">
      <input
        type="text"
        placeholder="Type something"
        value={value}
        onChange={doChange}
      />
    </div>
  );
}
