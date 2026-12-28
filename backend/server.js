const express = require("express");
const app = express();
const port = 3000;
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World!");
});

const tasks=[
    {id:1,title:"Learn HTML",status:"completed"},
    {id:2,title:"Learn JavaScript",status:"in progress"},
    {id:3,title:"Learn Node.js",status:"todo"}
];

app.get("/tasks", (req, res) => {
    res.status(200).json(tasks);
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});