const dotenv = require("dotenv").config();
const keys = require("./config/keys");
const Port = keys.PORT || 5002;
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const passport = require("passport");
const session = require("express-session");
// const session = require('cookie-session');
const cors = require("cors");
const fileUpload = require("express-fileupload");
const userRoutes = require("./routes/user.js");
const uploadRoutes = require("./routes/upload.js");
const postRoutes = require("./routes/post.js");
var cookieParser = require("cookie-parser");
var cookieSession = require("cookie-session");
var MongoDBStore = require("connect-mongodb-session")(session);
require("dotenv").config();

// Add logging for every request
app.use((req, res, next) => {
  console.log(`Incoming request: ${req.method} ${req.url}`);
  next();
});

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
    methods: "GET,POST,PUT,DELETE,OPTIONS",
    allowedHeaders: "Origin,X-Requested-With,Content-Type,Accept,Authorization",
  })
);
app.options("*", cors());

// Log session and user info for every request
app.use((req, res, next) => {
  console.log("Session ID:", req.sessionID);
  console.log("Session object:", req.session);
  console.log("User object:", req.user);
  next();
});

mongoose.set("strictQuery", false);
mongoose.connect(keys.MONGO_URI);

var store = new MongoDBStore(
  {
    uri: keys.MONGO_URI,
    collection: "mySessions",
  },
  function (error) {
    if (error) {
      // console.log("err", error);
    }
  }
);

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Credentials", "true");
  next();
});

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));

app.set("trust proxy", 1);
app.use(cookieParser());
app.use(
  session({
    proxy: true,
    secret: keys.COOKIE_KEY,
    resave: false,
    saveUninitialized: true,
    cookie: {
      maxAge: 15 * 24 * 60 * 60 * 1000, // Uncomment if needed for cookie lifespan
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax", // "none" for cross-site cookies in production
      secure: process.env.NODE_ENV === "production", // Secure should be true in production (HTTPS)
    },
  })
);

app.use(passport.initialize());
app.use(passport.session());

app.use(
  fileUpload({
    useTempFiles: true,
  })
);

app.use("/", userRoutes);
require("./servises/passport");
app.use("/", uploadRoutes);
app.use("/", postRoutes);

app.get("/test-cors", (req, res) => {
  res.json({ msg: "CORS is working!" });
});

app.listen(Port, () => {
  console.log(`server running ${Port}`);
});
