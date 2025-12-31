const mdb = require("mongoose");

const signupSchema = new mdb.Schema({
  username: String,
  email: String,
  password: String
});
const Signup = mdb.model("Signup", signupSchema);
module.exports = Signup;