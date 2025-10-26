import React, { useEffect, useState } from "react";
import "./post.css";
import { getAllPost } from "../../../helpers";
import PostCard from "./PostCard";
import InfiniteScroll from "react-infinite-scroll-component";
import { DotLoader } from "react-spinners";
import { useDispatch, useSelector } from "react-redux";
import { PuffLoader } from "react-spinners";
// import { Puff}

function Posts({ category, searchTerm }) {
  const LIMIT = 6;
  const [totalPosts, setTotalPost] = useState(0);
  const [activePage, setActivePage] = useState(1);
  const dispatch = useDispatch();
  const { posts } = useSelector((state) => ({ ...state }));

  useEffect(() => {
    if (posts.length === 0) {
      x();
    }
  }, []);

  useEffect(() => {
    // Reset posts when search term changes
    if (searchTerm) {
      dispatch({ type: "SET_POSTS", payload: [] });
      setActivePage(1);
      x();
    }
  }, [searchTerm]);

  const x = async () => {
    try {
      const data = await getAllPost(activePage, LIMIT, category);
      let filteredPosts = data.posts;

      // Filter by search term (tags)
      if (searchTerm) {
        filteredPosts = data.posts.filter(
          (post) =>
            post.tags &&
            post.tags.some((tag) =>
              tag.toLowerCase().includes(searchTerm.toLowerCase())
            )
        );
      }

      dispatch({ type: "SET_POSTS", payload: filteredPosts });
      setActivePage(activePage + 1);
      setTotalPost(data.total);
    } catch (error) {
      // console.log(error);
      throw error;
    }
  };

  return (
    <InfiniteScroll
      dataLength={posts.length}
      next={x}
      hasMore={posts.length < totalPosts}
      loader={
        <div className="loader-container">
          <PuffLoader color="#000" size={8} className="loader" />
        </div>
      }
      endMessage={
        posts.length && (
          <p style={{ textAlign: "center", marginTop: "10px" }}>
            <b>Looks like You have reached to the end.?!</b>
          </p>
        )
      }
    >
      {posts && posts.length === 0 ? (
        <div className="post_loader">
          <PuffLoader color="black" />
        </div>
      ) : (
        <div className="posts_container">
          {posts.map((post, i) => {
            return <PostCard post={post} key={i} type={"main"} />;
          })}
        </div>
      )}
    </InfiniteScroll>
  );
}

export default Posts;
