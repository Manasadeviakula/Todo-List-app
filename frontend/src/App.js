import { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');

  const fetchTasks = async () => {
    try {
      const res = await axios.get('http://localhost:3000/getTask');
      setTasks(res.data.posted);
    } catch (err) {
      console.error('Error fetching tasks:', err.message);
    }
  };

  const postTask = async () => {
    if (!newTask.trim()) return;
    try {
      await axios.post('http://localhost:3000/postTask', { title: newTask });
      setNewTask('');
      fetchTasks();
    } catch (err) {
      console.error('Error posting task:', err.message);
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/delete/${id}`);
      fetchTasks();
    } catch (err) {
      console.error('Error deleting task:', err.message);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="App">
      <h1>Task Manager</h1>
      <input
        type="text"
        placeholder="Enter new task"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
      />
      <button onClick={postTask}>Add Task</button>
      <ul>
        {tasks.map((task) => (
          <li key={task._id}>
            {task.title}
            <button onClick={() => deleteTask(task._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;