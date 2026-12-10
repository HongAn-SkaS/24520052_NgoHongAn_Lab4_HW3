# AI FAILURE AUDIT
## Architecture and Failure Analysis

### 1. Routing Risks
**Potential failure:** Invalid player IDs may render an empty or incorrect dossier.

**Mitigation:** Validate dossier lookup results and provide a not-found state.

### 2. Derived Matrix Risks
**Potential failure:** Incorrect input values or a zero penalty score can produce misleading proportionality results.

**Mitigation:** Validate scoring inputs, define score boundaries and test edge cases. The current formula is provisional and must be checked against the official specification.

### 3. Appeal Form Risks
**Potential failure:** Client-side validation can be bypassed. Form state can also become stale if asynchronous submission is introduced without proper handling.

**Mitigation:** Validate again on the backend, enforce server-side authorization and handle asynchronous request states explicitly.

### 4. SLA Timer Risks
**Potential failure:** setInterval does not guarantee exact execution timing. Client system clocks may also be incorrect or manipulated.

**Mitigation:**
- Calculate remaining time from an absolute deadline.
- Resynchronize when the page becomes visible.
- Apply a server-provided clock offset.
- Treat the backend deadline as authoritative.
- Clean up intervals and event listeners.

### 5. React Effect Risks
**Potential failure:** Missing dependencies or incomplete cleanup may cause stale closures and duplicated listeners.

**Mitigation:** Review effect dependencies, cleanup functions and StrictMode behavior.

### 6. Accessibility Risks
**Potential failure:** Missing labels, unclear validation messages and insufficient keyboard accessibility.

**Mitigation:** Use useId(), associated labels, aria-invalid, aria-describedby and keyboard testing.

### 7. Data Integrity Risks
**Potential failure:** Static mock data can be mistaken for verified competitive evidence.

**Mitigation:** Clearly distinguish demonstration data from authoritative case records.

### 8. Security Risks
**Potential failure:** Trusting client-side appeal decisions or accepting unvalidated evidence submissions.

**Mitigation:** Enforce server-side validation, authentication, authorization, input sanitization and evidence integrity checks.

### 9. Remaining Limitations
- No production backend integration yet.
- No persistent appeal database yet.
- No authenticated tribunal workflow yet.
- SLA synchronization depends on backend integration.
- Scoring rules require confirmation from the official case specification.

### 10. Final Assessment
The frontend architecture provides a foundation for the Fair-Play Appeal Tribunal. Production readiness requires backend enforcement, verified scoring rules, integration testing and security review.