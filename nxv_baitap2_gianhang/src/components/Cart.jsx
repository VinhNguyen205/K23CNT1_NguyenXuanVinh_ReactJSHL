function Cart({ cartItems }) {
  const tongTien = cartItems.reduce(
    (sum, item) => sum + item.price * item.soLuong,
    0
  );

  return (
    <div style={{ marginTop: 30 }}>
      <h2>Giỏ hàng</h2>
      {cartItems.length === 0 ? (
        <p>Chưa có sản phẩm nào trong giỏ.</p>
      ) : (
        <ul>
          {cartItems.map((item, index) => (
            <li key={index}>
              {item.name} - SL: {item.soLuong} -{" "}
              {(item.price * item.soLuong).toLocaleString()} đ
            </li>
          ))}
        </ul>
      )}
      <h3>Tổng tiền: {tongTien.toLocaleString()} đ</h3>
    </div>
  );
}

export default Cart;