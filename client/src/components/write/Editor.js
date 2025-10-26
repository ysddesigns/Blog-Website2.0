import React, { useState, useRef, useMemo, useEffect } from "react";
import JoditEditor from "jodit-react";
import "./editor.css";
import { useSelector } from "react-redux";
import { createPost, dataURItoBlob, uplaodImages } from "../../helpers";
import { PulseLoader } from "react-spinners";
import { useNavigate } from "react-router-dom";
import dompurify from "dompurify";
import Footer from "../footer/Footer";
import { FaCamera } from "react-icons/fa";
import Modal from "react-modal";

// Remove the CATEGORIES array, category state, handleCategorySelect, and the category selection UI in the form.
// In handleSubmit, do not require a category to submit a post. Only require content.
// Pass an empty string or null for the category when creating a post.

const Editor = ({ placeholder, prevdata, pflag }) => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => ({ ...state }));
  const inputref = useRef(null);
  const editor = useRef(null);
  const [content, setContent] = useState("");
  const [imagesAndVideos, setImagesAndVideos] = useState([]); // Array of { type, url, file }
  const [showModal, setShowModal] = useState(false);
  const [modalFile, setModalFile] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState("");
  const [mflag, setmflag] = useState(false);
  const scroll = useRef();
  const [dragActive, setDragActive] = useState(false);
  useEffect(() => {
    scroll.current?.scrollIntoView({ behavior: "smooth" });
  }, [error]);

  const config = useMemo(() => {
    return {
      readonly: false,
      placeholder: "Start writing your story...",
      toolbar: ["bold", "italic", "ul", "ol", "link", "image", "video"],
      showCharsCounter: false,
      showWordsCounter: false,
      showXPathInStatusbar: false,
      askBeforePasteHTML: false,
      askBeforePasteFromWord: false,
      defaultActionOnPaste: "insert_as_html",
      height: 400,
      minHeight: 300,
      maxHeight: 600,
      style: {
        fontSize: "1.2rem",
        lineHeight: "1.7",
        padding: "24px",
      },
    };
  }, []);

  // Remove the CATEGORIES array, category state, handleCategorySelect, and the category selection UI in the form.
  // In handleSubmit, do not require a category to submit a post. Only require content.
  // Pass an empty string or null for the category when creating a post.

  const handleImage = (e) => {
    const files = Array.from(e.target.files);
    const allowedTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/gif",
      "image/webp",
      "video/mp4",
      "video/webm",
      "video/ogg",
    ];
    const newFiles = [];
    for (let file of files) {
      if (!allowedTypes.includes(file.type)) continue;
      const url = URL.createObjectURL(file);
      newFiles.push({
        type: file.type.startsWith("video") ? "video" : "image",
        url,
        file,
      });
    }
    setImagesAndVideos((prev) => [...prev, ...newFiles]);
  };
  const handleRemoveMedia = (idx) => {
    setImagesAndVideos((prev) => prev.filter((_, i) => i !== idx));
  };
  const openModal = (file) => {
    setModalFile(file);
    setShowModal(true);
  };
  const closeModal = () => {
    setShowModal(false);
    setModalFile(null);
  };

  // Drag and drop handlers
  const handleDragOver = (e) => {
    e.preventDefault();
    setDragActive(true);
  };
  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragActive(false);
  };
  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleImage({ target: { files: [e.dataTransfer.files[0]] } });
    }
  };

  // Extract hashtags and video URLs from content
  const extractTagsAndVideos = (html) => {
    // Extract hashtags (e.g., #bollywood)
    const tagSet = new Set();
    const tagRegex = /#(\w+)/g;
    let match;
    while ((match = tagRegex.exec(html))) {
      tagSet.add(match[1]);
    }
    // Extract video URLs (YouTube, Instagram, etc.)
    const videoRegex =
      /(https?:\/\/(www\.)?(youtube\.com|youtu\.be|instagram\.com|facebook\.com|vimeo\.com)\S*)/gi;
    const videoUrls = [];
    let vmatch;
    while ((vmatch = videoRegex.exec(html))) {
      videoUrls.push(vmatch[1]);
    }
    return { tags: Array.from(tagSet), video: videoUrls[0] || "" };
  };

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      if (!content) {
        setError("Please write something!");
        return;
      }
      setError("");
      setLoading(true);
      let postImgUrls = [];
      if (imagesAndVideos.length > 0) {
        for (let i = 0; i < imagesAndVideos.length; i++) {
          const media = imagesAndVideos[i];
          if (media.type === "image") {
            const formData = new FormData();
            const path = `${user.name}/blog_media`;
            formData.append("path", path);
            formData.append("file", media.file);
            // Upload each image
            const uploadResult = await uplaodImages(formData, user?.token);
            if (uploadResult.error) {
              setLoading(false);
              setError(uploadResult.message || "Media upload failed.");
              return;
            }
            postImgUrls.push(uploadResult[0].url);
          }
        }
      }
      const cleanHtml = dompurify.sanitize(content, { FORCE_BODY: true });
      const { tags, video } = extractTagsAndVideos(cleanHtml);
      const post = await createPost(
        "", // No title
        cleanHtml.substring(0, 120), // Use first 120 chars as description
        postImgUrls, // Array of uploaded image URLs
        undefined, // No category
        user.id,
        user?.token,
        cleanHtml,
        tags,
        video
      );
      if (post) {
        navigate("/");
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.error("[Editor] handleSubmit error:", error);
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
    <div className="editor-card">
      <form onSubmit={handleSubmit}>
        {/* Editor at the top */}
        <div className="editor-section">
          <JoditEditor
            ref={editor}
            value={content}
            config={config}
            tabIndex={1}
            onBlur={setContent}
          />
        </div>
        {/* Image/video upload section below editor */}
        <div className="image-upload-section">
          <label className="image-upload-label">
            <input
              type="file"
              accept="image/*,video/*"
              style={{ display: "none" }}
              multiple
              onChange={handleImage}
            />
            <div className="image-upload-placeholder">
              <FaCamera size={28} />
              <span>Add Photo/Video</span>
            </div>
          </label>
          {imagesAndVideos.length > 0 && (
            <div className="media-thumbnails-row">
              {imagesAndVideos.map((media, idx) => (
                <div className="media-thumbnail-container" key={idx}>
                  {media.type === "image" ? (
                    <img
                      src={media.url}
                      alt="Preview"
                      className="media-thumbnail"
                      onClick={() => openModal(media)}
                    />
                  ) : (
                    <video
                      src={media.url}
                      className="media-thumbnail"
                      onClick={() => openModal(media)}
                      muted
                    />
                  )}
                  <button
                    type="button"
                    className="remove-image-btn"
                    onClick={() => handleRemoveMedia(idx)}
                    aria-label="Remove media"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
        {/* Modal for full preview */}
        <Modal
          isOpen={showModal}
          onRequestClose={closeModal}
          className="media-modal"
          overlayClassName="media-modal-overlay"
          ariaHideApp={false}
        >
          {modalFile && modalFile.type === "image" ? (
            <img
              src={modalFile.url}
              alt="Full Preview"
              className="media-modal-content"
            />
          ) : modalFile && modalFile.type === "video" ? (
            <video
              src={modalFile.url}
              controls
              className="media-modal-content"
            />
          ) : null}
          <button className="media-modal-close" onClick={closeModal}>
            &times;
          </button>
        </Modal>
        {/* Submit button */}
        <button className="submit-btn" type="submit" disabled={loading}>
          {loading ? <PulseLoader size={8} color="#fff" /> : "Post"}
        </button>
        {error && <div className="error-message">{error}</div>}
      </form>
    </div>
  );
};

export default Editor;
