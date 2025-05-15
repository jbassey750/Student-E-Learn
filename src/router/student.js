const express = require("express");
const router = new express.Router();

const User = require("../models/User");
const Course = require("../models/Course");
const Enrollment = require("../models/Enrollment");
const Post = require("../models/StudentCourse");

// Router

router.post("/", async (req, res) => {
    try {
      const user = new User(req.body);
      await user.save();
      console.log(user);
      res.redirect(`/dashboard/${user._id}`);
    } catch (e) {
      res.status(201).send(`<h1>Can't create user ${e}</h1>`);
    }
  });

router.get("/", (req, res) => {
  res.render("signUp");
});

router.post("/login", async (req, res) => {
  try {
    const user = await studentScheme.verifyCredentials(
      req.body.email,
      req.body.password
    );
    // const token = await user.generateToken()
    console.log(user);
    res.redirect(`/dashboard/${user._id}/`);
  } catch (err) {
    console.log(err);
  }
});

router.get("/login", async (req, res) => {
  res.render("login");
});

router.get("/dashboard/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    console.log(user);
    res.render("dashboard", {
      id: user._id,
      name: user.name,
      email: user.email,
    });
  } catch (e) {
    res.send(`<h1>Error: ${e.message}<h1>`);
  }
});

router.post("/course", async (req, res) => {
  try {
    const course = new Course(req.body);
    await course.save();
    console.log(course);
    res.render("access", {
      home: course.students,
      course: course._id,
    });
  } catch (e) {
    res.send(`<h1>Error: ${e.message}</h1>`);
  }
});

router.get("/course/registration/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    // console.log(user);
    res.render("courseRegistration", {
      id: user._id,
      name: user.name,
      email: user.email,
    });
  } catch (e) {
    res.send(`<h1>Error: ${e.message}<h1>`);
  }
});

router.get("/course/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    const post = await Post.find()
    console.log(post);
    res.render("course", {
      id: user._id,
      name: user.name,
      email: user.email,
      post: post
    });
  } catch (e) {
    res.send(`<h1>Error: ${e.message}<h1>`);
  }
});

router.get("/course/page/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    console.log(user);
    res.render("coursePage", {
      id: user._id,
      name: user.name,
      email: user.email,
    });
  } catch (e) {
    res.send(`<h1>Error: ${e.message}<h1>`);
  }
});

router.post("/enroll", async (req, res) => {
  try {
    const enroll = new Enrollment(req.body);
    await enroll.save();
    console.log(enroll);
    res.render("access", {
      home: enroll.student,
    });
  } catch (e) {
    res.send(`<h1>${e}</h1>`);
  }
});

router.get("/enrollment/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    // console.log(user);
    res.render("enroll", {
      id: user._id,
      name: user.name,
      email: user.email,
    });
  } catch (e) {
    res.send(`<h1>Error: ${e.message}<h1>`);
  }
});


module.exports = router;