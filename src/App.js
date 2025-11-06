// import React, { useState } from "react";
// import Navbar from "./components/Navbar";
// import About from "./components/About";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// function App() {
//   const [mode, setMode] = useState("light");

//   const toggleMode = () => {
//     if (mode === "light") {
//       setMode("dark");
//       document.body.style.backgroundColor = "#212529";
//       document.body.style.color = "white";
//     } else {
//       setMode("light");
//       document.body.style.backgroundColor = "white";
//       document.body.style.color = "black";
//     }
//   };

//   return (
//     <Router>
//       {/* ✅ Navbar always outside Routes */}
//       <Navbar mode={mode} toggleMode={toggleMode} />

//       <Routes>
//         {/* ✅ Home Route */}
//         <Route
//           path="/"
//           element={
//             <div className="container my-5 text-center">
//               <h1>Welcome to My Dynamic React Website!</h1>
//               <p>This is the Home Page with {mode} theme.</p>

//               {/* 🖼️ Online image link from Unsplash */}
//               <img
//                 src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
//                 alt="Home"
//                 className="img-fluid rounded shadow mt-3"
//                 style={{ maxHeight: "400px", objectFit: "cover" }}
//               />
//             </div>
//           }
//         />

//         {/* ✅ About Route */}
//         <Route path="/about" element={<About />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;


import React, { useState } from "react";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Footer from "./components/Footer"; // ✅ new import
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  const [mode, setMode] = useState("light");

  const toggleMode = () => {
    if (mode === "light") {
      setMode("dark");
      document.body.style.backgroundColor = "#212529";
      document.body.style.color = "white";
    } else {
      setMode("light");
      document.body.style.backgroundColor = "white";
      document.body.style.color = "black";
    }
  };

  return (
    <Router>
      {/* ✅ Navbar */}
      <Navbar mode={mode} toggleMode={toggleMode} />

      {/* ✅ Routes */}
      <Routes>
        <Route
          path="/"
          element={
            <div className="container my-5 text-center">
              <h1>Welcome to My Dynamic React Website!</h1>
              <p>This is the Home Page with {mode} theme.</p>

              <img
                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
                alt="Home"
                className="img-fluid rounded shadow mt-3"
                style={{ maxHeight: "400px", objectFit: "cover" }}
              />
            </div>
          }
        />

        <Route path="/about" element={<About />} />
      </Routes>

      {/* ✅ Footer added below */}
      <Footer mode={mode} />
    </Router>
  );
}

export default App;
