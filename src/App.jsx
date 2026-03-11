import { useState, useEffect } from "react";
import { Home } from "./pages/Home";
import { Loading } from "./components/Loading";
import { Navbar } from "./components/Navbar";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <Loading />;
  }

  return (
    <>
      <Navbar />
      <Home />
    </>
  );
}

export default App;