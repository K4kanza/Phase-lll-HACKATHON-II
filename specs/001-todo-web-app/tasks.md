---

description: "Task list for Phase II Todo Web Application"
---

# Tasks: Todo Web Application

**Input**: Design documents from `/specs/001-todo-web-app/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: The examples below include test tasks. Tests are OPTIONAL - only include them if explicitly requested in the feature specification.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root
- **Web app**: `backend/src/`, `frontend/src/`
- **Mobile**: `api/src/`, `ios/src/` or `android/src/`
- Paths shown below assume web app structure - adjust based on plan.md structure

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Create backend directory structure per implementation plan
- [x] T002 Initialize Python project with FastAPI, SQLModel, and Neon PostgreSQL dependencies in backend/requirements.txt
- [x] T003 [P] Configure linting and formatting tools (black, ruff) for backend
- [x] T004 Create frontend directory structure per implementation plan
- [x] T005 Initialize Next.js project with TypeScript in frontend/package.json
- [x] T006 [P] Configure linting and formatting tools (ESLint, Prettier) for frontend

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

Examples of foundational tasks (adjust based on your project and current phase):

- [x] T007 Setup Neon PostgreSQL connection in backend/src/database/connection.py
- [x] T008 [P] Implement Better Auth integration in backend/src/api/auth.py
- [x] T009 Create base models/entities that all stories depend on
- [x] T010 Configure error handling and logging infrastructure in backend
- [x] T011 Setup environment configuration management in both backend and frontend
- [x] T012 Verify phase compliance with constitution technology matrix
- [x] T013 Create User model in backend/src/models/user.py
- [x] T014 Create Todo model in backend/src/models/todo.py
- [x] T015 Setup database migration framework (Alembic) in backend

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - User Registration and Login (Priority: P1) 🎯 MVP

**Goal**: Enable new users to sign up for an account and existing users to sign in to access their todos.

**Independent Test**: Can be fully tested by registering a new user, signing in, and verifying access to the application dashboard. Delivers the core value of secure personal todo management.

### Tests for User Story 1 (OPTIONAL - only if tests requested) ⚠️

- [ ] T016 [P] [US1] Contract test for auth endpoints in backend/tests/contract/test_auth.py
- [ ] T017 [P] [US1] Integration test for user registration flow in backend/tests/integration/test_auth.py

### Implementation for User Story 1

- [x] T018 [P] [US1] Create User model in backend/src/models/user.py
- [x] T019 [US1] Implement UserService in backend/src/services/user_service.py
- [x] T020 [US1] Implement auth endpoints (signup/signin) in backend/src/api/auth.py
- [x] T021 [US1] Add validation and error handling for auth endpoints
- [x] T022 [US1] Create signup page component in frontend/src/pages/signup.tsx
- [x] T023 [US1] Create signin page component in frontend/src/pages/signin.tsx
- [x] T024 [US1] Implement auth state handling in frontend/src/hooks/useAuth.ts
- [x] T025 [US1] Implement API communication for auth in frontend/src/utils/api.ts

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Todo Management (Priority: P1)

**Goal**: Allow authenticated users to create, view, update, and delete their personal todos with the ability to mark them as complete/incomplete.

**Independent Test**: Can be fully tested by creating a new todo, viewing the list, updating a todo, marking it complete, and deleting it. Delivers the primary value of task management.

### Tests for User Story 2 (OPTIONAL - only if tests requested) ⚠️

- [ ] T026 [P] [US2] Contract test for todos endpoints in backend/tests/contract/test_todos.py
- [ ] T027 [P] [US2] Integration test for todo management flow in backend/tests/integration/test_todos.py

### Implementation for User Story 2

- [x] T028 [P] [US2] Create Todo model in backend/src/models/todo.py
- [x] T029 [US2] Implement TodoService in backend/src/services/todo_service.py
- [x] T030 [US2] Implement todos API endpoints (CRUD operations) in backend/src/api/todos.py
- [x] T031 [US2] Add user-scoped data access enforcement in backend
- [x] T032 [US2] Create TodoList component in frontend/src/components/todos/TodoList.tsx
- [x] T033 [US2] Create TodoItem component in frontend/src/components/todos/TodoItem.tsx
- [x] T034 [US2] Create TodoForm component in frontend/src/components/todos/TodoForm.tsx
- [x] T035 [US2] Create todos page in frontend/src/pages/todos/index.tsx
- [x] T036 [US2] Implement API communication for todos in frontend/src/utils/api.ts
- [x] T037 [US2] Add auth middleware for protected routes in backend/src/middleware/auth.py

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Todo Editing (Priority: P2)

**Goal**: Allow authenticated users to edit the details of their existing todos.

**Independent Test**: Can be fully tested by creating a todo, editing its content, and verifying the changes are saved and reflected in the list. Enhances the core todo management functionality.

### Tests for User Story 3 (OPTIONAL - only if tests requested) ⚠️

- [ ] T038 [P] [US3] Contract test for todo update endpoint in backend/tests/contract/test_todos.py
- [ ] T039 [P] [US3] Integration test for todo editing flow in backend/tests/integration/test_todos.py

### Implementation for User Story 3

- [ ] T040 [P] [US3] Enhance TodoForm component to support editing in frontend/src/components/todos/TodoForm.tsx
- [ ] T041 [US3] Add edit functionality to TodoItem component in frontend/src/components/todos/TodoItem.tsx
- [ ] T042 [US3] Update TodoService to handle edit operations in backend/src/services/todo_service.py
- [ ] T043 [US3] Enhance todos API endpoints to support editing in backend/src/api/todos.py

**Checkpoint**: At this point, User Stories 1, 2 AND 3 should all be independently functional

---

## Phase 6: User Story 4 - Responsive UI Experience (Priority: P2)

**Goal**: Ensure users can access and use the todo application effectively on both desktop and mobile devices.

**Independent Test**: Can be fully tested by accessing the application on different screen sizes and verifying that the interface adapts appropriately. Improves user accessibility and reach.

### Tests for User Story 4 (OPTIONAL - only if tests requested) ⚠️

- [ ] T044 [P] [US4] Responsive UI tests in frontend/tests/ui/responsive.test.tsx

### Implementation for User Story 4

- [x] T045 [P] [US4] Create responsive layout component in frontend/src/components/layout/Layout.tsx
- [x] T046 [US4] Add responsive styles to TodoList component in frontend/src/components/todos/TodoList.tsx
- [x] T047 [US4] Add responsive styles to TodoItem component in frontend/src/components/todos/TodoItem.tsx
- [x] T048 [US4] Add responsive styles to TodoForm component in frontend/src/components/todos/TodoForm.tsx
- [ ] T049 [US4] Add responsive styles to auth forms in frontend/src/components/auth/
- [x] T050 [US4] Implement responsive navigation in frontend/src/components/layout/

**Checkpoint**: All user stories should now be independently functional with responsive UI

---

[Add more user story phases as needed, following the same pattern]

---

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T051 [P] Documentation updates in docs/
- [x] T052 Code cleanup and refactoring
- [ ] T053 Performance optimization across all stories
- [ ] T054 [P] Additional unit tests (if requested) in tests/unit/
- [x] T055 Security hardening
- [ ] T056 Run quickstart.md validation
- [x] T057 Handle frontend error and empty states in frontend/src/components/
- [x] T058 Implement toggle todo completion functionality in frontend/src/components/todos/TodoItem.tsx
- [x] T059 Integrate frontend with backend API for all features in frontend/src/utils/api.ts
- [x] T060 Implement auth flow integration in frontend/src/pages/_app.tsx

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - May integrate with US1 but should be independently testable
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - May integrate with US1/US2 but should be independently testable
- **User Story 4 (P4)**: Can start after Foundational (Phase 2) - Integrates with all previous stories

### Within Each User Story

- Tests (if included) MUST be written and FAIL before implementation
- Models before services
- Services before endpoints
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- All tests for a user story marked [P] can run in parallel
- Models within a story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Launch all tests for User Story 1 together (if tests requested):
Task: "Contract test for auth endpoints in backend/tests/contract/test_auth.py"
Task: "Integration test for user registration flow in backend/tests/integration/test_auth.py"

# Launch all models for User Story 1 together:
Task: "Create User model in backend/src/models/user.py"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Add User Story 4 → Test independently → Deploy/Demo
6. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify tests fail before implementing
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence