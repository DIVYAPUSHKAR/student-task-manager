import { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  function addTask() {
    if (task.trim() === "") {
      return;
    }

    setTasks([...tasks, task]);
    setTask("");
  }

  function deleteTask(index) {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  }

  return (
    <div className="container">
      <h1>Student Task Manager</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter a task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTask}>
          Add Task
        </button>
      </div>

      <div className="task-list">
        {tasks.map((item, index) => (
          <div className="task" key={index}>
            <span>{item}</span>

            <button onClick={() => deleteTask(index)}>
              Delete
            </button>
          </div>
        ))}
      </div>

      {tasks.length > 0 && (
        <button onClick={() => setTasks([])}>
          Clear All
        </button>
      )}
    </div>
  );
}

export default App;