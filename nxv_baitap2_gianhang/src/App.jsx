import { useState } from "react";
import products from "./data/products";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

function App() {
  const [cartItems, setCartItems] = useState([]);

  const themVaoGio = (product, soLuong) => {
    setCartItems([
      ...cartItems,
      { name: product.name, price: product.price, soLuong: soLuong },
    ]);
  };

  return (
    <div style={{ padding: 30 }}>
      <h1>Gian hàng điện thoại & phụ kiện Apple</h1>
      <ProductList products={products} onAddToCart={themVaoGio} />
      <Cart cartItems={cartItems} />
    </div>
  );
}

export default App;