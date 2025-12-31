import ClassComp from "./Components/classcomponents/classcomponent.jsx";
import FCEG from "./components/Functionalcomponents/FCEG.jsx";
import Props from "./components/Functionalcomponents/Props.jsx";
import State from "./components/Hooks/State.jsx"
import Effect from "./components/Hooks/Effect.jsx";
import EffectWithAPI from "./components/Hooks/EffectWithAPI.jsx"
import Ref from "./components/Hooks/Ref.jsx"
import Navbar from "./components/Functionalcomponents/Navbar.jsx";
import Home from "./components/Functionalcomponents/Home.jsx";
import Login from "./components/Functionalcomponents/Login.jsx";
import Contact from "./components/Functionalcomponents/Contact.jsx";
import Register from "./components/Functionalcomponents/Register.jsx";
import { BrowserRouter,Routes,Route } from 'react-router-dom'
function App() {
  return(
    <div>
      <BrowserRouter>
        <Navbar />
         <Routes>
           <Route path="/" element={<Home/>}></Route>
           <Route path="/class-comp" element={<ClassComp />}></Route>
           <Route path="/use-effect" element={<Effect />} />
           <Route path="/use-effect-api" element={<EffectWithAPI />} />
           <Route path="/use-state" element={<State />} />
           <Route path="/use-ref" element={<Ref />} /> 
           <Route path="/contact" element={<Contact />} /> 
           <Route path="/login" element={<Login />} /> 
           <Route path="/register" element={<Register />} /> 
         </Routes>
      </BrowserRouter>
    </div>
  );
}
export default App;
