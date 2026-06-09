const express = require("express");
const router = express.Router();

const Project = require("../models/Project");


// GET ALL PROJECTS
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find();
    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


// GET SINGLE PROJECT
router.get("/:id", async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        message: "Project not found"
      });
    }

    res.status(200).json(project);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


// ADD PROJECT
router.post("/", async (req, res) => {
  try {
    const project = new Project(req.body);

    const savedProject = await project.save();

    res.status(201).json(savedProject);

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});


// UPDATE PROJECT
router.put("/:id", async (req, res) => {
  try {
    const updatedProject = await Project.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json(updatedProject);

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});


// DELETE PROJECT
router.delete("/:id", async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Project deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

module.exports = router;