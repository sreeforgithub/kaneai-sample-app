# TaskFlow – KaneAI Sample Application

A minimal, fully static **Task Manager** web app built to demonstrate and practice AI-powered automated testing with [KaneAI by LambdaTest](https://kaneai.lambdatest.com/agent).

---

## Live Demo

After deploying to GitHub Pages (see below), your app will be live at:

```
https://<your-github-username>.github.io/<your-repo-name>/
```

---

## Features

| Feature | Description |
|---|---|
| Login page | Username/password auth with error messages |
| Task creation | Add tasks with Low / Medium / High priority |
| Task completion | Toggle tasks complete / incomplete |
| Task deletion | Delete individual tasks |
| Filtering | View All / Pending / Completed tasks |
| Clear completed | Bulk-remove all completed tasks |
| Stats bar | Live count of Total / Pending / Completed |
| Logout | Ends the session and returns to login |

**Demo credentials**

| Username | Password |
|---|---|
| `admin` | `password123` |
| `user` | `test1234` |

---

## Project Structure

```
kaneai-sample-app/
├── index.html                  # Login page
├── app.html                    # Task manager dashboard
├── style.css                   # Shared stylesheet
├── app.js                      # Application logic
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions → GitHub Pages auto-deploy
└── README.md
```

---

## Quick Start (local)

No build step required. Just open `index.html` in a browser:

```bash
# Option A – open directly
open index.html

# Option B – serve with Python
python3 -m http.server 8080
# then visit http://localhost:8080
```

---

## Deploy to GitHub Pages

1. Create a new GitHub repository and push this folder to the `main` branch.
2. Go to **Settings → Pages → Source** and select **GitHub Actions**.
3. Push any change to `main` — the `deploy.yml` workflow will publish the site automatically.
4. Your live URL appears under **Settings → Pages** once the action completes.

---

## Testing with KaneAI

### Step 1 – Create a Web Agent

1. Log in to [KaneAI](https://kaneai.lambdatest.com/agent).
2. Click **New Test** → **Web Agent**.
3. Enter your live GitHub Pages URL as the **Start URL**.

---

### Test Scenario 1 – Successful Login

```
Navigate to the app URL
Type "admin" in the username field
Type "password123" in the password field
Click the "Sign In" button
Verify the page title shows "My Tasks"
Verify the user badge shows "admin"
```

---

### Test Scenario 2 – Failed Login (Invalid Credentials)

```
Navigate to the app URL
Type "admin" in the username field
Type "wrongpassword" in the password field
Click the "Sign In" button
Verify the error message "Invalid username or password" is displayed
Verify the URL has not changed (still on login page)
```

---

### Test Scenario 3 – Add a High-Priority Task

```
Log in with username "admin" and password "password123"
Click the task input field
Type "Write unit tests for the login module"
Set the priority dropdown to "High"
Click the "Add Task" button
Verify the task "Write unit tests for the login module" appears in the task list
Verify the task has a "high" priority badge
Verify the "Total" stat increments to 1
```

---

### Test Scenario 4 – Complete and Filter Tasks

```
Log in with username "admin" and password "password123"
Add a task "Design the new dashboard"
Add another task "Fix the logout bug"
Check the checkbox next to "Design the new dashboard"
Verify the task text is struck through
Click the "Completed" filter button
Verify only "Design the new dashboard" is visible
Click the "Pending" filter button
Verify only "Fix the logout bug" is visible
```

---

### Test Scenario 5 – Delete a Task

```
Log in with username "admin" and password "password123"
Add a task "Temporary task to delete"
Click the delete button (✕) next to "Temporary task to delete"
Verify the task is removed from the list
```

---

### Test Scenario 6 – Clear Completed Tasks

```
Log in with username "admin" and password "password123"
Add task "Task A"
Add task "Task B"
Add task "Task C"
Mark "Task A" and "Task C" as completed
Click the "Clear Completed" button
Verify "Task A" and "Task C" are gone
Verify "Task B" is still present
Verify the "Completed" stat shows 0
```

---

### Test Scenario 7 – Add Task Validation

```
Log in with username "admin" and password "password123"
Leave the task input empty
Click the "Add Task" button
Verify the error message "Please enter a task description" is displayed
```

---

### Test Scenario 8 – Logout

```
Log in with username "admin" and password "password123"
Click the "Logout" button
Verify the page returns to the login screen
Verify the URL ends with "index.html"
```

---

## Key Element IDs (for KaneAI / Selenium reference)

| Element | ID / Selector |
|---|---|
| Username input | `#username` |
| Password input | `#password` |
| Login button | `#login-btn` |
| Login error | `#login-error` |
| Task input | `#task-input` |
| Priority select | `#task-priority` |
| Add task button | `#add-task-btn` |
| Task list | `#task-list` |
| Filter – All | `#filter-all` |
| Filter – Pending | `#filter-pending` |
| Filter – Completed | `#filter-completed` |
| Clear completed | `#clear-completed` |
| Logout button | `#logout-btn` |
| Total stat | `#stat-total` |
| Pending stat | `#stat-pending` |
| Completed stat | `#stat-completed` |

---

## License

MIT – free to use, modify, and share.
