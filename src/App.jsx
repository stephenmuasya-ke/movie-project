import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";

import DirectorContainer from "./pages/DirectorContainer";
import DirectorList from "./pages/DirectorList";
import DirectorForm from "./pages/DirectorForm";
import DirectorCard from "./pages/DirectorCard";

import MovieForm from "./pages/MovieForm";
import MovieCard from "./pages/MovieCard";

function App() {
  return (
    <Routes>
      {/* HOME */}
      <Route path="/" element={<Home />} />

      {/* ABOUT */}
      <Route path="/about" element={<About />} />

      {/* DIRECTORS WRAPPER */}
      <Route path="/directors" element={<DirectorContainer />}>
        
        {/* LIST */}
        <Route index element={<DirectorList />} />

        {/* NEW DIRECTOR */}
        <Route path="new" element={<DirectorForm />} />

        {/* SINGLE DIRECTOR (PARENT OF MOVIES) */}
        <Route path=":id" element={<DirectorCard />}>

          {/* MOVIES MUST BE NESTED INSIDE DIRECTOR */}
          <Route path="movies/new" element={<MovieForm />} />
          <Route path="movies/:movieId" element={<MovieCard />} />

        </Route>

      </Route>
    </Routes>
  );
}

export default App;
