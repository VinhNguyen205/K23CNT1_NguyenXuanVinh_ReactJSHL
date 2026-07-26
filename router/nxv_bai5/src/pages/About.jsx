import { useNavigate, useParams } from "react-router-dom";

const items = [
  { id: 1, name: "Vinh" },
  { id: 2, name: "Binh" },
  { id: 3, name: "Linh" },
];

function About() {
  const navigate = useNavigate();
  const { id } = useParams();

  const item = items.find((i) => i.id === Number(id));

  const handleClick = () => navigate("/");

  return (
    <div>
      <p>Tôi là trang About</p>
      {item ? (
        <p>Tôi đã nhận tham số: id = {item.id}, name = {item.name}</p>
      ) : (
        <p>Không tìm thấy dữ liệu</p>
      )}
      <button onClick={handleClick}>Về Trang Chủ</button>
    </div>
  );
}

export default About;