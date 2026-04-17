import Header from "./Home/Header";
import Navbar from "./Home/Navbar";
import About from "./Home/About";
import Device from "./Home/Device.jsx";
import Age from "./Home/Age.jsx";
import Download from "./Home/Download.jsx";
import Apped from "./Home/Apped.jsx";
import Footer from "./Home/Footer.jsx";
import Cart from "./Cart.jsx";
import { CartProvider } from "react-use-cart";

function App() {

    const person = [
         {firstName: "ahmed", lastName: "ali",    color: "red",   id:1 },
         {firstName: "sayed", lastName: "fares",  color: "green", id:2 },
         {firstName: "gamal", lastName: "omar",   color: "blue",  id:3 },
         {firstName: "ezz",   lastName: "kareem", color: "yellow",id:4 },
         {firstName: "mariam",lastName: "ahmed",  color: "brown", id:5 }
    ];

    

    return (
        <CartProvider>
            <Navbar />
            <Header/>
            <About />
            <Device />
            <Age />
            <Download />
            <Apped />
            <Footer />
            <Cart allData={person} />
        
        </CartProvider>
    )
}


export default App; 