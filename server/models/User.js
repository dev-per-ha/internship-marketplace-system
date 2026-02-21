const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  role: {
    type: String,
    enum: ["student","organization","university","admin"],
    required: true
  },
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  faydaId: String, // optional, we can ignore since we use ID image
  region: String,
  idImage: String,       // for student
  licencePdf: String,    // for org/university
  status: {
    type: String,
    enum: ["pending","approved","rejected"],
    default: "pending"
  }
}, {timestamps: true});

module.exports = mongoose.model("User", userSchema);
