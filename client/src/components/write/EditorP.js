import React, { useState, useRef, useMemo, useEffect } from "react";
import JoditEditor from "jodit-react";
import "./editor.css";
import { useSelector } from "react-redux";
import {
  createPost,
  dataURItoBlob,
  uplaodImages,
  editPost,
} from "../../helpers";
import { PulseLoader } from "react-spinners";
import { useNavigate } from "react-router-dom";
import dompurify from "dompurify";
import Footer from "../footer/Footer";

const EditpostP = ({ placeholder, prevdata, pflag, post }) => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => ({ ...state }));
  const inputref = useRef(null);
  const editor = useRef(null);
  const [content, setContent] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState("");
  const [cimage, setcimage] = useState(false);
  const [mflag, setmflag] = useState(false);
  const scroll = useRef();
  useEffect(() => {
    scroll.current?.scrollIntoView({ behavior: "smooth" });
  }, [error]);

  useEffect(() => {
    if (post.user._id == user.id && pflag) {
      setmflag(true);
      setContent(post.content);
      setTitle(post.title);
      setDescription(post.description);
      setImages(post.images || []);
    } else {
      navigate("/createpost");
    }
  }, []);

  const config = useMemo(() => {
    return {
      readonly: false,
      placeholder: placeholder || "",
      sanitize: dompurify.sanitize,
      extraStyles: `img {max-width: 100%}`,
    };
  }, [placeholder]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "title") {
      setTitle(value);
    } else if (name === "description") {
      setDescription(value);
    }
  };

  const handleImage = (e) => {
    const files = Array.from(e.target.files);
    const allowedTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/gif",
      "image/webp",
    ];
    for (let file of files) {
      if (!allowedTypes.includes(file.type)) continue;
      const reader = new FileReader();
      reader.onload = (readerEvent) => {
        const img = new Image();
        img.src = readerEvent.target.result;
        img.onload = function () {
          if (this.naturalWidth < 200 || this.naturalHeight < 200) {
            setError(
              "Image resolution is too low. Please select an image with at least 200x200 pixels."
            );
          } else {
            setImages((prev) => [...prev, readerEvent.target.result]);
            setError("");
          }
        };
      };
      reader.readAsDataURL(file);
    }
  };
  const handleRemoveImage = (idx) => {
    setImages((prev) => prev.filter((_, i) => i !== idx));
  };
  const handleEdit = async (e) => {
    try {
      e.preventDefault();
      if (!title || !description || !content) {
        setError("All fields are required except images!");
        return;
      } else {
        setError("");
      }
      if (title.length < 10 || title.length > 90) {
        setError("Title must be between 10 to 90 characters!");
        return;
      } else {
        setError("");
      }
      if (description.length < 10) {
        setError("Description must be at least 10 characters!");
        return;
      } else {
        setError("");
      }
      if (content.length < 10) {
        setError("Content must be at least 10 characters!");
        return;
      } else {
        setError("");
      }
      setLoading(true);
      let uploadedImgUrls = [];
      for (let img of images) {
        if (img.startsWith("http")) {
          uploadedImgUrls.push(img);
        } else {
          const path = `${user.name}/blog_images`;
          const imgBlob = dataURItoBlob(img);
          let formData = new FormData();
          formData.append("path", path);
          formData.append("file", imgBlob);
          const postImg = await uplaodImages(formData, user?.token);
          uploadedImgUrls.push(postImg[0].url);
        }
      }
      const cleanHtml = dompurify.sanitize(content, { FORCE_BODY: true });
      const posted = await editPost(
        title,
        description,
        undefined, // no single image
        undefined, // no category
        user.id,
        user?.token,
        cleanHtml,
        post._id,
        [], // tags
        uploadedImgUrls // images array
      );
      if (posted) {
        navigate("/");
      }
    } catch (error) {
      setLoading(false);
      console.log("Error in handleEdit:", error);
      if (
        error.response &&
        error.response.data &&
        error.response.data.message
      ) {
        setError(error.response.data.message);
      } else if (error.message) {
        setError(error.message);
      } else {
        setError("An unexpected error occurred. Please try again.");
      }
    }
  };

  return (
    // <>

    // </>

    <div className="editor_wrap">
      <div className="editor">
        <div className="form">
          <form method="post" encType="multipart/form-data">
            <p
              className="photoButton"
              onClick={() => {
                inputref.current.click();
              }}
            >
              Upload an Image
            </p>
            <input
              type="file"
              accept="image/*"
              hidden
              ref={inputref}
              onChange={handleImage}
            />
            <label htmlFor="title">Enter Title of Your Article</label>
            <input
              type="text"
              id="title"
              value={title}
              name="title"
              onChange={handleChange}
            />
            <label htmlFor="description">
              Enter Description of Your Article
            </label>
            <input
              type="text"
              id="description"
              value={description}
              name="description"
              onChange={handleChange}
            />
            <div className="editor_main">
              <JoditEditor
                ref={editor}
                value={content}
                config={config}
                onBlur={(newContent) => setContent(newContent)}
                onChange={(newContent) => {
                  setContent(newContent);
                }}
              />
            </div>
            {error && (
              <div className="errorPopup" ref={scroll}>
                <span>{error}</span>
              </div>
            )}
            {!pflag ? (
              <>
                <button
                  type="submit"
                  value="submit"
                  disabled={loading}
                  onClick={handleEdit}
                  className="btnsubt"
                >
                  {loading ? <PulseLoader color="#000" size={5} /> : "Submit"}
                </button>
              </>
            ) : (
              <>
                <button
                  type="submit"
                  value="submit"
                  disabled={loading}
                  onClick={handleEdit}
                  className="btnsubt"
                >
                  {loading ? <PulseLoader color="#000" size={5} /> : "Edit"}
                </button>
              </>
            )}
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default EditpostP;
