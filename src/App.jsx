import{Routes,Route}
from'react-router-dom';
import Navbar from'./components/Navbar';
import Home from'./pages/Home';
import ProductDetails from'./pages/ProductDetails';
import Cart from'./pages/Cart';
import Wishlist from'./pages/Wishlist';
import NotFound from'./pages/NotFound';
export default function App(){
    return <><Navbar/>
    <main className="container">
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/product/:id" element={<ProductDetails/>}/>
            <Route path="/cart" element={<Cart/>}/>
            <Route path="/wishlist" element={<Wishlist/>}/>
            <Route path="*" element={<NotFound/>}/>
            </Routes>
            </main>
            <footer>
                <b>nova.</b>
                <span>Thoughtful finds for everyday living.</span>
                <span>© {new Date().getFullYear()} Nova Store</span>
                </footer>
                </>}
