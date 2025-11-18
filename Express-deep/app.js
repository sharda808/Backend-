const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const PORT = 3008;
app.listen(PORT,()=> {
  console.log(`Server running at:http://localhost:${PORT}`);
});
