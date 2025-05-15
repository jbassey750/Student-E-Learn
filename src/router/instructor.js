const express = require("express");
const { get } = require("mongoose");
const router = new express.Router();

const User = require("../models/User");
const Course = require("../models/Course");
const Enrollment = require("../models/Enrollment");
const Instructor = require("../models/Instructor");
const Post = require("../models/StudentCourse");

// routers

router.post("/instructor", async (req, res) => {
  try {
    const instructor = new Instructor(req.body);
    await instructor.save();
    console.log(instructor);
    res.redirect(`instructor/${instructor._id}`);
  } catch (e) {
    res.send({
      error: "could not create instructor",
      msg: e.message,
    });
  }
});

router.get("/signup", (req, res) => {
  res.render("sign_up");
});

router.get("/instructor/:id", async (req, res) => {
  try {
    const num = await Course.countDocuments();
    const student = await User.countDocuments();
    const user = await Instructor.findById(req.params.id);
    res.render("instructor", {
      name: user.name,
      id: user._id,
      courseNumber: num,
      studentNumber: student,
    });
  } catch (err) {
    res.send("error", err);
  }
});

router.get("/registered-student/:id", async (req, res) => {
  try {
    const user = await Instructor.findById(req.params.id);
    const student = await User.find();
    console.log(student);
    res.render("student", { student: student, id: user._id, name: user.name });
  } catch (e) {}
});

router.get("/registered-course/:id", async (req, res) => {
  try {
    const user = await Instructor.findById(req.params.id);
    const course = await Course.find();
    console.log(course);
    res.render("regCourse", { course: course, id: user._id, name: user.name });
  } catch (e) {}
});

router.post("/adminRegisterCourse", async (req, res) => {
  try {
    const course = await Course(req.body);
    console.log(course);
  } catch (e) {
    res.send(`Error: ${e.message}`);
  }
});

router.get("/course-register/:id", async (req, res) => {
  try {
    const user = await Instructor.findById(req.params.id);
    const course = await Course.find();
    console.log(course);
    res.render("adminCreateCourse", {
      course: course,
      id: user._id,
      name: user.name,
    });
  } catch (e) {
    res.send(`Error: ${e.message}`);
  }
});

router.post("/post-course", async (req, res) => {
  try {
    const post = new Post(req.body);
    await post.save();
    console.log(post);
    res.send(`Successfully created Student Course`)
  } catch (e) {
    res.send(`Error: ${e.message}`);
  }
});

router.get("/post-course/:id", async (req, res) => {
  try {
    const user = await Instructor.findById(req.params.id);
    const course = await Course.find();
    console.log(course);
    res.render("postCourse", { course: course, id: user._id, name: user.name });
  } catch (e) {
    res.send(`Error: ${e.message}`);
  }
});

const counts = async () => {
  const num = await Course.countDocuments();
  console.log(num);
};

counts();

module.exports = router;
