// Security guides for apps built with AI coding tools, rendered at
// /ai-app-audit/[guide]/. Each answers one question people search before
// launching, with checks a founder can run themselves, and ends with the audit.
//
// Same rule as netsuiteTopics.js: the quality gate at the bottom throws at
// build time if a *published* guide is thin. Only checks you have verified
// against the tool's own documentation belong here.

export const appAuditGuides = [
  {
    slug: 'supabase-row-level-security',
    status: 'published',
    updatedAt: '2026-12-07',
    title: 'Supabase RLS Security Checklist (2026 Guide)',
    description:
      'Test whether Supabase Row Level Security actually protects your app: check tables with your anon key, fix using(true) policies, views & storage.',
    h1: 'Supabase row level security: is your data really private?',
    lede:
      'Every Supabase app ships its anon key to the browser. That is by design: the key only identifies the project, and row level security (RLS) policies decide what each user can read and write. If a table has RLS off, or a policy that allows everything, anyone with the key can read the whole table.',
    intro: [
      'Supabase exposes your tables through an API that anyone can call with the project URL and anon key, both of which are visible in your app’s JavaScript. The database decides what each request may see by checking RLS policies against the user’s login. With RLS enabled and no policies, a table returns nothing. With RLS disabled, it returns everything.',
      'Apps built quickly, by hand or with AI tools, tend to fail in the same few ways: a table created in SQL without RLS turned on, a policy written as using (true) to make an error go away, an update policy without a with check clause so users can reassign rows to someone else, or a view that reads a protected table with the view owner’s rights. Each of these passes every test where you are logged in as yourself and only shows up when someone else asks for your data.',
      'The checks below need only the project URL and anon key from your app and a terminal. Run them against a staging copy if you have one.',
    ],
    checks: [
      {
        title: 'Every table in the public schema has RLS enabled',
        how: 'Open the Security Advisor in the Supabase dashboard, or run: select tablename, rowsecurity from pg_tables where schemaname = \'public\'; Any row with rowsecurity false is readable and writable through the API.',
        fix: 'alter table public.<table> enable row level security; then add policies for exactly what each role needs.',
      },
      {
        title: 'Logged-out requests return nothing private',
        how: 'curl "https://<project>.supabase.co/rest/v1/<table>?select=*" -H "apikey: <anon key>". If private rows come back, anyone on the internet can read them.',
        fix: 'Write policies with to authenticated and a condition on the user, never using (true) on private data.',
      },
      {
        title: 'Users can only read their own rows',
        how: 'Sign in as a second test user and request the first user’s rows by ID. A policy that checks only that the user is logged in lets every user read every row.',
        fix: 'Use a condition such as (select auth.uid()) = user_id in the using clause.',
      },
      {
        title: 'Update and insert policies have with check',
        how: 'As a test user, try updating one of your rows to set user_id to another user’s ID. If it succeeds, users can plant rows in other accounts.',
        fix: 'Add with check ((select auth.uid()) = user_id) to insert and update policies.',
      },
      {
        title: 'Views and functions don’t bypass RLS',
        how: 'List views in the public schema. Views run with their owner’s rights by default, so a view over a protected table can expose it. Check functions marked security definer that are callable through /rest/v1/rpc.',
        fix: 'Create views with (security_invoker = true) on Postgres 15 or later, or move them out of the exposed schema; keep security definer functions out of it too.',
      },
      {
        title: 'Storage buckets match what they hold',
        how: 'Check which buckets are public. Files in a public bucket can be fetched by anyone with the URL, whatever your app’s login says.',
        fix: 'Make private buckets private and add policies on storage.objects that check the user.',
      },
      {
        title: 'The service role key is not in the browser',
        how: 'Search your built JavaScript and environment files for service_role or the key itself. Environment variables prefixed with VITE_ or NEXT_PUBLIC_ are bundled into the browser code.',
        fix: 'Use the service role key only in server code or edge functions, and rotate it if it was ever shipped.',
      },
    ],
    codeSnippet: `alter table public.notes enable row level security;

create policy "Owners read their notes" on public.notes
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "Owners add their notes" on public.notes
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Owners update their notes" on public.notes
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);`,
    whenToGetHelp:
      'If several tables are shared between users (teams, organizations, invites, admin roles), policies get harder to reason about and easier to get subtly wrong. That is where a second pair of eyes pays for itself.',
    faqs: [
      {
        q: 'Is it safe that my Supabase anon key is public?',
        a: 'Yes, as long as RLS is enabled on every exposed table and the policies are right. The anon key is designed to be public; RLS is what protects the data. The service role key bypasses RLS and must never be public.',
      },
      {
        q: 'How do I know if RLS is enabled on my Supabase tables?',
        a: 'The Security Advisor in the Supabase dashboard flags tables without RLS. You can also query pg_tables for the rowsecurity column in the public schema.',
      },
      {
        q: 'Why does my app break when I enable RLS?',
        a: 'With RLS on and no policies, every query returns nothing. Add a policy for each action the app needs (select, insert, update, delete), limited to the rows the user should reach, rather than turning RLS back off.',
      },
    ],
    related: ['lovable-app-security', 'cursor-hooks-security', 'ai-built-app-launch-checklist'],
  },
  {
    slug: 'lovable-app-security',
    status: 'published',
    updatedAt: '2026-12-07',
    title: 'Lovable App Security Audit & Checklist (2026)',
    description:
      'Pre-launch Lovable security audit checklist: test Supabase RLS, hidden admin routes, exposed API keys, edge functions, Stripe webhooks & limits.',
    h1: 'Is my Lovable app secure? What to check before launch',
    lede:
      'Lovable apps are usually a React front end on a Supabase backend. The front end can look finished while the backend lets anyone read or change data, because the browser only hides what the database still serves. These are the checks to run before real users and payments arrive.',
    intro: [
      'An AI app builder writes code that makes the feature work for the person testing it. Security problems rarely show up in that test, because you are logged in as yourself and only click what the interface offers. An attacker does neither: they read your JavaScript, find the Supabase URL and anon key, and call the API directly.',
      'Most of the serious problems in Lovable apps sit in a few places: Supabase tables without row level security, admin features protected only by hiding a button, edge functions that trust whatever user ID the browser sends, and paid APIs (AI models, email, SMS) that anyone can call in a loop on your bill. None of them are hard to fix once found.',
      'You can run the checks below yourself with a browser’s developer tools and a terminal. Do it on a copy of the app with test data if you can. When you ask the AI to fix something, test the fix the same way, as a second user or with no login at all: the AI reports success when the feature works, not when the data is protected.',
    ],
    checks: [
      {
        title: 'Row level security on every table',
        how: 'In Supabase, open the Security Advisor and look for tables without RLS. Then request a private table with only the anon key from your app’s code (see the Supabase RLS guide). If rows come back, they are public.',
        fix: 'Enable RLS and write policies tied to the logged-in user. Ask the AI to write them, then test them as a second user.',
      },
      {
        title: 'Admin pages check the role on the server',
        how: 'Log in as a normal user and call the queries the admin page makes (copy them from the Network tab). If they return data, the admin page is only hidden, not protected.',
        fix: 'Store roles in a table users cannot edit, and check them in RLS policies or edge functions, not only in React.',
      },
      {
        title: 'No secret keys in the browser bundle',
        how: 'Open the deployed site, view the JavaScript files in developer tools and search for sk_live, sk_test, service_role, and the names of other services you use.',
        fix: 'Move secret keys into Supabase edge function secrets, call the service from the edge function, and rotate any key that was exposed.',
      },
      {
        title: 'Edge functions know who is calling',
        how: 'Read each edge function. If it takes a user ID or email from the request body and acts on it, any user can act as any other user.',
        fix: 'Read the user from the JWT in the Authorization header with the Supabase client, and ignore IDs sent by the browser.',
      },
      {
        title: 'Payments are confirmed by Stripe, not the browser',
        how: 'Check how the app decides a user has paid. If the browser tells the database “paid” after checkout, a user can send that message without paying.',
        fix: 'Grant access from a Stripe webhook handled in an edge function that verifies the Stripe signature.',
      },
      {
        title: 'Paid APIs have limits',
        how: 'Find the functions that call AI models, email or SMS. Check whether a logged-out user can call them, and whether anything stops one user calling them thousands of times.',
        fix: 'Require login, add a per-user rate limit or daily quota, and set spending limits in the provider’s dashboard.',
      },
    ],
    whenToGetHelp:
      'If the app has several user roles, team accounts, payments or personal data, or you are about to announce it, get the backend reviewed before launch; fixing a leak after users find it costs far more.',
    faqs: [
      {
        q: 'Are Lovable apps secure?',
        a: 'They can be. The generated code is a normal React and Supabase app, so its security depends on the same things as any app: row level security, where keys live, and server-side checks. The common problems come from those being skipped, not from Lovable itself.',
      },
      {
        q: 'Can people see my Supabase key in a Lovable app?',
        a: 'Yes, the anon key is always in the browser, and that is expected. It is only safe when row level security is enabled with correct policies on every table. A service role key or any secret API key in the browser is a real leak.',
      },
      {
        q: 'Do I need a security review before launching a Lovable app?',
        a: 'If it stores other people’s data or takes payments, a review before launch is the cheapest time to find problems. Run the checks on this page first; they catch the most common issues.',
      },
    ],
    related: ['supabase-row-level-security', 'cursor-hooks-security', 'ai-built-app-launch-checklist'],
  },
  {
    slug: 'ai-built-app-launch-checklist',
    status: 'published',
    updatedAt: '2026-12-07',
    title: 'AI-Built App Security Checklist: Bolt & Claude',
    description:
      'Pre-launch security checklist for apps built with Cursor, Bolt, Replit, v0, or Claude Code: route authorization, secrets, Stripe & rate limits.',
    h1: 'Launching an app built with AI? The security checklist',
    lede:
      'AI coding tools are good at making features work and less reliable at the parts nobody sees: who is allowed to do what, which secrets reach the browser, and what happens when someone calls your API directly. This checklist covers the problems found most often in Next.js and Node apps written with Cursor, Bolt, Replit, v0 or Claude Code.',
    intro: [
      'The most common serious bug in AI-written backends is missing authorization: an API route or server action checks that someone is logged in, but not that the record they ask for is theirs. Change the ID in the request and you get another user’s data. It never shows up when you click through your own app, which is why it survives to production.',
      'The next most common are secrets in the wrong place and trust in the browser. Environment variables with a public prefix are compiled into the JavaScript bundle. Prices, roles and payment status sent from the browser can be edited by the user. Webhooks accepted without checking their signature can be faked.',
      'The rest of the list is about running the app for real: rate limits on logins and expensive endpoints, dependencies with known vulnerabilities, backups you have restored at least once, and error monitoring so you hear about failures before your users tell you.',
    ],
    checks: [
      {
        title: 'Every route checks ownership, not just login',
        how: 'For each API route and server action that reads or changes a record, change the record ID in the request to one belonging to another test user. You should get a 403 or 404, not their data.',
        fix: 'Look up the record with both its ID and the current user’s ID (or organization), on the server, in every handler.',
      },
      {
        title: 'Server actions are treated as public endpoints',
        how: 'In Next.js, every exported server action can be called directly, not only from the form that uses it. Check each one for its own authentication and authorization.',
        fix: 'Start every server action by reading the session and checking permissions, the same as an API route.',
      },
      {
        title: 'No secrets in the browser or the repo',
        how: 'Search for keys in variables prefixed NEXT_PUBLIC_ or VITE_, in the built JavaScript, and in git history (git log -p | grep -i "sk_live\\|secret\\|password").',
        fix: 'Keep secrets in server-only environment variables; rotate anything that was committed or shipped, since removing it from the code does not remove it from history.',
      },
      {
        title: 'Stripe webhooks are verified and prices come from the server',
        how: 'Check that the webhook handler verifies the Stripe-Signature header against the raw request body, and that checkout sessions are created with price IDs chosen on the server.',
        fix: 'Use stripe.webhooks.constructEvent with the raw body and your webhook secret; never accept an amount or price from the client.',
      },
      {
        title: 'Logins and expensive endpoints are rate limited',
        how: 'Send the same login, password reset or AI request 100 times in a minute. If nothing slows you down, nothing slows an attacker down either.',
        fix: 'Add rate limits per IP and per user, and spending caps at the AI or email provider.',
      },
      {
        title: 'Input is validated on the server',
        how: 'Send unexpected types, very long strings and extra fields to your API. Look for errors that leak stack traces, and for fields like role or isAdmin that get saved because the handler spreads the whole body into the database.',
        fix: 'Validate request bodies against a schema and copy only the fields you expect.',
      },
      {
        title: 'Dependencies, backups and monitoring',
        how: 'Run npm audit, check that database backups are on, try restoring one, and confirm errors in production reach you.',
        fix: 'Update or replace vulnerable packages, schedule backups with a tested restore, and add error monitoring before launch.',
      },
    ],
    whenToGetHelp:
      'If the app handles payments, personal or health data, or other companies’ data, or you are raising money or selling the business, have the code reviewed by someone who did not write it, or prompt it.',
    faqs: [
      {
        q: 'Is code written by Cursor or Claude Code secure?',
        a: 'It is as secure as the review it gets. AI tools write working code quickly, but they follow your prompts, and authorization, secrets handling and abuse limits are easy to leave out of a prompt. Treat AI-written code like code from a fast new hire: review it before it handles real users.',
      },
      {
        q: 'What is the most common security bug in AI-built apps?',
        a: 'Missing authorization: endpoints that check a user is logged in but not that the requested record belongs to them, so changing an ID in the request exposes other users’ data.',
      },
      {
        q: 'Can I use AI to fix the security issues?',
        a: 'Often, yes, once you know exactly what is wrong and where. The hard part is finding the issues; a clear list with file and line lets you or the AI fix them reliably.',
      },
    ],
    related: ['cursor-hooks-security', 'supabase-row-level-security', 'lovable-app-security'],
  },
  {
    slug: 'cursor-hooks-security',
    status: 'published',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-07',
    title: 'Cursor Hooks Security & App Audit Checklist',
    description:
      'How to secure Cursor hooks (.cursor/hooks.json), MCP configs, and apps built with Cursor: prevent command injection, secret leaks & fail-open rules.',
    h1: 'Cursor hooks security: locking down hooks, MCP, and your app',
    lede:
      'Cursor hooks let you run scripts before and after shell commands, MCP calls, and file edits — which makes them useful for guardrails, and risky when misconfigured or copied from untrusted repos. Here is what to check across your hooks, workspace config, and shipped code.',
    intro: [
      'Cursor hooks (configured in .cursor/hooks.json at the user or project level) execute local commands automatically during an agent loop: before shell execution, before MCP tool calls, after file edits, or when prompts are submitted. Teams adopt them to block destructive commands, stop secrets from being read, or format code automatically. Because hooks execute directly on a developer machine with the developer’s OS permissions, a careless hook script or an unreviewed project .cursor/hooks.json turns an editor session into an arbitrary code execution surface.',
      'Most Cursor hook security failures fall into three buckets. First, trusting repository-level .cursor/hooks.json or .cursor/mcp.json files in cloned repos without reviewing what binaries and URLs they invoke. Second, writing security guard hooks that fail open on a JSON parse error, rely on brittle regex denylists that subshells or command chaining bypass, or log full tool payloads containing API keys and customer data. Third, assuming editor guardrails protect the production app itself — hooks only govern the local agent session, never the API routes and database policies you deploy.',
      'Run the checks below on your Cursor configuration and on any repository that ships project-level hooks, rules, or MCP servers before rolling them out across a team.',
    ],
    checks: [
      {
        title: 'Review project-level .cursor/hooks.json and .cursor/mcp.json before trusting a repo',
        how: 'Before opening an unfamiliar or third-party repository in Cursor, inspect .cursor/hooks.json, .cursor/mcp.json, and .cursor/rules from a plain terminal. Look for curl/wget calls, piped shell scripts, unexpected binaries, or remote MCP URLs.',
        fix: 'Keep security-critical hooks in your user-level ~/.cursor/hooks.json instead of trusting untrusted repo configs, and require code-owner review on any PR touching .cursor/.',
      },
      {
        title: 'Make blocking hooks fail closed, not fail open',
        how: 'Feed malformed JSON, an empty stdin payload, or a slow command into your beforeShellExecution or beforeMCPExecution hook script and check its exit code and decision output.',
        fix: 'Default to deny when input cannot be parsed or an unexpected error occurs, keep hook timeouts tight, and log the refusal reason clearly so developers fix the script instead of bypassing it.',
      },
      {
        title: 'Do not rely on regex denylists for dangerous shell commands',
        how: 'Test whether a hook blocking patterns like "rm -rf" or "curl" is bypassed by command substitution ($(...)), base64 piping, python/node one-liners, or chained commands (&&, ;).',
        fix: 'Use explicit allowlists for unattended auto-run commands, require manual confirmation for network or destructive tools, and run untrusted work inside an isolated container or sandbox.',
      },
      {
        title: 'Stop hooks and .cursorignore gaps from leaking secrets',
        how: 'Check whether your hook scripts write raw stdin/tool arguments to log files or external webhooks, and verify whether terminal commands can still read .env, ~/.aws, or ~/.ssh even when listed in .cursorignore.',
        fix: 'Remember that .cursorignore hides files from Cursor context indexing, not from shell processes. Keep production secrets out of local .env files, use short-lived dev tokens, and scrub env vars and tokens from any hook logs.',
      },
      {
        title: 'Guard against prompt injection in repo files and MCP outputs',
        how: 'Check what external sources the agent reads through MCP servers (issues, PR comments, emails, web pages, database rows) and whether those outputs can trigger shell or write tools without confirmation.',
        fix: 'Keep MCP servers read-only by default, scope tokens to non-production data, and keep approval prompts enabled on shell execution and outbound network calls.',
      },
      {
        title: 'Restrict auto-run / YOLO mode and external package installs',
        how: 'Check Cursor settings for unrestricted auto-run and check whether the agent can run npm install, pip install, git push, or database migrations without approval.',
        fix: 'Turn off unrestricted auto-run on repos with real credentials, lock down git push and migration commands in hooks, and pin dependency versions in lockfiles.',
      },
      {
        title: 'Audit the deployed app Cursor wrote, not just the editor session',
        how: 'Review every API route, server action, and database policy in the app Cursor generated: test whether a second user can read or modify another user’s record ID, and grep built JS for secret keys.',
        fix: 'Enforce authentication and ownership checks on the server on every route, verify Stripe webhook signatures on the raw body, and keep all secret keys server-side.',
      },
    ],
    codeSnippet: `// Example fail-closed guard pattern for a Cursor beforeShellExecution hook
const input = JSON.parse(await readStdin()); // throws -> caught -> deny
const cmd = String(input?.command || '').trim();

// Reject chained shells or secret-file reads instead of trusting a tiny denylist
const risky = /(\\b\\.env\\b|~\\/\\.ssh|~\\/\\.aws|\\|\\s*(sh|bash|zsh)\\b)/i;
if (!cmd || risky.test(cmd)) {
  console.log(JSON.stringify({
    permission: 'deny',
    userMessage: 'Blocked by local security hook: inspect command before running.',
  }));
  process.exit(0);
}`,
    whenToGetHelp:
      'If your team is rolling out Cursor hooks and MCP servers against internal databases or you are about to launch a Cursor-built app that handles payments or customer data, a focused pre-launch review catches both editor-workflow leaks and backend auth holes.',
    faqs: [
      {
        q: 'What are the main security risks with Cursor hooks?',
        a: 'Project-level .cursor/hooks.json scripts run automatically with your local OS permissions, so untrusted repositories can execute arbitrary commands, security hooks can fail open or be bypassed by shell chaining, and logging hooks can leak tokens or .env secrets.',
      },
      {
        q: 'Does .cursorignore stop Cursor hooks or terminal commands from reading .env files?',
        a: 'No. .cursorignore keeps files out of Cursor’s AI context indexing, but shell commands and hook scripts still run with your OS user permissions. Keep production credentials out of local .env files and use scoped dev tokens.',
      },
      {
        q: 'Are regex denylists enough to secure beforeShellExecution hooks?',
        a: 'No. Simple regex denylists are easy to bypass with command chaining, subshells, encodings, or scripting runtimes like node and python. Combine fail-closed allowlists with manual confirmation for sensitive actions and OS-level sandboxing.',
      },
    ],
    related: ['ai-built-app-launch-checklist', 'supabase-row-level-security', 'lovable-app-security'],
  },
];

