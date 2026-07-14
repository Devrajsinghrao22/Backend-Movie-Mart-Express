// const express = require('express');
// const PORT = 5000;
// const serverless = require("serverless-http");

// // const movie = require('./movie')
// const cors = require('cors');
// const authRoutes = require('./routes/authRoutes');
// const playlistRoutes = require('./routes/playlistRoutes');
// const app = express();

// app.use(express.json());
// app.use(cors());
// app.use('/auth', authRoutes)
// app.use('/playlist', playlistRoutes)

// app.listen(PORT, () => {console.log(`server is running on ${PORT}`)});


// // module.exports = app;
// // app.use('/home', movie.getHello)
// // app.use('/hi', movie.getHiii)

const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const playlistRoutes = require("./routes/playlistRoutes");

const app = express();

app.use(express.json());

app.use(cors({
  origin: "*"
}));

// Your actual routes first
app.use("/auth", authRoutes);
app.use("/playlist", playlistRoutes);

// Test route last
app.get("/", (req, res) => {
  res.json({ message: "working perfectly" });
});

module.exports = app;

