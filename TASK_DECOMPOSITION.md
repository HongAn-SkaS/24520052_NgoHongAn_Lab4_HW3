# TASK DECOMPOSITION
## HW3 – Full-Stack Esports Fair-Play Appeal Tribunal

### 1. Project Objective
Build a React 19 + Vite + ES2024 Fair-Play Appeal Portal for Himass and TanVuu, featuring multi-route dossiers, a context-driven appeal form, a derived disproportionality matrix, and a zero-drift SLA countdown.

### 2. Work Breakdown Structure (WBS)

| WBS | Phase | Tasks | Deliverables |
|---|---|---|---|
| 1.0 | Project Setup | Initialize Vite, React 19, dependencies and project rules | Project configuration |
| 2.0 | Architecture | Define domain models, dossier data and application structure | Data contracts |
| 3.0 | Routing | Implement Himass and TanVuu dossier routes | FairPlayAppealPortal.jsx |
| 4.0 | Dossier UI | Build reusable dossier components | DossierView.jsx |
| 5.0 | Derived Matrix | Implement computeMatrix() and useMemo() | Disproportionality Matrix |
| 6.0 | Appeal Engine | Build context-driven appeal form and validation | AppealContext / AppealForm |
| 7.0 | SLA Timer | Implement absolute timestamp countdown and visibilitychange resynchronization | useAppealSlaTimer.js |
| 8.0 | Integration | Integrate routing, dossiers, forms and timer | Integrated Portal |
| 9.0 | Quality Assurance | Test validation, routing, timer, accessibility and edge cases | Test suite |
| 10.0 | Documentation | Complete AI_AUDIT.md and AI_FAILURE_AUDIT.md | Audit documentation |
| 11.0 | Final Verification | Run lint, tests, build and Git history audit | Verified submission |

### 3. Technical Constraints
- React 19 + Vite + ES2024.
- No legacy React APIs or window.alert.
- Semantic HTML; avoid unnecessary div elements.
- Every input/select must have an associated label using useId().
- Immutable state updates only.
- Never synchronize derived filter/sort state inside useEffect.
- Every effect involving timers, listeners or fetch requests must implement cleanup.
- SLA countdown must derive remaining time from absolute timestamps.
- Visibility changes must trigger timer resynchronization.

### 4. Git Commit Plan

Target: At least 12 meaningful commits.

1. chore: initialize React 19 and Vite project
2. docs: add project rules and task decomposition
3. feat: define fair-play domain contracts and dossier data
4. feat: implement multi-route dossier navigation
5. feat: build reusable dossier interface
6. feat: implement disproportionality matrix computation
7. feat: create appeal context and form engine
8. feat: implement real-time appeal validation
9. feat: implement zero-drift SLA countdown hook
10. feat: add visibilitychange timer resynchronization
11. feat: integrate complete fair-play appeal portal
12. test: add routing, form and timer tests
13. docs: complete AI usage and failure audit
14. chore: finalize quality checks and submission

### 5. Definition of Done
- Both Himass and TanVuu dossiers work correctly.
- Derived matrix is computed using useMemo().
- Appeal form validates fields in real time.
- SLA timer uses absolute timestamps and resynchronizes after tab visibility changes.
- Effects clean up all registered resources.
- Accessibility and semantic HTML requirements are satisfied.
- AI_AUDIT.md and AI_FAILURE_AUDIT.md are complete.
- Lint, tests and production build pass.
- Git history contains more than 10 meaningful commits.