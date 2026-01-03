import { createContext, useReducer, useState , useEffect} from "react";
export const PostListContext = createContext({
  postList: [],
  fetching: false,
  addPost: () => {},
  deletePost: () => {},
});
 
const PostListReducer = (currPostList, action) => {
  // let newPostList = currPostList
  if (action.type === "DELETE_POST") {
    return currPostList.filter((post) => post.id !== action.payload);
  } else if (action.type === "ADD_POST") {
    return [
      action.payload, ...currPostList
    ]
  } else if (action.type === "ADD_INITIAL_POSTS") {
    return action.payload.posts
    
  }
  // return currPostList
}

const PostListProvider = ({ children }) => {
  
  const [postList, dispatchPostlist] = useReducer(PostListReducer,[]);
  const [fetching, setfetching] = useState(false);
  
  const addPost = (post) => {
    dispatchPostlist({
      type: "ADD_POST",
      payload:post    
   })
 };
   const addInitialPosts = (posts) => {
     dispatchPostlist({
       type: "ADD_INITIAL_POSTS",
       payload: {posts},
     });
   };
  
  const deletePost= (removePost) => {
    dispatchPostlist({
      type: "DELETE_POST",
      payload: removePost ,
    });
   };

  useEffect(() => {
    setfetching(true);
    const controller = new AbortController();
    const signal = controller.signal;
    fetch("https://dummyjson.com/posts", { signal })
      .then((res) => res.json())
      .then((data) => {
        addInitialPosts(data.posts);
        setfetching(false);
      });
    return () => {
      controller.abort();
    };
  }, []); 
  
  return (
    <PostListContext.Provider
      value={{ postList, fetching, addPost, deletePost }}
    >
      {children}
    </PostListContext.Provider>
  );
}

export default PostListProvider;