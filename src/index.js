const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const routes = require("./routes/index");

dotenv.config({ path: "./config/dev.env" });

const app = express();

app.use(cors(), express.json());
app.use(routes);

const PORT = process.env.PORT || 4466;

app.listen(PORT, () => {
  console.log(`Server is up and running on port: ${PORT}`);
});
