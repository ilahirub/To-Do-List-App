// useState for managing tasks
import { useState } from "react";

function App() {
  // making a simple to-do list interface
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim === "") return;
    setTasks([...tasks, task]);
    setTask("");
  };

  return (
    <div>
      <h1>To Do List App</h1>

      <input
        type="text"
        placeholder="Add a new task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={addTask}>Add Task</button>
      <ul>
        {tasks.map((item, index) => (
          <li key={index}>
            {item}
            <button
              onClick={() => {
                const newTasks = tasks.filter((_, i) => i !== index);
                setTasks(newTasks);
              }}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
