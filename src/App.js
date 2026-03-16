import { BrowserRouter, Routes, Route } from "react-router-dom";

import SchedulePage from "./pages/SchedulePage";
import ShowDetailsPage from "./pages/ShowDetailsPage";

function App() {
  return (
    <BrowserRouter>
      <div className="appShell">
        <header className="topNav">
          <div className="topNav__inner">
            <div className="topNav__title" aria-hidden="true" />
          </div>
        </header>

        <main className="appMain">
          <Routes>
            <Route path="/" element={<SchedulePage />} />
            <Route path="/show/:id" element={<ShowDetailsPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;