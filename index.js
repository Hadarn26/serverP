const express = require("express");
const app = express();
const PORT = 3002;

const routes = require("./routes/routes");

app.use("/cs", routes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
