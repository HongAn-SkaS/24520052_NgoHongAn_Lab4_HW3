1. STACK: React 19 + Vite + ES2024 
2. NO LEGACY APIS: Ban class extends React.Component,
   ReactDOM.render, defaultProps, keyCode, window.alert.
3. ZERO DIV-SOUP: Use <main>, <section>, <article>,
   <header>, <dl>, <dt>, <dd>, <figure>, <output>.
4. A11Y FORMS: Pair every <input>/<select> with
   <label htmlFor={id}> using React 19 useId().
5. STATE HYGIENE: Immutable updates only. Never sync
   derived filter/sort state inside useEffect.
6. EFFECT CLEANUP: Every timer, listener, or fetch in
   useEffect MUST return a cleanup / AbortController.

# PROJECT RULES
## HW3 – Fair-Play Appeal Tribunal

### 1. Stack
- React 19
- Vite
- ES2024
- JavaScript ES Modules

### 2. Forbidden APIs
- No class extends React.Component.
- No ReactDOM.render.
- No defaultProps.
- No keyCode.
- No window.alert.

### 3. Semantic HTML
- Avoid unnecessary div elements.
- Prefer main, section, article, header, dl, dt, dd, figure and output.
- Maintain meaningful document structure.

### 4. Accessibility
- Every input and select must have an associated label.
- Use React 19 useId() for form control IDs.
- Maintain keyboard accessibility and visible focus states.
- Provide accessible validation feedback.

### 5. State Management
- Use immutable state updates.
- Never synchronize derived filter or sort state inside useEffect.
- Use useMemo for expensive derived computations.

### 6. Effects and Cleanup
- Every timer, event listener and fetch inside useEffect must implement cleanup.
- Use AbortController for cancellable fetch requests.
- Prevent stale asynchronous updates.

### 7. Required Architecture
- Multi-route dossiers for Himass and TanVuu.
- Reusable DossierView component.
- Context-driven Appeal Form Engine.
- Real-time field validation.
- Disproportionality Derived Matrix.
- useAppealSlaTimer() with absolute timestamps.
- visibilitychange resynchronization.

### 8. Documentation
- TASK_DECOMPOSITION.md
- PROJECT_RULES.md
- AI_AUDIT.md
- AI_FAILURE_AUDIT.md

### 9. Git
- More than 10 meaningful commits.
- Use conventional commit messages.
- Verify git status after each major milestone.