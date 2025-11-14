const morgan = require("morgan");
const cors = require("cors");
const express = require("express");
const db = require("./database");
const app = express();
const port = 5000;
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());
app.get("/profiles", async (req, res) => {
  try {
    const data = await db.query("select * from profiles");
    res.status(200).send({
      status: "ok",
      data: data.rows,
    });
  } catch (err) {
    const message = err.message || "Internal Server Error";
    const statusCode = err.statusCode || 500;
    res.status(statusCode).send({
      status: "error",
      message: message,
    });
  }
});
app.listen(port, () => {
  console.log(`Server is up and running on Port: ${port}`);
});
