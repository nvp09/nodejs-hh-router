import express from "express";
import bodyParser from "body-parser";

import assignmentRouter from "./routes/assignments.route.js";
import accountRouter from "./routes/accounts.route.js";

const app = express();
const port = 4000;

app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.send("Hello Teacher!!");
});

// Grouping Routes
app.use("/assignments", assignmentRouter);
app.use("/accounts", accountRouter);

app.listen(port, () => {
  console.log(`Server is running at the port ${port}`);
});
