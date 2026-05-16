const express = require('express');
const cors = require('cors');

const app = express();
const path = require('path');
app.use(cors());
app.use(express.json());

// Serve static frontend files
app.use(express.static(path.join(__dirname, '../frontend')));
app.use('/auth', require('./routes/authRoutes'));
app.use('/cases', require('./routes/caseRoutes'));
app.use('/fir', require('./routes/firRoutes'));
app.use('/officers', require('./routes/officerRoutes'));

app.listen(3000, () => console.log("Server running on port 3000"));