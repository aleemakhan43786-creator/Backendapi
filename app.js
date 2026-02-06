const express = require('express');
const app = express();
const port = 3000;

const web = require('./routes/web');
const connectDB = require('./db/connectDB');
const cookieParser = require('cookie-parser')
const cors = require("cors");

app.use(
  cors({
    origin: "http://localhost:5173", //React app 
    credentials: true
  })
);

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// connect database
connectDB();

app.use(express.json()) //data get from body
app.use(cookieParser()) //token get

// routes
// localhost:3000/api
app.use('/api', web);

app.listen(port, () => {
  console.log(`Server started at http://localhost:${port}`);
});
