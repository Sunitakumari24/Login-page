const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());


// MongoDB connect
mongoose.connect("mongodb+srv://sunitakumari24_db_user:TeugnTACePk6Pifw@cluster0.1ohzfvq.mongodb.net/")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// User Model
const User = require("./User");

// 🔥 SIGNUP ROUTE
app.post("/signup", async function(req, res) {

    const { name, email, password } = req.body;

    // 1️⃣ Empty Check
    if (!name || !email || !password) {
        return res.json({ message: "Please fill all fields" });
    }

    // 2️⃣ Check user already exists
    const existingUser = await User.findOne({ email: email });

    if (existingUser) {
        return res.json({ message: "Email already registered" });
    }

    // 3️⃣ Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4️⃣ Create new user
    const newUser = new User({
        name: name,
        email: email,
        password: hashedPassword
    });

    await newUser.save();

    res.json({ message: "User Registered Successfully" });
});

app.listen(5000, function() {
    console.log("Server running on port 5000");
});
