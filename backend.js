const express = require('express');
const path = require('path');

const app = express();
app.use(express.json());

const publicFiles = path.join(__dirname, '../public');

app.use(express.static(publicFiles));

app.get('/', (req, res) => {
    res.sendFile(path.join(publicFiles, 'robot_path_planner.html'));
});

app.post('/api/convert', (req, res) => {
    const { wheelRadius, trackWidth, V_L, V_R, theta } = req.body;
});
