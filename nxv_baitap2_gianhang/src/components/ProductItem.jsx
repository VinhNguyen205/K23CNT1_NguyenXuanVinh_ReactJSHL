import { useState } from "react";

function ProductItem({ product, stt, onAddToCart }) {
  const [soLuong, setSoLuong] = useState(1);

  const tang = () => setSoLuong(soLuong + 1);
  const giam = () => {
    if (soLuong > 1) setSoLuong(soLuong - 1);
  };
  const doiSoLuong = (e) => {
    const value = Number(e.target.value);
    setSoLuong(value < 1 ? 1 : value);
  };

  const themVaoGio = () => {
    onAddToCart(product, soLuong);
  };

  return (
    <tr>
      <td>{stt}</td>
      <td>
        <img src={product.image} alt={product.name} width={80} />
      </td>
      <td>{product.name}</td>
      <td>{product.description}</td>
      <td>{product.price.toLocaleString()} đ</td>
      <td>
        <button onClick={giam}>-</button>
        <input
          type="number"
          value={soLuong}
          onChange={doiSoLuong}
          min={1}
          style={{ width: 50, textAlign: "center", margin: "0 5px" }}
        />
        <button onClick={tang}>+</button>
      </td>
      <td>
        <button onClick={themVaoGio}>Thêm vào giỏ</button>
      </td>
    </tr>
  );
}

export default ProductItem;