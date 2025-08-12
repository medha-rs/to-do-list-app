
const { getTasksCollection } = require('../models/Task');
const { ObjectId } = require('mongodb');

// Get all tasks
exports.getTasks = async (req, res) => {
  try {
    const collection = getTasksCollection(req.db);
    const tasks = await collection.find().sort({ createdAt: -1 }).toArray();
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
};

// Get a single task by ID
exports.getTask = async (req, res) => {
  try {
    const collection = getTasksCollection(req.db);
    const { id } = req.params;
    if (!ObjectId.isValid(id)) return res.status(400).json({ error: 'Invalid ID' });
    const task = await collection.findOne({ _id: new ObjectId(id) });
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch task' });
  }
};

// Create a new task
exports.createTask = async (req, res) => {
  try {
    const collection = getTasksCollection(req.db);
    const { title, description, dueDate } = req.body;
    if (!title) return res.status(400).json({ error: 'Title is required' });
    const now = new Date();
    const task = {
      title,
      description: description || '',
      dueDate: dueDate ? new Date(dueDate) : undefined,
      isCompleted: false,
      createdAt: now,
      updatedAt: now,
    };
    const result = await collection.insertOne(task);
    res.status(201).json({ ...task, _id: result.insertedId });
  } catch (err) {
    res.status(500).json({ error: 'Failed to create task' });
  }
};

// Update a task
exports.updateTask = async (req, res) => {
  try {
    const collection = getTasksCollection(req.db);
    const { id } = req.params;
    if (!ObjectId.isValid(id)) return res.status(400).json({ error: 'Invalid ID' });
    const { title, description, dueDate, isCompleted } = req.body;
    const update = {
      ...(title !== undefined && { title }),
      ...(description !== undefined && { description }),
      ...(dueDate !== undefined && { dueDate: new Date(dueDate) }),
      ...(isCompleted !== undefined && { isCompleted }),
      updatedAt: new Date(),
    };
    const result = await collection.findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: update },
      { returnDocument: 'after' }
    );
    const task = result.value;
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update task' });
  }
};

// Delete a task
exports.deleteTask = async (req, res) => {
  try {
    const collection = getTasksCollection(req.db);
    const { id } = req.params;
    if (!ObjectId.isValid(id)) return res.status(400).json({ error: 'Invalid ID' });
    const result = await collection.findOneAndDelete({ _id: new ObjectId(id) });
    if (!result.value) return res.status(404).json({ error: 'Task not found' });
    res.json({ message: 'Task deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete task' });
  }
};

// Mark task as completed
exports.markCompleted = async (req, res) => {
  try {
    const collection = getTasksCollection(req.db);
    const { id } = req.params;
    if (!ObjectId.isValid(id)) return res.status(400).json({ error: 'Invalid ID' });
    const result = await collection.findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: { isCompleted: true, updatedAt: new Date() } },
      { returnDocument: 'after' }
    );
    const task = result.value;
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: 'Failed to mark task as completed' });
  }
};
