const express = require("express");
const cors = require("cors");
const students_routes = require("./routes/students_routes");
const statistics_routes = require("./routes/statistics_routes");

const app = express();
const PORT = 3000;

app.use(cors());

app.use(express.json());

app.use("/api", students_routes);
app.use("/api", statistics_routes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});


