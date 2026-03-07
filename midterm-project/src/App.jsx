import { useState } from "react";
import "./App.css";
import "./index.css";

function App() {

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState("");
  const [deadline, setDeadline] = useState("");

  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};

    if (!title) newErrors.title = "Title is required";
    if (!category) newErrors.category = "Category must be selected";
    if (!priority) newErrors.priority = "Priority must be chosen";
    if (!deadline) newErrors.deadline = "Deadline is required";

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    const newTask = {
      id: Date.now(),
      title,
      category,
      priority,
      deadline,
      completed: false
    };

    setTasks([...tasks, newTask]);

    setTitle("");
    setCategory("");
    setPriority("");
    setDeadline("");
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;

  return (
    <div className="header">

      <p className="subtitle">WEEK 1 - PREPARATION MIDTERM PROJECT</p>
      <h1>Task Management Dashboard</h1>
      <div className="difficulty">
        MEDIUM DIFFICULTY - 2 DAYS (ini punya Olivia)
      </div>

      <div className="container">

        {/* LEFT SIDE */}
        <div className="left-panel">
          <h3 className="section-title">ADD NEW TASK</h3>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              placeholder="Task Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <p className="error">{errors.title}</p>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">Select Category</option>
              <option value="Study">Study</option>
              <option value="Work">Work</option>
              <option value="Health">Health</option>
            </select>
            <p className="error">{errors.category}</p>

            <div>
              <label>
                <input
                  type="radio"
                  value="Low"
                  checked={priority === "Low"}
                  onChange={(e) => setPriority(e.target.value)}
                />
                Low
              </label>

              <label>
                <input
                  type="radio"
                  value="Medium"
                  checked={priority === "Medium"}
                  onChange={(e) => setPriority(e.target.value)}
                />
                Medium
              </label>

              <label>
                <input
                  type="radio"
                  value="High"
                  checked={priority === "High"}
                  onChange={(e) => setPriority(e.target.value)}
                />
                High
              </label>
            </div>
            <p className="error">{errors.priority}</p>

            <input
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
            />
            <p className="error">{errors.deadline}</p>

            <button type="submit">Add Task</button>

          </form>

        </div>

        {/* RIGHT SIDE */}
        <div className="right-panel">
        <h3 className="section-title">STATISTICS</h3>
          <div className="stats">

  <div className="stat-box">
    <h2>{total}</h2>
    <p>Total Tasks</p>
  </div>

  <div className="stat-box">
    <h2>{completed}</h2>
    <p>Completed</p>
  </div>

  <div className="stat-box">
    <h2>{pending}</h2>
    <p>Pending</p>
  </div>

</div>

          <h3 className="section-title">FILTERS</h3>
          <div className="filters">
            <button onClick={() => setFilter("all")}>All</button>
            <button onClick={() => setFilter("completed")}>Completed</button>
            <button onClick={() => setFilter("pending")}>Pending</button>
          </div>

          <div className="task-list">

            {filteredTasks.map((task) => (
              <div key={task.id} className="task">

                <h3
                  style={{
                    textDecoration: task.completed ? "line-through" : "none"
                  }}
                >
                  {task.title}
                </h3>

                <p>{task.category}</p>
                <p>{task.priority}</p>
                <p>{task.deadline}</p>

                <button onClick={() => toggleComplete(task.id)}>
                  {task.completed ? "Undo" : "Complete"}
                </button>

                <button onClick={() => deleteTask(task.id)}>
                  Delete
                </button>

              </div>
            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default App;