export default function TaskCard({ task, onDelete }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px" }}>
      <h4>{task.title}</h4>
      <p>{task.description}</p>
      <button onClick={() => onDelete(task._id)}>Delete</button>
    </div>
  );
}
