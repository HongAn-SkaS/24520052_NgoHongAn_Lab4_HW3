
import { useContext } from "react";
import { AppealContext } from "./AppealContext";

export function useAppeal() {
  const context = useContext(AppealContext);

  if (!context) {
    throw new Error("useAppeal must be used inside AppealProvider.");
  }

  return context;
}
