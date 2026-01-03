import "./App.css";
import Header from "../components/header";
import Sidebar from "../components/sidebar";
import Footer from "../components/footer";

import { useState } from "react";
import PostListProvider from "../store/postListStore";
import { Outlet } from "react-router-dom";
function App() {
  let [selectedTab, setselectedTab] = useState("Home");
  return (
    <PostListProvider>
      <div className="appContainer">
        <Sidebar
          selectedTab={selectedTab}
          setselectedTab={setselectedTab}
        ></Sidebar>
        <div className="hfContainer">
          <Header></Header>
         <Outlet/>
          <Footer></Footer>
        </div>
      </div>
    </PostListProvider>
  );
}

export default App;
