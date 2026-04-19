import React, { useCallback, useState } from "react";
import ReactFlow, {
  addEdge,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
} from "reactflow";
import "reactflow/dist/style.css";

let id = 1;
const getId = () => `${id++}`;

export default function Canvas() {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [activeNode, setActiveNode] = useState(null);

  // ➕ Add node
  const addNode = (type) => {
    const newNode = {
      id: getId(),
      type: "default",
      position: { x: 250, y: 100 + Math.random() * 200 },
      data: { label: `${type} Node` },
      style: {
        padding: 10,
        border: "1px solid #222",
        borderRadius: 8,
      },
    };

    setNodes((nds) => [...nds, newNode]);
  };

  // 🔗 Connect nodes
  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge({ ...params, type: "smoothstep" }, eds)),
    []
  );

  // ▶️ Run workflow
  const runWorkflow = async () => {
    let currentNode = nodes.find((n) =>
      n.data.label.toLowerCase().includes("start")
    );

    while (currentNode) {
      console.log("Running:", currentNode.data.label);

      setActiveNode(currentNode.id);
      await new Promise((r) => setTimeout(r, 800));

      if (currentNode.data.label.toLowerCase().includes("decision")) {
        const decision = Math.random() > 0.5;
        console.log("Decision:", decision ? "TRUE" : "FALSE");

        const edge = edges.find(
          (e) =>
            e.source === currentNode.id &&
            e.label === (decision ? "yes" : "no")
        );

        currentNode = nodes.find((n) => n.id === edge?.target);
      } else {
        const edge = edges.find((e) => e.source === currentNode.id);
        currentNode = nodes.find((n) => n.id === edge?.target);
      }
    }

    setActiveNode(null);
    console.log("Workflow finished");
  };

  // 💾 Save
  const saveFlow = () => {
    localStorage.setItem("flow", JSON.stringify({ nodes, edges }));
    alert("Saved!");
  };

  // 📂 Load
  const loadFlow = () => {
    const flow = JSON.parse(localStorage.getItem("flow"));
    if (flow) {
      setNodes(flow.nodes || []);
      setEdges(flow.edges || []);
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {/* LEFT PANEL */}
      <div style={{ width: 200, padding: 10, borderRight: "1px solid #ccc" }}>
        <h3>Nodes</h3>
        <button onClick={() => addNode("Start")}>Start</button>
        <br /><br />
        <button onClick={() => addNode("Task")}>Task</button>
        <br /><br />
        <button onClick={() => addNode("Approval")}>Approval</button>
        <br /><br />
        <button onClick={() => addNode("Automation")}>Automation</button>
        <br /><br />
        <button onClick={() => addNode("Decision")}>Decision</button>
        <br /><br />
        <button onClick={() => addNode("End")}>End</button>
      </div>

      {/* CANVAS */}
      <div style={{ flex: 1 }}>
        <div style={{ position: "absolute", right: 20, top: 20, zIndex: 10 }}>
          <button onClick={saveFlow}>Save</button>
          <br /><br />
          <button onClick={loadFlow}>Load</button>
          <br /><br />
          <button onClick={runWorkflow}>Run</button>
        </div>

        <ReactFlow
          nodes={nodes.map((node) => ({
            ...node,
            style: {
              ...node.style,
              border:
                node.id === activeNode
                  ? "3px solid red"
                  : "1px solid #222",
              background:
                node.id === activeNode ? "#ffeaa7" : "#fff",
            },
          }))}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          fitView
        >
          <Background />
          <Controls />
          <MiniMap />
        </ReactFlow>
      </div>
    </div>
  );
}