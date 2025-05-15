const express = require("express");
const router = new express.Router();

router.get("/access", (req, res) => {
  const query = req.query.course;
  console.log(query);
  if (query.includes("web-dev")) {
    console.log(true);
    return res.render("coursePage", {
      title: "Web Development",
      description:
        "Web development is the process of creating and maintaining websites and web applications that",
      instructor: "WEB DEV SIMPLIFY",
      timeSpan: "2 hours",
      teacher: "web dev simplified",
      availableSeat: 30,
      src: "https://www.youtube.com/embed/HfTXHrWMGVY?si=7LQzrpNTlbwcmPFo",
      pdf: "https://www.cs.uct.ac.za/mit_notes/web_programming/pdfs/chp01.pdf",
    });
  }
  if (query.includes("cyber-security")) {
    console.log(true);
    return res.render("coursePage", {
      title: "cyber-security",
      description:
        "Cybersecurity is the practice of protecting computer systems, networks, and data from digital attacks, unauthorized access, and damage. It involves using technologies, processes, and best practices to safeguard sensitive information, ensuring privacy and integrity.",
      instructor: "WEB DEV SIMPLIFY",
      timeSpan: "2 hours",
      teacher: "web dev simplified",
      availableSeat: 30,
      src: "https://www.youtube.com/embed/HfTXHrWMGVY?si=7LQzrpNTlbwcmPFo",
      pdf: "https://www.cs.uct.ac.za/mit_notes/web_programming/pdfs/chp01.pdf",
    });
  }
  if (query.includes("UI/UX")) {
    console.log(true);
    return res.render("coursePage", {
      title: "UI/UX",
      description:
        "UI (User Interface) and UX (User Experience) are key components of digital design focused on improving how users interact with products.",
      instructor: "WEB DEV SIMPLIFY",
      timeSpan: "2 hours",
      teacher: "web dev simplified",
      availableSeat: 30,
      src: "https://www.youtube.com/embed/HfTXHrWMGVY?si=7LQzrpNTlbwcmPFo",
      pdf: "https://www.cs.uct.ac.za/mit_notes/web_programming/pdfs/chp01.pdf",
    });
  }

  res.send("<h1>Course Not Currently Available!</h1>");
});

// router.get('')

module.exports = router;
