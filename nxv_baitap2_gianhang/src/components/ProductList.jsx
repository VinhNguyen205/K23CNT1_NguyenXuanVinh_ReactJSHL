import ProductItem from "./ProductItem";

function ProductList({ products, onAddToCart }) {
  return (
    <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "100%" }}>
      <thead>
        <tr>
          <th>STT</th>
          <th>Hình ảnh</th>
          <th>Tên sản phẩm</th>
          <th>Mô tả</th>
          <th>Đơn giá</th>
          <th>Số lượng</th>
          <th>Hành động</th>
        </tr>
      </thead>
      <tbody>
        {products.map((product, index) => (
          <ProductItem
            key={product.id}
            stt={index + 1}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </tbody>
    </table>
  );
}

export default ProductList;