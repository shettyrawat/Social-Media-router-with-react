import { useContext, useRef } from "react";
import { PostListContext } from "../store/postListStore";
import { useNavigate } from "react-router-dom";

const CreatePost = () => {
  const { addPost } = useContext(PostListContext);
  const navigate = useNavigate();
  const userIdElement = useRef();
  const titleElement = useRef();
  const bodyElement = useRef();
  const viewsElement = useRef();
  const tagsElement = useRef();

  const handlePost = (e) => {
    e.preventDefault();
    const userID = userIdElement.current.value;
    const title = titleElement.current.value;
    const body = bodyElement.current.value;
    const views = viewsElement.current.value;
    const tags = tagsElement.current.value.split(" ");

    userIdElement.current.value = "";
    titleElement.current.value = "";
    bodyElement.current.value = "";
    viewsElement.current.value = "";
    tagsElement.current.value = "";

    fetch("https://dummyjson.com/posts/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: userID,
        title: title,
        body: body,
        views: views,
        tags: tags,
      }),
    })
      .then((res) => res.json())
      .then(post => {
        addPost(post);
        navigate("/");
      });
   
    
    // addNewItem() call ho raha hai — jo context se aaya hai Yani data global me bhejna start ho gaya
  };

  return (
    <>
      <form className="createPost" onSubmit={handlePost}>
        <div className="mb-3">
          <label htmlFor="userID" className="form-label">
            User ID
          </label>
          <input
            type="text"
            ref={userIdElement}
            className="form-control"
            id="userId"
            placeholder="Enter your user ID"
          />
        </div>

        <div className="mb-3">
          <label htmlFor="title" className="form-label">
            Title
          </label>
          <input
            type="text"
            ref={titleElement}
            className="form-control"
            id="title"
            placeholder="Enter your Title"
          />
        </div>

        <div className="mb-3">
          <label htmlFor="body" className="form-label">
            post Content
          </label>
          <textarea
            type="text"
            ref={bodyElement}
            rows="3"
            className="form-control"
            id="body"
            placeholder="tell us more about it"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="views" className="form-label">
            views
          </label>
          <input
            type="int"
            ref={viewsElement}
            className="form-control"
            id="views"
            placeholder="reaction"
          />
        </div>

        <div className="mb-3">
          <label htmlFor="body" className="form-label">
            hastage
          </label>
          <textarea
            type="text"
            ref={tagsElement}
            rows="3"
            className="form-control"
            id="tags"
            placeholder="please enter tags using space"
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Post
        </button>
      </form>
    </>
  );
};

export default CreatePost;
