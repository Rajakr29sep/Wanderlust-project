if(process.env.NODE_ENV!="production"){
 require("dotenv").config();
}


const dbUrl = process.env.ATLAS_DB_URL ;
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const wrapAsync = require("./utils/wrapAsync");
const Listing = require("./models/listing");
const ExpressError = require("./utils/ExpressError");
const ejsMate = require("ejs-mate");
const {listingSchema,reviewSchema} = require("./schema");
const session = require("express-session");
const { MongoStore } = require("connect-mongo");
const flash = require("connect-flash");
const User = require("./models/users");
console.log(MongoStore);

const Review = require("./models/review");

const listingRouters = require("./routes/listings");

const reviewRouters = require("./routes/reviews");
const userRouters = require("./routes/users");


app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static("public"));
const path = require("path");

app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));



const store = MongoStore.create({
  mongoUrl: dbUrl,
  crypto:{
  secret: process.env.SECRET,
  },
  touchAfter: 24 * 3600, // time period in seconds
});

store.on("error", function (e) {
  console.log("Session Store Error", e);
}
);
const sessionOptions = {
  store,
  secret : process.env.SECRET,
  resave :false,
  saveUninitialized :true,
  cookies : {
    expires: Date.now()+7*24*60*60*1000,
    maxAge :7*24*60*60*1000,
    httpOnly: true
  }
}


app.use(session(sessionOptions));
app.use(flash());

const passport = require("passport");
const localStrategy = require("passport-local");

app.use(passport.initialize());
app.use(passport.session());


passport.use(new localStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());
 
app.get("/", (req, res) => {
  res.redirect("/listings");
});

app.use((req,res,next)=>{
  res.locals.success = req.flash("success");
   res.locals.error = req.flash("error");
   res.locals.currUser = req.user;
  next();
})


app.use("/listings",listingRouters);
app.use("/listings/:id/reviews",reviewRouters);
app.use("/",userRouters);
app.engine("ejs", ejsMate);

main().catch((err) => console.log(err));
async function main() {
  await mongoose.connect(dbUrl);

  console.log("Database Connected");
}



app.use((req, res, next) => {
    console.log("Incoming request:");
    console.log("Method:", req.method);
    console.log("URL:", req.originalUrl);
    next();
});

app.all("/*splat", (req, res, next) => {
  next(new ExpressError(404, "Page Not Found"));
});

app.use((err, req, res, next) => {
  const { statusCode = 500, message = "Something went wrong" } = err;
  console.log(err);
  res.status(statusCode).render("error", { err });
});


app.listen(8080, () => {
    console.log("Server running");
});