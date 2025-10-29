import Child3 from "./child3";
import { useState } from "react";
export default function child2({ number, change }) {
  const [good, bad] = useState("ugly");

  const goodfunction = (data) => {
    bad(data);
  };
  function changename() {
    change("Saketh");
  }

  return (
    <div>
      <div>
        <h1>Heading : This is child2 ,{good}</h1>
      </div>
      <Child3 good={good} number={number} goodfunction={goodfunction}></Child3>
      <button onClick={changename}>click saketh </button>
    </div>
  );
}
