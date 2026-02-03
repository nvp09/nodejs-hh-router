import express from "express";
import { assignments as assignmentsFromFile } from "../data/assignments.js";
import { comments as commentsFromFile } from "../data/comments.js";

const router = express.Router();

let assignments = [...assignmentsFromFile];
let comments = [...commentsFromFile];

// GET /assignments
router.get("/", (req, res) => {
  return res.json({
    data: assignments,
  });
});

// GET /assignments/:id
router.get("/:id", (req, res) => {
  const assignmentId = +req.params.id;
  const hasFound = assignments.find(assign => assign.id === assignmentId);

  if (!hasFound) {
    return res.status(404).json({
      message: `Assignment ${assignmentId} not found`,
    });
  }

  return res.json({
    data: hasFound,
  });
});

// POST /assignments
router.post("/", (req, res) => {
  const newAssignment = req.body;
  const newAssignmentId = assignments[assignments.length - 1].id + 1;

  assignments.push({
    id: newAssignmentId,
    ...newAssignment,
  });

  return res.json({
    message: "New assignment has been created successfully",
  });
});

// PUT /assignments/:id
router.put("/:id", (req, res) => {
  const assignmentId = +req.params.id;
  const updateAssignment = req.body;

  const index = assignments.findIndex(a => a.id === assignmentId);

  if (index === -1) {
    return res.status(404).json({
      message: `Assignment ${assignmentId} not found`,
    });
  }

  assignments[index] = {
    id: assignmentId,
    ...updateAssignment,
  };

  return res.json({
    message: `Assignment ${assignmentId} has been updated successfully`,
  });
});

// DELETE /assignments/:id
router.delete("/:id", (req, res) => {
  const assignmentId = +req.params.id;

  const hasFound = assignments.find(a => a.id === assignmentId);
  if (!hasFound) {
    return res.status(404).json({
      message: `Assignment ${assignmentId} not found`,
    });
  }

  assignments = assignments.filter(a => a.id !== assignmentId);

  return res.json({
    message: `Assignment ${assignmentId} has been deleted successfully`,
  });
});

// COMMENTS
router.get("/:id/comments", (req, res) => {
  const assignmentId = +req.params.id;

  const assignmentComments = comments.filter(
    c => c.assignmentId === assignmentId
  );

  return res.json({
    data: assignmentComments,
  });
});

router.post("/:id/comments", (req, res) => {
  const assignmentId = +req.params.id;
  const newComment = req.body;
  const commentId = comments[comments.length - 1].id + 1;

  comments.push({
    id: commentId,
    assignmentId,
    ...newComment,
  });

  return res.json({
    message: `Comment of assignment ${assignmentId} has been added.`,
  });
});

router.delete("/:id/comments", (req, res) => {
  const assignmentId = +req.params.id;

  comments = comments.filter(c => c.assignmentId !== assignmentId);

  return res.json({
    message: `Comment of assignment ${assignmentId} has been deleted.`,
  });
});

export default router;
