const mongoose = require("mongoose");
const passportLocalMongoose = require("passport-local-mongoose").default;

const UserSchema = mongoose.Schema({
    email:{
        type:"string",
        required:true,
    }
})

UserSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model("user",UserSchema);