import React, { useState, useEffect } from "react";

const TaskManager = () => {
  const [tasks, setTasks] = useState([]);
  const [taskInput, setTaskInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(savedTasks);
}, []);

useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);

const addTask = () => {
    if (taskInput.trim() === "") {
        alert("Please enter a task.");
        return;
}

setIsLoading(true);

setTimeout(() => {
    const newTask = { id: tasks.length + 1, text: taskInput.trim(), completed: false };
    setTasks([newTask, ...tasks]);
    setTaskInput("");
    setIsLoading(false);
    }, 500);
};

const toggleTask = (taskId) => {
    const updatedTasks = tasks.map((task) => {
      if (task.id === taskId) {
        return { ...task, completed: !task.completed };
      } else {
        return task;
      }
    });
    setTasks(updatedTasks);
};

const deleteTask = (taskId) => {
    const confirmDelete = window.confirm("Delete?");
    if (confirmDelete) {
      const remainingTasks = tasks.filter((task) => task.id !== taskId);
      setTasks(remainingTasks);
    }
};

return (
    <div className="container my-4">
      <h2 className="mb-4 text-center"><i class="fa-solid fa-list-check"></i> Task Manager</h2>

      <div className="mb-3">
        <input type="text" className="form-control" placeholder="Enter a new task" value={taskInput} onChange={(e) => setTaskInput(e.target.value)}/>
        <button className="btn btn-primary mt-2 w-100" onClick={addTask} disabled={isLoading}>
          {isLoading ? "Adding..." : "Add Task"}
        </button>
      </div>
      
      {tasks.length === 0 ? ( <div className="alert alert-info text-center"> No tasks available. Add one! </div>) : (
          <ul className="list-group">
           
            {tasks.map((task) => (
             <li key={task.id} className={`list-group-item d-flex justify-content-between align-items-center ${task.completed ? "list-group-item-success" : ""}`}>
             <span style={{ textDecoration: task.completed ? "line-through" : "none",cursor: "pointer",}}onClick={() => toggleTask(task.id)}>
                {task.text}
              </span>
              <button className="btn btn-sm btn-danger" onClick={() => deleteTask(task.id)}> Delete </button>
            </li>
          
          ))}
        </ul>
      )}
    </div>
  );
};

export default TaskManager;
