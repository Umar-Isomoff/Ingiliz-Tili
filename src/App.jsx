import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Tajribalar from "./components/Tajriba";
import Sabablar from "./components/Sabablari";
import Kurslar from "./components/Kurslar";
import Loader from "./components/Loader";
import Ustozim from './components/Ustozim'
import "./App.css";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <>
          <Header />
          <Hero />
          <Tajribalar />
          <Sabablar />
          <Kurslar />
          <Ustozim />
         
        </>
      )}
    </>
  );
}

export default App;
