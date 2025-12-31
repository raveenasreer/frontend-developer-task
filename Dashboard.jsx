import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import TaskCard from "../components/TaskCard";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const fetchTasks = async () => {
    const res = await api.get("/tasks");
    setTasks(res.data);
  };

  const addTask = async () => {
    await api.post("/tasks", { title, description });
    setTitle("");
    setDescription("");
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await api.delete(`/tasks/${id}`);
    fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div>
      <Navbar />

      <div style={styles.container}>
        <h2>Create Task</h2>

        <input
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          style={styles.input}
        />

        <input
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
          style={styles.input}
        />

        <button onClick={addTask} style={styles.addBtn}>
          Add Task
        </button>

        <h2 style={{ marginTop: "30px" }}>My Tasks</h2>

        {tasks.length === 0 && <p>No tasks available</p>}

        {tasks.map(task => (
          <TaskCard
            key={task._id}
            task={task}
            onDelete={deleteTask}
          />
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "24px",
    maxWidth: "600px",
    margin: "auto"
  },
  input: {
    display: "block",
    width: "100%",
    padding: "10px",
    marginBottom: "10px"
  },
  addBtn: {
    backgroundColor: "#2563eb",
    color: "#fff",
    padding: "10px 16px",
    border: "none",
    cursor: "pointer",
    borderRadius: "4px"
  }
};
