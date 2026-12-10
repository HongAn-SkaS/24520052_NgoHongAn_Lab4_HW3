# AI AUDIT
## HW3 – Fair-Play Appeal Tribunal

### 1. AI-Assisted Development
AI assistance was used for:
- React 19 component architecture.
- Multi-route dossier navigation.
- Derived matrix computation.
- Context-driven appeal form implementation.
- SLA countdown and Page Visibility API integration.
- Test case design and documentation.

### 2. Human Verification
The developer is responsible for:
- Reviewing generated code.
- Running the application locally.
- Verifying both player routes.
- Checking real-time form validation.
- Running automated tests and production builds.
- Reviewing accessibility and browser behavior.

### 3. Technical Compliance
| Requirement | Implementation |
|---|---|
| React 19 | Functional components and hooks |
| Routing | React Router |
| Derived state | useMemo |
| Form state | React Context |
| Form accessibility | useId and associated labels |
| Timer | Absolute timestamp calculation |
| Visibility API | visibilitychange listener |
| Cleanup | useEffect cleanup |
| Testing | Node.js test runner |

### 4. Verification Evidence
Record actual results before submission:

- Build: Pending verification
- Tests: Pending verification
- Lint: Pending verification
- Manual route testing: Pending verification
- Accessibility audit: Pending verification

### 5. Limitations
- Appeal submission currently performs frontend validation only.
- Server-side persistence has not been implemented.
- SLA server synchronization requires a trusted backend time source.
- Matrix scoring currently uses a demonstration formula and requires confirmation against official case-study scoring rules.

### 6. Conclusion
AI-generated suggestions are treated as implementation assistance rather than authoritative decisions. All final behavior must be verified against the assignment specification.