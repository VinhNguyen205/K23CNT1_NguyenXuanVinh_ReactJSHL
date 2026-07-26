import { Link } from "react-router-dom";

const items = [
  { id: 1, name: "Vinh" },
  { id: 2, name: "Binh" },
  { id: 3, name: "Linh" },
];

function Home() {
  return (
    <div>
      <p>Tôi là trang home</p>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <Link to={`/about/${item.id}`}>{item.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Home;