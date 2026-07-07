# GitHub Automation Bot - Testing Guide

A comprehensive guide to test all features and ensure the application is working properly.

---

## 📋 Pre-Flight Checklist

Before testing, ensure:
- [ ] Dev server running on `http://localhost:3000`
- [ ] `.env.local` has all required variables set:
  - `DATABASE_URL` (PostgreSQL connection)
  - `GITHUB_ID` & `GITHUB_SECRET` (OAuth credentials)
  - `ENCRYPTION_KEY` (32-char hex string)
  - `NEXTAUTH_SECRET` (auto-generated or provided)
  - `NEXTAUTH_URL=http://localhost:3000` (for local testing)
  - `SLACK_WEBHOOK_URL` (optional, for Slack testing)
  - `GOOGLE_GENERATIVE_AI_API_KEY` (optional, for AI features)
- [ ] Database migrations applied: `pnpm prisma:migrate`
- [ ] No errors in terminal console

---

## 🧪 Test Scenarios

### 1️⃣ Authentication Flow

**Goal:** Verify user sign-in and session management

#### Test 1.1: GitHub OAuth Sign-In
1. Navigate to `http://localhost:3000`
2. Click **"Sign in with GitHub"** button
3. Verify you're redirected to GitHub OAuth page
4. Authorize the application
5. Verify redirect back to dashboard (should not be blank)
6. **Expected:** Logged in user can see dashboard with stats

#### Test 1.2: Session Persistence
1. Sign in successfully
2. Refresh the page (`F5`)
3. Verify you remain logged in
4. **Expected:** Session persists after refresh

#### Test 1.3: Sign Out
1. Click user menu (top-right avatar)
2. Click **"Sign out"**
3. Verify redirect to home page
4. Navigate to `/dashboard` directly
5. **Expected:** Redirected to login page

---

### 2️⃣ Dashboard & Navigation

**Goal:** Verify all dashboard pages load correctly

#### Test 2.1: Dashboard Overview
1. Sign in and go to `/dashboard`
2. Check that the following elements are visible:
   - Stats cards (repositories count, rules count, events count, etc.)
   - Recent events table
   - Navigation sidebar with all menu items
3. **Expected:** All sections load without errors

#### Test 2.2: Sidebar Navigation
Click each menu item and verify the page loads:
- [ ] **Dashboard** - Overview stats
- [ ] **Repositories** - List of connected repos
- [ ] **Rules** - List of automation rules
- [ ] **Events** - Event history
- [ ] **Logs** - Request/response logs
- [ ] **Settings** - User preferences

---

### 3️⃣ Repository Management

**Goal:** Verify connecting GitHub repositories

#### Test 3.1: View Available Repositories
1. Go to `/repositories`
2. Click **"Connect Repository"** or similar button
3. You should see a list of your GitHub repositories
4. **Expected:** List populated with your repos

#### Test 3.2: Connect a Repository
1. Select a test repository from the list
2. Click **"Connect"** button
3. Verify the repo appears in the connected repos list
4. **Expected:** Repo shows in dashboard and lists

#### Test 3.3: View Connected Repository Details
1. Click on a connected repository
2. Verify you can see:
   - Repository name and URL
   - Number of rules active
   - Recent events
   - Option to disconnect
3. **Expected:** Detailed view loads without errors

#### Test 3.4: Disconnect Repository
1. Click on a connected repository
2. Click **"Disconnect"** button
3. Confirm the action
4. Verify it's removed from the list
5. **Expected:** Repository removed and dashboard updates

---

### 4️⃣ Rules Engine

**Goal:** Verify creating and managing automation rules

#### Test 4.1: Create a Rule
1. Go to `/rules`
2. Click **"Create Rule"** button
3. Fill in the following:
   - **Repository:** Select your connected test repo
   - **Name:** "Test Rule - Label PRs"
   - **Event Type:** `pull_request` (or choose from dropdown)
   - **Condition:** `action equals opened` (or similar pattern)
   - **Action:** `add_labels`
   - **Labels:** `testing`, `automated`
