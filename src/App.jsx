import Home from "../pages/home.jsx";
import Cartoons from "../pages/cartoons.jsx";

import { Routes, Route } from "react-router";

function App() {
  // const [count, setCount] = useState(0)

  return (
    <Routes>
      <Route path={`${import.meta.env.BASE_URL}`} element={<Home />} />

      <Route path={`${import.meta.env.BASE_URL}cartoons`} element={<Cartoons />} />

      {/* <Route path="/comics" element={<Comics />} /> */}

      {/* <Route path="/game-design" element={<Game-Design />} /> */}

      {/* <Route path="/video" element={<Video />} /> */}

      {/* <Route path="/contact" element={<Contact />} /> */}

      <Route path="*" element={<Home />} />
    
    </Routes>
  )
}

export default App
