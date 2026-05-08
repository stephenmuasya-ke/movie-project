import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";

function DirectorContainer() {
  const [directors, setDirectors] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/directors")
      .then((res) => res.json())
      .then((data) => setDirectors(data))
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  return (
    <Outlet context={{ directors, setDirectors }} />
  );
}

export default DirectorContainer;