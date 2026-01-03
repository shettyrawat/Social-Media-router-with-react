import { useContext } from "react";
import { MdDeleteOutline } from "react-icons/md";
import { PostListContext } from "../store/postListStore";
const Post = ({ post }) => {
  const { deletePost } = useContext(PostListContext);
  return (
    <>
      <div className="card postCard" style={{ width: "30rem" }}>
        <div className="card-body">
          <h5 className="card-title">
            {post.title}
            <span
              className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
              onClick={() => deletePost(post.id)}
            >
              <MdDeleteOutline />
              <span className="visually-hidden"> </span>
            </span>
          </h5>
          <p className="card-text">{post.body}</p>
          {post.tags.map((tag) => (
            <span key={tag} className="badge text-bg-secondary hastage">
              {tag}
            </span>
          ))}
          <div className="alert alert-info reactionCss" >
            {post.views}k
          </div>
          <a href="#" className="btn btn-link">
            Profile
          </a>
        </div>
      </div>
    </>
  );
};

export default Post;
