const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const instructorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    require: true,
    minlength: 7,
    validate(value) {
      if (value.includes("password")) {
        throw new Error('password must not contain "password"');
      }
    },
  },
});

instructorSchema.statics.verifyCredentials = async (email, password) => {
  const user = await Instructor.findOne({ email });

  if (!user) {
    throw new Error("invalid login!");
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new Error("invalid login!");
  }

  return user;
};

instructorSchema.pre("save", async function (next) {
  const user = this;

  if (user.isModified("password")) {
    user.password = await bcrypt.hash(user.password, 8);
  }

  next();
});

const Instructor = mongoose.model("Instructor", instructorSchema);

module.exports = Instructor;
