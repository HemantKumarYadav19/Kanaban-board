
const express = require("express");
const cors = require("cors");

const app = express();
const port = 3000;

// app.use(cors());
app.use(express.json());
app.use(cors({
     origin: [ 'http://localhost:5500'],
              
 }));  
app.get("/", (req, res) => {
    res.send("Hello World!");
});

let tasks = [
    {
        id: 1,
        title: "Learn HTML",
        desc: "HTML basics",
        priority: "high",
        status: "todo"
    },
    {
        id: 2,
        title: "Learn JavaScript",
        desc: "JavaScript basics",
        priority: "medium",
        status: "inprogress"
    },
    {
        id: 3,
        title: "Learn Node.js",
        desc: "Backend development",
        priority: "low",
        status: "done"
    }
];

// GET API
app.get("/tasks", (req, res) => {
    res.status(200).json(tasks);
});

// POST API
app.post("/tasks", (req, res) => {
    const task = {
        id: Date.now(),
        ...req.body
    };

    tasks.push(task);

    res.status(201).json(task);
});

// PUT API
app.put("/tasks/:id", (req, res) => {

    const task = tasks.find(
        t => t.id.toString() === req.params.id
    );

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    Object.assign(task, req.body);

    res.json(task);
});

// DELETE API
app.delete("/tasks/:id", (req, res) => {

    const oldLength = tasks.length;

    tasks = tasks.filter(
        t => t.id.toString() !== req.params.id
    );

    if (tasks.length === oldLength) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    res.json({
        message: "Task deleted successfully"
    });
});

// Start server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
