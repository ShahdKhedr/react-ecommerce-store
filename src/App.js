import { BrowserRouter as Router, Route,Routes} from "react-router-dom";
import About from "./Component/About";
import Footer from "./Component/Footer";
import Navbar from "./Component/Navbar";
import NotFound from "./Component/NotFound";
import ProductList from "./Component/ProductList";
import { ProductProvider } from "./Context/ProductContext";
import Home from "./Component/Home";
const App=()=>{
  return(
    <ProductProvider>
      <Router>
        <Navbar/>
        <div className="container py-4">
          <Routes>
            <Route exact path="/" element={<Home/>}/>
            <Route path="/about" element={<About/>}/>
            <Route path="/products" element={<ProductList/>}/>
            <Route path="*" element={<NotFound/>}/>  
          </Routes>
        </div>
        <Footer/>
      </Router>
    </ProductProvider>
  )
}
export default App;