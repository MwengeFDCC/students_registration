const express = require("express");
const session = require("express-session");

const authRoutes = require("./routes/authRoutes");
const studentRoutes = require("./routes/studentRoutes");

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from public folder
app.use(express.static("public"));

// Session configuration
app.use(
    session({
        secret: "secret123",
        resave: false,
        saveUninitialized: false
    })
);

// Default page
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/login.html");
});

// Routes
app.use("/auth", authRoutes);
app.use("/students", studentRoutes);

// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});