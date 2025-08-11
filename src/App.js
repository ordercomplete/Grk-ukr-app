// import React from "react";
// import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
// import NavigationBar from "./components/NavigationBar";
// import MainPage from "./components/MainPage";
// import "./styles/App.css";

// function App() {
//   return (
//     <Router>
//       <div className="App">
//         <NavigationBar />
//         <Routes>
//           <Route path="/" element={<MainPage />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;

// import React from "react";
// import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
// import NavigationBar from "./components/NavigationBar";
// import MainPage from "./components/MainPage";
// import "./styles/App.css";

// function App() {
//   return (
//     <Router future={{ v7_startTransition: true }}>
//       <div className="App">
//         <NavigationBar />
//         <Routes>
//           <Route path="/" element={<MainPage />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;

import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import NavigationBar from "./components/NavigationBar";
import MainPage from "./components/MainPage";
import "./styles/App.css";

function App() {
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <div className="App">
        <NavigationBar />
        <Routes>
          <Route path="/" element={<MainPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

// import React from "react";
// import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
// import Navigation from "./components/Navigation";
// import MainPage from "./components/MainPage";
// import "./styles/App.css";

// function App() {
//   return (
//     <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
//       <div className="App">
//         <Navigation />
//         <Routes>
//           <Route path="/" element={<MainPage />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;
