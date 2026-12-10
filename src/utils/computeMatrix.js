
export function computeMatrix(dossierData) {
  if (!dossierData?.incident) return null;

  const {
    evidenceScore,
    impactScore,
    penaltyScore,
  } = dossierData.incident;

  const averageSupportScore = (evidenceScore + impactScore) / 2;

  const proportionalityScore =
    penaltyScore <= 0
      ? 100
      : Math.min(
          100,
          Math.round((averageSupportScore / penaltyScore) * 100)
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
