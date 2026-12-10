
export const dossierData = {
  himass: {
    id: "himass",
    playerName: "Himass",
    team: "Esports Tribunal",
    caseId: "FP-2026-001",
    status: "UNDER_REVIEW",
    incident: {
      category: "Suspected unfair-play violation",
      description:
        "A disputed competitive match incident requires independent review.",
      evidenceScore: 82,
      impactScore: 65,
      penaltyScore: 90,
    },
    slaTargetEpochMs: Date.now() + 3 * 60 * 60 * 1000,
  },

  tanvuu: {
    id: "tanvuu",
    playerName: "TanVuu",
    team: "Esports Tribunal",
    caseId: "FP-2026-002",
    status: "UNDER_REVIEW",
    incident: {
      category: "Competitive integrity appeal",
      description:
        "A player requests reassessment of a competitive ruling.",
      evidenceScore: 70,
      impactScore: 45,
      penaltyScore: 60,
    },
    slaTargetEpochMs: Date.now() + 5 * 60 * 60 * 1000,
  },
};

export function getDossierById(playerId) {
  return dossierData[playerId.toLowerCase()] ?? null;
}
