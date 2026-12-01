const express = require("express");
const path = require("path");
const app = express();

app.use(express.static("public"));

app.use("/public", express.static(path.join(__dirname, "public")));

//Homepage route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// course page route
app.get("/htmle", (req, res) => {
  res.sendFile(path.join(__dirname, "htmlEnroll.html"));
});

// contact page route
app.get("/contact", (req, res) => {
  res.sendFile(path.join(__dirname, "contact.html"));
});

// about page route
app.get("/about", (req, res) => {
  res.sendFile(path.join(__dirname, "about.html"));
});

app.listen(1235, () => {
  console.log("Server is running at race track: http://localhost:1235");
});
