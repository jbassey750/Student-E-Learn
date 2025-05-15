const mongoose = require('mongoose');

const studentCourseSchema = new mongoose.Schema({
    coursename: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: false,
    },
    courseCode: {
        type: String,
        required: true
    },
    instructorName: { type: String, required: true},
});

const Post = mongoose.model('Post', studentCourseSchema);
module.exports = Post