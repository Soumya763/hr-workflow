import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Canvas from "../components/Canvas";

export default function Home() {
  const [addNode, setAddNode] = useState(null);

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Sidebar addNode={addNode} />
      <Canvas setAddNode={setAddNode} />
    </div>
  );
}