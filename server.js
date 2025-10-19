const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const multer = require("multer");
const app = express();
const port = 3012;
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
mongoose.connect("mongodb://127.0.0.1:27017/students", { useNewUrlParser: true, useUnifiedTopology: true });
const db = mongoose.connection;
db.once("open", () => {
    console.log("MongoDB connection successful");
});
const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
    dob: Date,
    gender: String,
    place_of_birth: String,
    domicile: String,
    state: String,
    district: String,
    aadhar: String,
    address: String,
    current_address: String,
    languages: [String],
    tenth_percentage: String,
    twelfth_percentage: String,
    optional_subject: String,
    father_name: String,
    father_occupation: String,
    mother_name: String,
    mother_occupation: String,
    photo: String,
});
const User = mongoose.model("User", userSchema);
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname)); // Unique filename
    }
});
const upload = multer({ storage: storage });
app.get("", (req, res) => {
    res.sendFile(path.join(__dirname, "form.html"));
});
app.post("/submit", upload.single("photo"), (req, res) => {
    const languages = req.body.languages ? req.body.languages.toString().split(",") : [];
    const userData = new User({
        name: req.body.name,
        email: req.body.email,
        phone: req.body.phone,
        dob: req.body.dob,
        gender: req.body.gender,
        place_of_birth: req.body.place_of_birth,
        domicile: req.body.domicile,
        state: req.body.state,
        district: req.body.district,
        aadhar: req.body.aadhar,
        address: req.body.address,
        current_address: req.body.current_address,
        languages: languages, 
        tenth_percentage: req.body["10th"],
        twelfth_percentage: req.body["12th"],
        optional_subject: req.body.optional_subject,
        father_name: req.body.father_name,
        father_occupation: req.body.father_occupation,
        mother_name: req.body.mother_name,
        mother_occupation: req.body.mother_occupation,
        photo: req.file ? req.file.path : null, 
    });
    userData.save()
        .then(() => {
            res.send("<h1>Form submitted successfully!</h1>");
        })
        .catch((err) => {
            res.status(500).send("<h1>Error saving data</h1>");
            console.log(err);
        });
});
app.get("/home", (req, res) => {
    res.send("<h1>Welcome to home page</h1>");
});
app.get("/about", (req, res) => {
    res.send("<h1>Welcome to about page</h1>");
});
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});