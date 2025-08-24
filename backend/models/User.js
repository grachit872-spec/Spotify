const mongoose = require("mongoose");

const UserSchema = mongoose.Schema(
  {
    email: String,
    password: String,
    status: {
      type: Boolean,
      default: true,
    },

    emailverifiedAt: Date,
    avatar: String,
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
  },
  {
    timestamps: true,
  }
);

const UserModel = mongoose.model("Users", UserSchema);
module.exports = UserModel;
