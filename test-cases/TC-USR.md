# Users — test cases

Module: `/full-stack-testing/users/` · Automated in `tests/04_fullstack/users.spec.ts`
Source of expected values: QA Practice `users-manager.tsx` and `user-dialog.tsx` at revision 4787aac.

> **Fake answers.** The online database is shared, so the tests answer the calls of the page themselves (`fakeUserApi`). No user is created.

## TC-USR-001 — The page shows the users
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** The API has two users: Tom Baker and Mia Schmidt.

**Acceptance criteria**
- The page shows the users.

**Steps**
1. Open the page.

**Expected result**
- 2 users and 2 rows.

## TC-USR-002 — A search shows the right user
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** The API has two users: Tom Baker and Mia Schmidt.

**Acceptance criteria**
- A search shows the right user.

**Steps**
1. Search for "Mia".

**Expected result**
- Only Mia Schmidt.

## TC-USR-003 — A search without a result shows a message
- **Type:** Edge
- **Priority:** P2
- **Preconditions:** The API has two users: Tom Baker and Mia Schmidt.

**Acceptance criteria**
- A search without a result shows a message.

**Steps**
1. Search for "Nobody".

**Expected result**
- "No user found."

## TC-USR-004 — A new user can be added
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** The API has two users: Tom Baker and Mia Schmidt.

**Acceptance criteria**
- A new user can be added.

**Steps**
1. Click "Add user".
2. Enter first name, last name and email. Click "Create user".

**Expected result**
- The message shows the new user, its id and the status 201. The form closes.

## TC-USR-005 — An email that exists gives an error
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** The API has two users: Tom Baker and Mia Schmidt.

**Acceptance criteria**
- An email that exists gives an error.

**Steps**
1. Click "Add user".
2. Enter an email that another user has. Click "Create user".

**Expected result**
- "409: another user already has this email." The form stays open.
