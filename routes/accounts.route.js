import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
  res.send("View all accounts");
});

router.get("/:id", (req, res) => {
  res.send("View an account by id");
});

router.post("/", (req, res) => {
  res.send("Create an account");
});

router.put("/:id", (req, res) => {
  res.send("Update an account by id");
});

router.delete("/:id", (req, res) => {
  res.send("Delete an account by id");
});

export default router;
