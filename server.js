const express = require('express');
const app = express();
const port = process.env.PORT || 8000;

app.use(express.json());

app.post('/hello', (req, res) => {
  const name = req.body?.name || 'Nermin Kılıçarslan';
  res.json({ message: `Hello, ${name}!` });
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
