import "./App.css";

import { Navigate, Route, Routes } from "react-router-dom";
import Invitation from "./components/Invitation";
import Portafolio from "./components/Portafolio";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Portafolio />} />
      <Route path="/invitation" element={<Invitation />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
export default App;
