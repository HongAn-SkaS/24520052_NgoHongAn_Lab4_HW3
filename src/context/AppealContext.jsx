
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { validateAppeal } from "../utils/validateAppeal";

const AppealContext = createContext(null);

const initialValues = {
  reason: "",
  evidence: "",
  email: "",
};

export function AppealProvider({ children }) {
  const [values, setValues] = useState(initialValues);
  const [submitted, setSubmitted] = useState(false);

  const errors = useMemo(
    () => validateAppeal(values),
    [values]
  );

  const updateField = useCallback((field, value) => {
    setValues((current) => ({
      ...current,
      [field]: value,
    }));
  }, []);

  const submitAppeal = useCallback(() => {
    setSubmitted(true);

    if (Object.keys(validateAppeal(values)).length > 0) {
      return false;
    }

    return true;
  }, [values]);

  const contextValue = useMemo(
    () => ({
      values,
      errors,
      submitted,
      updateField,
      submitAppeal,
    }),
    [values, errors, submitted, updateField, submitAppeal]
  );

  return (
    <AppealContext.Provider value={contextValue}>
      {children}
    </AppealContext.Provider>
  );
}

export function useAppeal() {
  const context = useContext(AppealContext);

  if (!context) {
    throw new Error("useAppeal must be used inside AppealProvider.");
  }

  return context;
}
