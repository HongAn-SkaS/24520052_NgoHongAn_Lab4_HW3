
import { useId } from "react";
import { useAppeal } from "../context/AppealContext";

export default function AppealForm() {
  const id = useId();
  const {
    values,
    errors,
    submitted,
    updateField,
    submitAppeal,
  } = useAppeal();

  const handleSubmit = (event) => {
    event.preventDefault();

    if (submitAppeal()) {
      // Local demonstration only; backend integration comes later.
      return;
    }
  };

  return (
    <section aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`}>Submit Fair-Play Appeal</h3>

      <form onSubmit={handleSubmit} noValidate>
        <p>
          <label htmlFor={`${id}-reason`}>Appeal Reason</label>
          <textarea
            id={`${id}-reason`}
            name="reason"
            value={values.reason}
            onChange={(event) => updateField("reason", event.target.value)}
            aria-invalid={Boolean(errors.reason)}
            aria-describedby={errors.reason ? `${id}-reason-error` : undefined}
          />
          {errors.reason && (
            <output id={`${id}-reason-error`} aria-live="polite">
              {errors.reason}
            </output>
          )}
        </p>

        <p>
          <label htmlFor={`${id}-evidence`}>Supporting Evidence</label>
          <textarea
            id={`${id}-evidence`}
            name="evidence"
            value={values.evidence}
            onChange={(event) => updateField("evidence", event.target.value)}
            aria-invalid={Boolean(errors.evidence)}
            aria-describedby={errors.evidence ? `${id}-evidence-error` : undefined}
          />
          {errors.evidence && (
            <output id={`${id}-evidence-error`} aria-live="polite">
              {errors.evidence}
            </output>
          )}
        </p>

        <p>
          <label htmlFor={`${id}-email`}>Contact Email</label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            value={values.email}
            onChange={(event) => updateField("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${id}-email-error` : undefined}
          />
          {errors.email && (
            <output id={`${id}-email-error`} aria-live="polite">
              {errors.email}
            </output>
          )}
        </p>

        <button type="submit">Submit Appeal</button>

        {submitted && Object.keys(errors).length === 0 && (
          <output aria-live="polite">
            Appeal validated successfully. Ready for submission.
          </output>
        )}
      </form>
    </section>
  );
}
