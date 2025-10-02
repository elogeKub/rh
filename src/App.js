import react from "react"
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Navbar from "./component/navbar/Navbar";
import Home from "./component/home/Home";
import About from "./component/about/About";
import Skills from "./component/Skills";
import Contact from "./component/contact/Contact";
import Donation from "./component/donation/Donation";

function App() {

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={<Home />}
        />
        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/skills"
          element={<Skills />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

        <Route
          path="/donation"
          element={<Donation />}
        />
      </Routes>
    </Router>
  )
}

export default App;