4. Click **"Save"** or **"Create"**
5. **Expected:** Rule created and appears in rules list

#### Test 4.2: Edit a Rule
1. Click on an existing rule
2. Modify one field (e.g., add another label)
3. Click **"Save"**
4. **Expected:** Changes persist and reflected in UI

#### Test 4.3: Delete a Rule
1. Click on a rule
2. Click **"Delete"** button
3. Confirm deletion
4. **Expected:** Rule removed from list

#### Test 4.4: Rule Preview/Matching
If available:
1. Create a rule with a specific pattern
2. Test the pattern matching with sample data
3. **Expected:** Pattern matching works as expected

---

### 5️⃣ Webhook Testing

**Goal:** Verify GitHub webhooks are received and processed

#### Test 5.1: Set Up GitHub Webhook
1. Go to your test repository on GitHub
2. Settings → Webhooks → Add webhook
3. Configure:
   - **Payload URL:** `http://your-public-url.com/api/webhooks/github` (for production) or use ngrok for local testing
   - **Content type:** `application/json`
   - **Events:** Select `Pull requests` and `Issues`
4. Click **"Add webhook"**
5. **Expected:** Webhook created successfully (green checkmark)

#### Test 5.2: Trigger a Webhook Locally (Using ngrok)
If testing locally:

```bash
# Terminal 1: Start ngrok
ngrok http 3000

# You'll get: https://xxxxx.ngrok.io
```

1. Update GitHub webhook URL to: `https://xxxxx.ngrok.io/api/webhooks/github`
2. In your repo, create a new Pull Request
3. Go to `/events` in dashboard
4. **Expected:** Event appears in the events list

#### Test 5.3: Webhook Processing
1. Create a pull request that matches your rule
2. Go to `/events` 
3. Click on the event to see details
4. **Expected:** Event shows rule that matched and actions taken

#### Test 5.4: GitHub API Actions
If your rule has GitHub actions (add label, post comment):
1. Verify the action was performed on GitHub
   - Check if labels were added to the PR
   - Check if comment was posted
2. **Expected:** Actions executed on GitHub

---

### 6️⃣ Events & Logs

**Goal:** Verify event history and logging

#### Test 6.1: View Events
1. Go to `/events`
2. Verify you see a list of events (from webhooks)
3. Click on an event to see details:
   - Event type
   - Payload data
   - Matched rules
   - Actions taken
4. **Expected:** Event details display correctly

#### Test 6.2: Filter Events
If filtering available:
1. Filter by event type (e.g., `pull_request`, `issues`)
2. Filter by repository
3. Filter by date range
4. **Expected:** Filtering works and results update

#### Test 6.3: View Logs
1. Go to `/logs`
2. Verify logs for:
   - GitHub API calls (requests/responses)
   - Slack notifications sent
   - Rule engine executions
3. **Expected:** Logs show all operations

---

### 7️⃣ Settings & Configuration

**Goal:** Verify user settings

#### Test 7.1: View Settings
1. Go to `/settings`
2. Verify you see:
   - User profile information
   - Connected GitHub account
   - Encryption status for tokens
   - Option to disconnect account
3. **Expected:** Settings page loads

#### Test 7.2: Update Settings (if available)
1. Modify any available settings
2. Click **"Save"**
3. **Expected:** Changes persist

---

### 8️⃣ AI Enrichment (Optional)

**Goal:** Verify AI analysis of events

#### Test 8.1: AI Analysis
If `GOOGLE_GENERATIVE_AI_API_KEY` is set:
1. Trigger a webhook event
2. Go to `/events`
3. Click on the event
4. Check if AI analysis is present (category, sentiment, etc.)
5. **Expected:** AI analysis appears and is accurate

---

### 9️⃣ Slack Integration (Optional)

**Goal:** Verify Slack notifications

