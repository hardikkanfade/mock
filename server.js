const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/myDB")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

/* ------------------ 29. Student Schema ------------------ */
const studentSchema = new mongoose.Schema({
  name: String,
  roll: Number,
  branch: String
});
const Student = mongoose.model("Student", studentSchema);

// Add Student
app.post("/addStudent", async (req,res)=>{
  let s = new Student(req.body);
  await s.save();
  res.send("Student Saved");
});

// Get Students
app.get("/students", async (req,res)=>{
  let data = await Student.find();
  res.json(data);
});


/* ------------------ 30. Event Schema ------------------ */
const eventSchema = new mongoose.Schema({
  name: String,
  email: String,
  event: String
});
const Event = mongoose.model("Event", eventSchema);

// Register Event
app.post("/register", async (req,res)=>{
  let e = new Event(req.body);
  await e.save();
  res.send("Registered Successfully");
});

// Get Registrations
app.get("/events", async (req,res)=>{
  let data = await Event.find();
  res.json(data);
});

app.listen(3000, ()=>console.log("Server running on port 3000"));