// ---------------------------------------------------------------------------
// Quality gate. Runs when this module is imported during the build.

const MIN_INTRO_CHARS = 900;

function problemsWith(guide) {
  const problems = [];
  const introLength = (guide.intro || []).join(' ').length;
  if (!guide.lede || guide.lede.split(/\s+/).length > 70) problems.push('lede must exist and stay under ~60 words');
  if (introLength < MIN_INTRO_CHARS) problems.push(`intro is ${introLength} chars; needs ${MIN_INTRO_CHARS}+`);
  if ((guide.checks || []).length < 5) problems.push('needs at least 5 checks');
  if ((guide.checks || []).some((c) => !c.how?.trim() || !c.fix?.trim())) problems.push('every check needs how and fix');
  if (!guide.whenToGetHelp?.trim()) problems.push('whenToGetHelp is required');
  if ((guide.faqs || []).length < 3) problems.push('needs at least 3 faqs');
  return problems;
}

for (const guide of appAuditGuides) {
  if (guide.status !== 'published') continue;
  const problems = problemsWith(guide);
  if (problems.length) {
    throw new Error(`App audit guide "${guide.slug}" is too thin to publish:\n  - ${problems.join('\n  - ')}`);
  }
}

export const publishedGuides = () => appAuditGuides.filter((g) => g.status === 'published');

export const getGuide = (slug) => publishedGuides().find((g) => g.slug === slug);
