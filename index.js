const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Hello from Dependency Build Project!');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

ini_syntax_error
