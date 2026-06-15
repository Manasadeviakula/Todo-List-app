// server.js
const mongoose = require('mongoose');
const { app } = require('./app');
(async () => {
  try {
    console.log("Starting server...");
    await mongoose.connect("mongodb://127.0.0.1:27017/task");
    console.log("DB is connected");
    app.listen(3000, () => {
      console.log("Server is active on port 3000");
    });
  } catch (err) {
    console.error("Startup error:", err);
  }
})();
/* use for backend testing
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/taskdb', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const taskSchema = new mongoose.Schema({
  title: String,
  completed: { type: Boolean, default: false }
});

const Task = mongoose.model('Task', taskSchema);

// GET all tasks
app.get('/getTask', async (req, res) => {
  const tasks = await Task.find();
  res.json({ posted: tasks });
});

// POST a new task
app.post('/postTask', async (req, res) => {
  const task = new Task({ title: req.body.title });
  await task.save();
  res.json({ message: 'Task added' });
});

// DELETE a task
app.delete('/delete/:id', async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: 'Task deleted' });
});

// UPDATE task title or status
app.put('/update/:id', async (req, res) => {
  await Task.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: 'Task updated' });
});

app.listen(3000, () => console.log('Server running on port 3000'));*/