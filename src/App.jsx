import "./App.css";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useParams,
} from "react-router-dom";

const users = [
  { id: 1, name: "Nazarbek", age: 17, bio: "Frontend developer" },
  { id: 2, name: "Omadbek", age: 18, bio: "Bacend developer" },
  { id: 3, name: "Murodjon", age: 18, bio: "Penetration tester" },
];

function Layout() {
  return (
    <div className="layout">
      <nav className="navbar">
        <Link to="/users" className="nav-link">
          Users
        </Link>
      </nav>
      <div className="content">
        <Routes>
          <Route path="/users" element={<Users />} />
          <Route path="/users/:id" element={<UserDetail />} />
        </Routes>
      </div>
    </div>
  );
}

function Users() {
  return (
    <div>
      <h2 className="title"> Foydalanuvchilar</h2>
      <ul className="user-list">
        {users.map((u) => (
          <li key={u.id}>
            <Link to={`/users/${u.id}`} className="user-link">
              {u.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function UserDetail() {
  const { id } = useParams();
  const user = users.find((u) => u.id === Number(id));

  if (!user) return <h2 className="not-found">User not found</h2>;

  return (
    <div className="user-card">
      <h2>{user.name}</h2>
      <p>
        <b>Yoshi:</b> {user.age}
      </p>
      <p>
        <b>Kasbi:</b> {user.bio}
      </p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}