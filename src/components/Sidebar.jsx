export default function Sidebar({ addNode }) {
  return (
    <div style={{
      width: "200px",
      borderRight: "1px solid gray",
      padding: "10px"
    }}>
      <h3>Nodes</h3>

      <button onClick={() => addNode("Start")}>Start</button><br /><br />
      <button onClick={() => addNode("Task")}>Task</button><br /><br />
      <button onClick={() => addNode("Approval")}>Approval</button><br /><br />
      <button onClick={() => addNode("Automation")}>Automation</button><br /><br />
      <button onClick={() => addNode("End")}>End</button>
    </div>
  );
}