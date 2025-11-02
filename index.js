const express = require('express');
const morgan = require('morgan');

const app = express();

app.use(morgan(":method :url :status :res[content-length] - :response-time ms"));

app.get("/test", (req, res) => {
  res.send("Hello world! Your coffee might be cold, but your code is hot 🔥");
});

const port = process.env.PORT || 8080;
app.listen(port, () => console.log(`Listening on port ${port}`));