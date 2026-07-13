const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

let resources = [
    {id: 1, name: "First Item", completed: false},
    {id: 2, name: "Second Item", completed: true,}
];

let nextId = 3;

app.get("/api/resources", (req, res) => {
    res.json(resources);
});

app.get("/api/resources/:id", (req, res) => {
    const item = resources.find(r => r.id === parseInt(req.params.id));
    if (!item) {
        return res.status(404).json({error: "Resource not found"});
    }
    res.json(item);
});

app.post("/api/resources", (req, res) => {
    const newItem = {id: nextId++, ...req.body};
    resources.push(newItem);
    res.status(201).json(newItem);
});

app.put("/api/resources/:id", (req, res) => {
    const item = resources.find(r => r.id === parseInt(req.params.id));
    if (!item) {
        return res.status(404).json({error: "Resource not found"});
    }
    Object.assign(item, req.body);
    res.json(item);
});

app.delete("/api/resources/:id", (req, res) => {
    const index = resources.findIndex((r) => r.id === parseInt(req.params.id));
    if (index === -1) {
        return res.status(404).json({error: "Resource not found"});
    }
    resources.splice(index, 1);
    res.status(204).send();
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});