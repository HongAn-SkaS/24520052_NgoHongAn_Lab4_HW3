
import { useMemo } from "react";
import { getDossierById } from "../data/dossierData";
import { computeMatrix } from "../utils/computeMatrix";
import AppealForm from "../components/AppealForm";
import SlaCountdown from "../components/SlaCountdown";

export default function DossierView({ user }) {
  const dossierData = getDossierById(user);

  const matrix = useMemo(
    () => computeMatrix(dossierData),
    [dossierData]
  );

  if (!dossierData) {
    return (
      <section aria-labelledby="not-found-title">
        <h2 id="not-found-title">Dossier Not Found</h2>
        <p>No matching player dossier exists.</p>
      </section>
    );
  }

  return (
    <section aria-labelledby="dossier-title">
      <header>
        <p>CASE ID: {dossierData.caseId}</p>
        <h2 id="dossier-title">{dossierData.playerName}</h2>
        <p>Status: {dossierData.status}</p>
      </header>

      <article aria-labelledby="incident-title">
        <h3 id="incident-title">Incident Report</h3>
        <dl>
          <dt>Category</dt>
          <dd>{dossierData.incident.category}</dd>

          <dt>Description</dt>
          <dd>{dossierData.incident.description}</dd>
        </dl>
      </article>
      <article aria-labelledby="sla-section-title">
  <h3 id="sla-section-title">Service Level Agreement</h3>

  <SlaCountdown
    targetEpochMs={dossierData.slaTargetEpochMs}
    serverOffsetMs={0}
  />
</article>

      <article aria-labelledby="matrix-title">
        <h3 id="matrix-title">Disproportionality Derived Matrix</h3>

        <dl>
          <dt>Evidence Score</dt>
          <dd>{matrix.evidenceScore}</dd>

          <dt>Impact Score</dt>
          <dd>{matrix.impactScore}</dd>

          <dt>Penalty Score</dt>
          <dd>{matrix.penaltyScore}</dd>

          <dt>Proportionality Score</dt>
          <dd>
            <output>{matrix.proportionalityScore}%</output>
          </dd>

          <dt>Assessment</dt>
          <dd>{matrix.assessment}</dd>
        </dl>
      </article>
      <article aria-labelledby="appeal-title">
  <h3 id="appeal-title">Appeal Submission</h3>
  <AppealForm />
</article>
    </section>
  );
}
