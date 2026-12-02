const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000; // <-- Updated this line

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.static(__dirname));

let posts = [];

app.get('/api/posts', (req, res) => {
    res.json(posts);
});

app.post('/api/posts', (req, res) => {
    posts.unshift(req.body);
    res.status(201).json({ success: true });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});