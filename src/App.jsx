import React, { useState, useEffect } from "react";
import Tours from "./Tours";
import Loading from "./Loading";
const url = "https://www.course-api.com/react-tours-project";

const App = () => {
  const [loading, setLoading] = useState(true);
  const [tours, setTours] = useState([]);

  useEffect(() => {
    const fetchTours = async () => {
      setLoading(true);
      try {
        const response = await fetch(url);
        const tours = await response.json();
        setTours(tours);
        setLoading(false);
      } catch (error) {
        setLoading(false);
        console.error("Error fetching tours:", error);
      }
    };
    fetchTours();
  }, []);
  return (
    <main>
      <div>
        <h1 className="title">Ours Tours</h1>
        <div className="title-underline"></div>
        <p className="subtitle">
          Explore the world with our exclusive tours. Discover new places
        </p>
      </div>

      {loading ? (
        <Loading />
      ) : tours.length === 0 ? (
        <div className="title">
          <h2>No tours left</h2>
          <button className="btn" onClick={() => window.location.reload()}>
            Refresh
          </button>
        </div>
      ) : (
        <Tours tours={tours} setTours={setTours} />
      )}
      <footer style={{ textAlign: "center", marginTop: "20px" }}>
        <p>&copy; 2025 Tours Inc.</p>
      </footer>
    </main>
  );
};
export default App;
