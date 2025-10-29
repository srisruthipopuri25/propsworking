import { useState } from "react";
export default function Child3({ good, number, goodfunction, y }) {
  const [hi, hello] = useState("bye");

  function press() {
    goodfunction("Not ugly");
  }
  function pressed() {
    y("Santhi");
  }

  return (
    <div>
      <div>
        Hiiiiiiiiiii !! This is child3,{hi} {good}
        {number}
        <button onClick={(press, pressed)}>Click on this button</button>
      </div>
    </div>
  );
}
