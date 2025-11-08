const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(__dirname)); // Serve all files (HTML, CSS, JS, images, etc.)

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'welcome.html'));
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});