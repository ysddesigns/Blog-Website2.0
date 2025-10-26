const mongoose = require("mongoose");

const { ObjectId } = mongoose.Schema;

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: false,
      default: "",
    },
    description: {
      type: String,
      required: false,
      minlength: 3,
    },
    category: {
      type: String,
      required: false,
      default: "zauren jma'a",
    },
    images: {
      type: [String],
      required: false,
      default: [],
    },
    video: {
      type: String,
      required: false,
    },
    views: {
      type: Number,
      default: 0,
    },
    likes: {
      type: Number,
      default: 0,
    },
    user: {
      type: ObjectId,
      ref: "User",
      required: true,
    },
    content: {
      type: String,
      required: true,
      minlength: 3,
    },
    tags: {
      type: [String],
      default: [],
    },
    comments: [
      {
        comment: {
          type: String,
        },
        image: {
          type: String,
        },
        commentBy: {
          type: ObjectId,
          ref: "User",
        },
        commentAt: {
          type: Date,
          required: true,
        },
        name: {
          type: String,
          default: "An User",
        },
        parentId: {
          type: ObjectId,
          ref: "Comment",
          default: null,
        },
        replies: [
          {
            type: ObjectId,
            ref: "Comment",
          },
        ],
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Post", postSchema);
