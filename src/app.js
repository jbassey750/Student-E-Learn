const express = require("express");
require("./db/mongoose");
const bodyParser = require("body-parser");

const User = require("./models/User");
const Course = require("./models/Course");
const Enrollment = require("./models/Enrollment");

const courses = require("./router/courses");
const student = require("./router/student");
const instructor = require("./router/instructor");

const path = require("path");

const PublicPath = path.join(__dirname, "../public");

const app = express();
app.use(express.static(PublicPath));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.set("view engine", "hbs");

// Routes for Users


app.use(courses);
app.use(student)
app.use(instructor)
app.get('/students', async (req, res) => {
  res.render('students', {})
})


app.listen(4000, () => {
  console.log("Server is running on port 4000");
});
