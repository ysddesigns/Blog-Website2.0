const { model, Schema } = require("mongoose");
const userSchema = new Schema(
  {
    name: {
      type: String,
      // required: true,
    },
    email: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: function () {
        return !this.googleId;
      },
    },
    verify: {
      type: Boolean,
      default: false,
    },
    googleId: {
      type: String,
      required: function () {
        return !this.password;
      },
    },
    picture: {
      type: String,
      trim: true,
      default:
        "https://i.fbcd.co/products/resized/resized-750-500/d4c961732ba6ec52c0bbde63c9cb9e5dd6593826ee788080599f68920224e27d.webp",
    },
    about: {
      type: String,
    },
    bookmarks: {
      type: Array,
      default: [],
    },
    likes: {
      type: Array,
      default: [],
    },
    posts: {
      type: Array,
      default: [],
    },
    following: {
      type: Array,
      default: [],
    },
    followerscount: {
      type: Number,
      default: 0,
    },
    followingcount: {
      type: Number,
      default: 0,
    },
    likeslist: {
      type: Map,
      of: Boolean,
    },
    bookmarkslist: {
      type: Map,
      of: Boolean,
    },
    role: {
      type: String,
      enum: ["user", "admin", "superadmin"],
      default: "user",
    },
  },
  { timestamps: true }
);

module.exports = model("User", userSchema);
