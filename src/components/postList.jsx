import { useContext } from "react";
import Post from "./post";
import { PostListContext } from "../store/postListStore";
import WelcomeMess from "./welcome";
import LoadingSpinner from "./loading";

const PostList = () => {
  const { postList, fetching } = useContext(PostListContext);

  return (
    <>
      {fetching && <LoadingSpinner />}
      {!fetching && postList.length === 0 && <WelcomeMess />}
      {!fetching && postList.map((post) => <Post key={post.id} post={post} />)}
    </>
  );
};
export default PostList;
