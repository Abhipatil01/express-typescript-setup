import express from 'express';

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  return res.json({
    message: 'Running express with typescript',
  });
});

app.listen(PORT, () => {
  console.log(`Server running at location: http://localhost:${PORT}`);
});
