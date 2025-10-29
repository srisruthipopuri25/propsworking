import Child2 from "./child2";
import Child4 from "./child4";
import { useState } from "react";

export default function child1() {
  const [number, setnumber] = useState("Sruthi");

  const change = (data) => {
    setnumber(data);
  };
  const address = (data) => {
    setnumber(data);
  };
  return (
    <div>
      <div>Hello!!!This is Sai Kuteer PG..{number}</div>
      <div>This is child1,{number}</div>
      <Child2 number={number} change={change}></Child2>

      <Child4 number={number} address={address}></Child4>
    </div>
  );
}
