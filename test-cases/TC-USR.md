# Users — test cases

Module: `/full-stack-testing/users/` · Automated in `tests/04_fullstack/users.spec.ts` and `users.local.spec.ts`
Source of expected values: QA Practice `users-manager.tsx` and `user-dialog.tsx` at revision 4787aac.

> **Fake answers.** The online database is shared, so the tests answer the calls of the page themselves (`fakeUserApi`). No user is created. Only TC-USR-006 adds a real user, on this computer.

## TC-USR-004 — A new user can be added
- **Type:** Smoke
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

## TC-USR-006 — A user added on the page is in the API and the DB (real data)
- **Type:** End to end · local only
- **Priority:** P1
- **Preconditions:** The site, the practice API and PostgreSQL run on this computer.

**Acceptance criteria**
- A user added on the page is really saved.

**Steps**
1. Click "Add user", enter first name, last name and a new email, and click "Create user".
2. Read the user with the API and with SQL from the database, without the page.
3. Delete the user with the API.

**Expected result**
- The number, the names and the email are the same in all three places. The user is an active customer.
