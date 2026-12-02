import { Link, Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import LogPage from "./pages/LogPage";
import CreateLogPage from "./pages/CreateLogPage";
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
            <li>
              <Link to="/createLog">Créer un Log</Link>
            </li>
          </ul>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/:id" element={<LogPage />} />
        <Route path="/editLog/:id" element={<EditLogPage />} />
        <Route path="/createLog" element={<CreateLogPage />} />
      </Routes>
    </>
  );
}

export default App;
