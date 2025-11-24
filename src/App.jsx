import { useState } from "react";
import "./App.css";
import MainPage from "./pages/MainPage/MainPage";
import Header from "./components/Header/Header";
import MoviesPage from "./pages/MoviesPage/MoviesPage";
import ProfilePage from "./pages/UserPage/ProfilePage";

function App() {
  return (
    <>
      <Header />
      {/* <MainPage /> */}
      <MoviesPage />
      <ProfilePage/>
    </>
  );
}

export default App;
