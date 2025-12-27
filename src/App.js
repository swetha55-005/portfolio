import { Route, Routes } from "react-router-dom";
import { Header } from "./components/public/Header";
import { Footer } from "./components/public/Footer";
import { Home } from "./components/Home";
import { About } from "./components/public/About";
import { Contact } from "./components/public/Contact";
import { Project } from "./components/public/Project";
import{ Home1} from"./components/public/Home1";


function App() {
  return (
    <div>
      <Header/>
      
      <Routes>
        <Route path="/" Component={Home}/>
        <Route path="/About" Component={About}/>
        <Route path="/Contact" Component={Contact}/>
        <Route path="/Project" Component={Project}/>
        <Route path="/Home1" Component={Home1}/>

        
      </Routes>
      <Footer/>
    
    </div>
  );
}

export default App;
