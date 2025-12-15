const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const Admin = require("./models/Admin");
require("dotenv").config();


mongoose.connect(process.env.MONGO_URI);


(async () => {
const hashed = await bcrypt.hash("K@vita012", 10);
await Admin.create({ email: "kavita@sies.edu", password: hashed });
console.log("Admin Created");
process.exit();
})();