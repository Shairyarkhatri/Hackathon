import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./AuthPage/login";
import Signup from "./AuthPage/signup";

import Dashboard from "./Home/Dashboard";
import Createpitch from "./Home/Createpitch";
import Generatepitch from "./Home/Generatepitch";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard/>}/>
       <Route path="/createpitch" element={<Createpitch/>}/>
       <Route path="/generatePitch/:pitchId" element={<Generatepitch/>}/>
      </Routes>
    </Router>
  );
}

export default App;
