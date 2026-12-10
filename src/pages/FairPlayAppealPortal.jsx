
import { NavLink, Navigate, Route, Routes, useParams } from "react-router-dom";
import { AppealProvider } from "../context/AppealContext.jsx";
import DossierView from "./DossierView.jsx";

function DossierRoute() {
  const { playerID } = useParams();

  return (
    <AppealProvider>
      <DossierView user={playerID} />
    </AppealProvider>
  );
}

export default function FairPlayAppealPortal() {
  return (
    <main className="portal">
      <header className="portal-header">
        <p className="eyebrow">FAIR-PLAY APPEAL TRIBUNAL</p>
        <h1>Player Appeal Portal</h1>
        <p>Review competitive integrity cases and submit an appeal.</p>
      </header>

      <nav aria-label="Player dossiers">
        <NavLink to="/dossier/himass">Himass</NavLink>
        <NavLink to="/dossier/tanvuu">TanVuu</NavLink>
      </nav>

      <Routes>
        <Route path="/dossier/:playerID" element={<DossierRoute />} />
        <Route path="*" element={<Navigate to="/dossier/himass" replace />} />
      </Routes>
    </main>
  );
}