#### Test 9.1: Slack Notification
If `SLACK_WEBHOOK_URL` is set:
1. Create a rule with Slack notification action
2. Trigger a webhook event that matches the rule
3. Check your Slack channel
4. **Expected:** Notification appears in Slack

---

### 🔟 Error Handling & Edge Cases

#### Test 10.1: Invalid Database Connection
1. Stop the database server (or break `DATABASE_URL`)
2. Try to load `/dashboard`
3. **Expected:** Graceful error message (not a crash)

#### Test 10.2: Expired Session
1. Sign in
2. Clear browser cookies
3. Navigate to `/dashboard`
4. **Expected:** Redirect to login page

#### Test 10.3: Invalid Webhook Signature
1. Send a POST request to `/api/webhooks/github` with invalid signature
2. **Expected:** Request rejected (should not process)

#### Test 10.4: Malformed Rule
1. Try to create a rule with invalid data
2. **Expected:** Validation error displayed

---

## 🐛 Debugging Tips

### Check Dev Server Console
```bash
# Monitor logs in terminal where dev server runs
# Look for errors in:
# - Next.js build logs
# - API route logs
# - Database query errors
```

### Check Browser Console
1. Open DevTools (`F12`)
2. Go to **Console** tab
3. Look for JavaScript errors
4. **Network** tab: Check API request responses

### Database Inspection
```bash
# View database data
pnpm prisma studio

# This opens Prisma Studio at http://localhost:5555
# You can see all tables and data in real-time
```

### Check Environment Variables
```bash
# Verify .env.local is loaded correctly
cat .env.local  # (on Windows: type .env.local)
```

### API Testing
Use Postman or curl to test API routes:
```bash
# Test webhook endpoint
curl -X POST http://localhost:3000/api/webhooks/github \
  -H "Content-Type: application/json" \
  -d '{"action":"opened","pull_request":{"id":1}}'
```

---

## ✅ Final Validation Checklist

- [ ] User can sign in with GitHub OAuth
- [ ] Dashboard loads with stats after signing in
- [ ] Can connect a GitHub repository
- [ ] Can create an automation rule
- [ ] Can view rules and events
- [ ] Webhooks are received and processed
- [ ] GitHub actions are executed (labels, comments)
- [ ] No console errors or warnings
- [ ] Session persists after refresh
- [ ] Sign out works correctly
- [ ] All navigation links work
- [ ] Database queries execute without errors

---

## 📞 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| **Blank page after sign-in** | Check `NEXTAUTH_URL` in .env, verify database connection, check browser console for errors |
| **"Failed to compile" error** | Run `pnpm install`, then `pnpm dev` |
| **Events not appearing** | Verify webhook is triggered, check `/api/webhooks/github` route, review logs |
| **Rules not matching** | Check rule conditions, verify event payload matches pattern, test with sample data |
| **GitHub API errors** | Verify `GITHUB_ID` and `GITHUB_SECRET`, check token encryption, review GitHub API rate limits |
| **Slack notifications not sending** | Verify `SLACK_WEBHOOK_URL`, check webhook configuration, review error logs |
| **Database connection fails** | Verify `DATABASE_URL`, check database server is running, verify network connectivity |

---

## 🚀 Performance Testing (Optional)

If available in the app:
1. Load `/events` with many events (100+)
2. Verify page loads in < 2 seconds
3. Filter/search still responsive
4. No memory leaks in browser

---

## 📝 Testing Report Template

```
Testing Date: _______________
Tester: _______________
App Version: 1.0.0
Database: PostgreSQL (Neon)

PASSED: ___/10 major features

Issues Found:
1. _______________
2. _______________

Recommendations:
- _______________
- _______________

Overall Status: ☐ Ready for Production  ☐ Needs Fixes
```

---

## 🎯 Next Steps

After all tests pass:
1. Deploy to staging environment
2. Run integration tests
3. Load test with realistic traffic
4. Security audit (OWASP)
5. Deploy to production
6. Monitor error logs and performance metrics

---

Happy Testing! 🎉
