
import { NavLink, Route, Routes, Navigate } from "react-router-dom";
import DossierView from "./DossierView";

export default function FairPlayAppealPortal() {
  return (
    <main className="portal">
      <header className="portal-header">
        <p>COMPETITIVE INTEGRITY DIVISION</p>
        <h1>Fair-Play Appeal Tribunal</h1>
        <p>Himass & TanVuu Case Review</p>
      </header>

      <nav aria-label="Player dossier navigation">
        <NavLink to="/dossier/himass">Himass Dossier</NavLink>
        {" | "}
        <NavLink to="/dossier/tanvuu">TanVuu Dossier</NavLink>
      </nav>

      <Routes>
        <Route
          path="/dossier/himass"
          element={<DossierView user="Himass" />}
        />
        <Route
          path="/dossier/tanvuu"
          element={<DossierView user="TanVuu" />}
        />
        <Route
          path="*"
          element={<Navigate to="/dossier/himass" replace />}
        />
      </Routes>
    </main>
  );
}
