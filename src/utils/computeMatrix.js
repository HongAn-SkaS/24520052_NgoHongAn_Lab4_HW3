
export function computeMatrix(dossierData) {
  if (!dossierData) return null;

  const { evidenceScore, impactScore, penaltyScore } =
    dossierData.incident;

  const proportionalityScore = Math.round(
    ((evidenceScore + impactScore) / 2) / Math.max(penaltyScore, 1) * 100
  );

  return {
    evidenceScore,
    impactScore,
    penaltyScore,
    proportionalityScore,
    assessment:
      proportionalityScore >= 80
        ? "PROPORTIONAL"
        : proportionalityScore >= 50
          ? "REQUIRES_REVIEW"
          : "DISPROPORTIONATE",
  };
}
