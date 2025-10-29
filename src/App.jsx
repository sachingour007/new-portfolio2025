import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Body from "./component/Body.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Body />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
export default App;
