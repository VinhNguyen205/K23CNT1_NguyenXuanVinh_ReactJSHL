import { useState } from "react";

function ThongBao({ label, message }) {
  const [hienThi, setHienThi] = useState(false);

  const clickHandler = () => {
    setHienThi(true);
  };

  return (
    <div>
      <button onClick={clickHandler}>{label}</button>
      {hienThi && <p>{message}</p>}
    </div>
  );
}

export default ThongBao;