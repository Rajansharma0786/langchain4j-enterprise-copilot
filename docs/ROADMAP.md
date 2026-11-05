# Development roadmap

This is an ordered 90-session backlog, starting November 5, 2026. Target cadence: one meaningful session per day at 20:00 Asia/Kolkata. Tasks are planned, not shipped claims. Move an item to done only after its acceptance criteria and checks pass. Split a larger item across sessions when necessary; record the actual scope rather than pretending the original plan was completed.

Every session should deliver a working behavior, a regression fix, useful tests, or documentation that makes an implemented feature reproducible. A code change needs appropriate tests; documentation needs commands and links checked. Empty commits, timestamp edits, and backdated work are excluded.

## Reliability and reproducible setup

- [x] Day 01: Fix streaming response validation and terminal cleanup; add 15 regression tests.
- [ ] Day 02: Establish a reproducible frontend install and build; record any baseline failures.
- [ ] Day 03: Add CI for the streaming regression suite and frontend build.
- [ ] Day 04: Inventory backend tests and document services required by each test category.
- [ ] Day 05: Move local database credentials to environment configuration and document examples.
- [ ] Day 06: Validate empty and overlong chat messages at the API boundary.
- [ ] Day 07: Add consistent API validation errors and document their response schema.
- [ ] Day 08: Validate document upload size and supported file types.
- [ ] Day 09: Add upload validation tests with invalid and empty fixtures.
- [ ] Day 10: Add frontend upload progress and actionable failure messages.
- [ ] Day 11: Handle stream cancellation when the user leaves chat.
- [ ] Day 12: Test disconnects, retries, and stream cancellation.
- [ ] Day 13: Document the chat and upload API contracts with runnable examples.
- [ ] Day 14: Publish a baseline demo walkthrough with actual screenshots and known limits.

## Authentication and authorization

- [ ] Day 15: Write an authentication threat model and choose a session strategy.
- [ ] Day 16: Add the authentication persistence model and migration.
- [ ] Day 17: Implement password hashing and a focused credential verification test.
- [ ] Day 18: Implement login with explicit failure responses.
- [ ] Day 19: Implement logout or token revocation for the chosen session strategy.
- [ ] Day 20: Add server-side authentication guards to chat routes.
- [ ] Day 21: Add server-side authentication guards to upload routes.
- [ ] Day 22: Resolve user roles from the authenticated principal.
- [ ] Day 23: Remove trust in client-selected roles for protected access.
- [ ] Day 24: Add cross-role document retrieval denial tests.
- [ ] Day 25: Add account lockout or login throttling with tests.
- [ ] Day 26: Connect the frontend login screen to authenticated sessions.
- [ ] Day 27: Implement expired-session UX without silent request loops.
- [ ] Day 28: Document authentication setup, role provisioning, and residual risks.

## Document lifecycle

- [ ] Day 29: Define a versioned document metadata contract.
- [ ] Day 30: Add document listing scoped to authenticated roles.
- [ ] Day 31: Add pagination and stable ordering to document listing.
- [ ] Day 32: Build the authorized document list screen.
- [ ] Day 33: Add document detail and provenance metadata.
- [ ] Day 34: Detect duplicate uploads using content hashes.
- [ ] Day 35: Add explicit active and archived document states.
- [ ] Day 36: Implement document archival with authorization checks.
- [ ] Day 37: Exclude archived chunks from retrieval and test it.
- [ ] Day 38: Add version replacement behavior with an explicit transaction.
- [ ] Day 39: Surface ingestion failures with a recoverable status.
- [ ] Day 40: Add document administration controls in the frontend.
- [ ] Day 41: Test version replacement and archival through API integration tests.
- [ ] Day 42: Document the lifecycle and demonstrate an end-to-end upload scenario.

## RAG quality and evaluation

- [ ] Day 43: Create a small synthetic question-and-document evaluation dataset.
- [ ] Day 44: Add an offline retrieval evaluation runner.
- [ ] Day 45: Measure and record baseline recall for the evaluation dataset.
- [ ] Day 46: Make chunk size configurable with validation.
- [ ] Day 47: Make chunk overlap configurable and test boundaries.
- [ ] Day 48: Preserve document identity and source locations through chunking.
- [ ] Day 49: Return retrieval source references in the answer contract.
- [ ] Day 50: Render source references in the chat UI.
- [ ] Day 51: Add top-k retrieval configuration with safe limits.
- [ ] Day 52: Add a minimum relevance threshold and no-evidence response.
- [ ] Day 53: Evaluate retrieval with different chunk configurations.
- [ ] Day 54: Add adversarial document and prompt-injection fixtures.
- [ ] Day 55: Test that restricted sources never appear in citations.
- [ ] Day 56: Publish measured retrieval results with reproducible commands.

## Operations and observability

- [ ] Day 57: Add liveness and readiness checks with explicit dependencies.
- [ ] Day 58: Add correlation IDs to API requests and errors.
- [ ] Day 59: Record model call duration without logging document contents.
- [ ] Day 60: Add a tool execution audit event model.
- [ ] Day 61: Audit denied document access without sensitive payloads.
- [ ] Day 62: Add an authorized audit-log listing endpoint.
- [ ] Day 63: Build a basic audit-log viewer.
- [ ] Day 64: Add bounded timeouts around model requests.
- [ ] Day 65: Handle model unavailability with clear recoverable errors.
- [ ] Day 66: Add request throttling for resource-heavy endpoints.
- [ ] Day 67: Document backup and restore for persisted application data.
- [ ] Day 68: Add a tested database migration path.
- [ ] Day 69: Create a minimal container build for the backend.
- [ ] Day 70: Create a minimal container build for the frontend.

## Delivery and portfolio presentation

- [ ] Day 71: Create a Docker Compose development stack with health checks.
- [ ] Day 72: Document model downloads and resource requirements.
- [ ] Day 73: Add a fresh-machine quickstart verification checklist.
- [ ] Day 74: Run the quickstart and fix the first reproducibility failure.
- [ ] Day 75: Add a synthetic seed-data command with no private documents.
- [ ] Day 76: Add an end-to-end smoke test for login and chat.
- [ ] Day 77: Add an end-to-end smoke test for upload and authorized retrieval.
- [ ] Day 78: Test keyboard access in the main chat flow.
- [ ] Day 79: Improve chat loading, empty, and error states.
- [ ] Day 80: Improve document management empty and error states.
- [ ] Day 81: Measure frontend production bundle size and record the baseline.
- [ ] Day 82: Fix a measured performance bottleneck and compare results.
- [ ] Day 83: Capture current screenshots from the working application.
- [ ] Day 84: Write a case study with architecture decisions and measured results.
- [ ] Day 85: Review setup commands and API documentation against current code.
- [ ] Day 86: Document limitations and distinguish demo features from production guarantees.
- [ ] Day 87: Prepare a tagged release with a changelog and reproducible instructions.
- [ ] Day 88: Verify the release from a clean checkout.
- [ ] Day 89: Refresh the repository landing page with demo and documentation links.
- [ ] Day 90: Review remaining issues and write the next prioritized development roadmap.
