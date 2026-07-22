import { useState } from "react";

const products = [
  { id: 1, name: "iPhone 15 Pro Max", price: 29990000 },
  { id: 2, name: "AirPods Pro 2", price: 5990000 },
  { id: 3, name: "Apple Watch Series 9", price: 9990000 },
];

function ShoppingCart() {
  const [cart, setCart] = useState([]);
  const [thongBao, setThongBao] = useState("");

  const addToCart = (product) => {
    const existed = cart.find((item) => item.id === product.id);
    if (existed) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const tang = (id) => {
    setCart(cart.map((i) => (i.id === id ? { ...i, quantity: i.quantity + 1 } : i)));
  };

  const giam = (id) => {
    setCart(
      cart
        .map((i) => (i.id === id ? { ...i, quantity: i.quantity - 1 } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const xoa = (id) => {
    setCart(cart.filter((i) => i.id !== id));
  };

  const tongSoLuong = cart.reduce((sum, i) => sum + i.quantity, 0);
  const tongTien = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const datHang = () => {
    setThongBao("✅ Đặt hàng thành công! Cảm ơn bạn đã mua hàng.");
    setCart([]);
    setTimeout(() => setThongBao(""), 3000);
  };

  return (
    <div>
      <h2>Giỏ hàng hoàn chỉnh</h2>
      <p>🛒 Giỏ hàng ({tongSoLuong})</p>

      <h3>Sản phẩm</h3>
      {products.map((p) => (
        <div key={p.id}>
          {p.name} - {p.price.toLocaleString()} đ
          <button onClick={() => addToCart(p)}>Thêm vào giỏ</button>
        </div>
      ))}

      <h3>Trong giỏ</h3>
      {cart.length === 0 ? (
        <p>Giỏ hàng trống</p>
      ) : (
        cart.map((item) => (
          <div key={item.id}>
            {item.name} - SL: {item.quantity} -{" "}
            {(item.price * item.quantity).toLocaleString()} đ
            <button onClick={() => giam(item.id)}>-</button>
            <button onClick={() => tang(item.id)}>+</button>
            <button onClick={() => xoa(item.id)}>Xóa</button>
          </div>
        ))
      )}

      <h3>Tổng tiền: {tongTien.toLocaleString()} đ</h3>
      {cart.length > 0 && <button onClick={datHang}>Đặt hàng</button>}
      {thongBao && <p style={{ color: "green" }}>{thongBao}</p>}
    </div>
  );
}

export default ShoppingCart;