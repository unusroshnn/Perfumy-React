import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import Product from "./components/Product";
import About from "./components/About";
import Footer from"./components/Footer";


function App() {
    return (
        <div>
            <Navbar></Navbar>
            <SearchBar></SearchBar>
            <Product></Product>
            <About></About>
            <Footer></Footer>
        </div>
    )
}
export default App;
