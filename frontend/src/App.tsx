import { Link, Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import LogPage from "./pages/LogPage";
import EditLogPage from "./pages/EditLogPage";

function App() {
  return (
    <>
      <header>
        <nav>
          <ul>
            <li>
              <Link to="/">Back to la maison !</Link>
            </li>
          </ul>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/:id" element={<LogPage />} />
        <Route path="/edit-log/:id" element={<EditLogPage />} />
      </Routes>
    </>
  );
}

export default App;
