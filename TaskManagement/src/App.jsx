import TaskManager from "./components/TaskManager";

function App() {
  return (
    <div>
      <nav className="navbar navbar-dark bg-dark px-3 mb-4">
        <span className="navbar-brand mb-0 h1">Task Manager</span>
      </nav>
      <TaskManager/>
    </div>
  );
}

export default App;
