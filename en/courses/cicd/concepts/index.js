// Mục lục 36 khái niệm, theo 8 chương của hành trình. Nội dung chi tiết + mô hình nằm ở ./<id>.js (tải khi cần).
export const CHAPTERS = [
  { n: 1, name: 'All by yourself', users: '1 person' },
  { n: 2, name: 'Three people, one codebase', users: '3 people' },
  { n: 3, name: 'The snail pipeline', users: '8 people' },
  { n: 4, name: 'One box for everywhere', users: '15 people' },
  { n: 5, name: 'Releases without shaky hands', users: '30 people' },
  { n: 6, name: 'Let a few customers try it', users: '60 people' },
  { n: 7, name: 'Thieves at the back door', users: '100 people' },
  { n: 8, name: 'A hundred teams releasing', users: '300 people' },
];
const c = (ch, id, vi, en, gist) => ({ ch, id, vi, en, gist });
export const CONCEPTS = [
  c(1, 'manual-deploy', 'Manual deploy', 'Copy it over by hand', 'Carry the code to where customers use it, by hand. Quick at first, but skip one step and it breaks.'),
  c(1, 'version-control', 'Version control (Git)', 'The recipe book that never forgets', 'Keeps every change: who, what and when. You can always go back to an older version.'),
  c(1, 'deploy-script', 'Deploy script', 'All the steps in one command', 'Turns every release step into one command that runs the same way each time.'),
  c(2, 'branching', 'Branching and merging', 'A draft for each person', 'Everyone edits their own copy, then merges it back when it\'s done.'),
  c(2, 'build', 'Automated build', 'Pack it by machine', 'Turns code into something that runs, from scratch, on a clean machine.'),
  c(2, 'automated-test', 'Automated tests', 'A robot that tries everything', 'A machine tries the app after every change and points at what broke.'),
  c(2, 'continuous-integration', 'Continuous integration (CI)', 'Mix it in every day', 'Merge code every day. Every push gets built and tested by itself.'),
  c(2, 'pull-request', 'Pull request and checks', 'Check first, merge second', 'Code reaches the main branch only when CI is green and someone has read it.'),
  c(3, 'pipeline-as-code', 'Pipeline as code', 'The pipeline in a file', 'The CI steps live in a file, stored and reviewed together with the code.'),
  c(3, 'test-pyramid', 'Test pyramid', 'Small tests first', 'Many small, fast tests at the bottom, a few big, slow ones at the top.'),
  c(3, 'parallel-jobs', 'Parallel jobs', 'Many hands at once', 'Jobs that don\'t depend on each other run at the same time.'),
  c(3, 'build-cache', 'CI caching', 'Don\'t fetch it twice', 'Keep things that rarely change, like downloaded libraries, so the next run doesn\'t redo them.'),
  c(3, 'flaky-test', 'Flaky tests', 'The test that can\'t decide', 'The same code is green one minute and red the next, until nobody trusts CI.'),
  c(3, 'runner', 'CI runners', 'The machine that does the work', 'The machines that do the pipeline\'s work. Too few of them and jobs wait in line.'),
  c(4, 'artifact', 'Artifacts and registry', 'Pack once, use everywhere', 'Build once, stamp a version number, put it in storage. Every place uses that same box.'),
  c(4, 'container', 'Containers', 'A box with its own tools', 'Pack the app with everything it needs, so it runs the same on every machine.'),
  c(4, 'staging', 'Staging environment', 'The practice shop', 'A copy that looks like the real thing, to try before customers see it.'),
  c(4, 'secrets', 'Secrets management', 'Passwords in a safe', 'Passwords and keys live in a safe, not in the code.'),
  c(4, 'iac', 'Infrastructure as code', 'Servers written down in files', 'Servers, network and database written down in files, so you can rebuild them exactly at any time.'),
  c(5, 'continuous-delivery', 'Continuous delivery', 'Always ready to go', 'The main branch is always ready to release. It only waits for someone to press the button.'),
  c(5, 'approval', 'Approvals', 'The guard at the door', 'Going to production needs a yes from the right person, and that yes is on record.'),
  c(5, 'continuous-deployment', 'Continuous deployment', 'It ships itself', 'Pass every check and it goes straight to customers. Nobody presses a button.'),
  c(5, 'rollback', 'Rollback', 'Back to the last good one', 'When a new version breaks, put the old one back first and look for the bug later.'),
  c(5, 'db-migration', 'Database migration', 'Changing the shelves while open', 'Add the new part first, move over bit by bit, delete the old part last.'),
  c(6, 'rolling-update', 'Rolling update', 'One machine at a time', 'Swap one machine at a time. Move on only when the new one is healthy.'),
  c(6, 'blue-green', 'Blue-green deployment', 'Two sets of machines', 'Set up the new machines next to the old ones, then flip one switch to move customers over.'),
  c(6, 'canary', 'Canary release', 'Let a few customers taste it', 'Give the new version to a small share of customers. Widen it only if all is well.'),
  c(6, 'feature-flag', 'Feature flags', 'A switch for each feature', 'The code goes out switched off. Turn it on for whoever you choose.'),
  c(6, 'monitoring', 'Post-deploy monitoring', 'Watch closely after a release', 'Compare the numbers before and after a release, and roll back by itself if they get worse.'),
  c(7, 'dependency-scan', 'Dependency scanning', 'Check what you didn\'t bake', 'Check outside libraries for security holes and hidden malware.'),
  c(7, 'least-privilege', 'Least privilege and OIDC', 'A key for one door, for a moment', 'The pipeline gets just enough access, with keys that expire right after use.'),
  c(7, 'signing', 'Signing and provenance', 'The tamper seal', 'Sign every build and record where it came from, so a swapped one is spotted at once.'),
  c(8, 'trunk-based', 'Trunk-based development', 'Small branches, short lives', 'Split work into tiny pieces and merge them into the main branch every day.'),
  c(8, 'merge-queue', 'Merge queue', 'Line up to merge', 'Test each change together with the ones ahead of it, then merge.'),
  c(8, 'gitops', 'GitOps', 'Git is the original', 'A robot keeps the real system matching what\'s written in Git.'),
  c(8, 'dora', 'DORA metrics', 'Measure the pipeline', 'Measure how fast you release and how often it breaks, so you know what to fix.'),
];
// Từ hay gõ nhưng không có trong tên
export const ALSO = { 'manual-deploy': 'ftp copy upload by hand', 'version-control': 'git commit github gitlab history', 'deploy-script': 'bash makefile command', branching: 'branch merge conflict gitflow', build: 'compile package lockfile npm ci', 'automated-test': 'unit test testing', 'continuous-integration': 'ci jenkins github actions gitlab', 'pull-request': 'pr merge request code review approve', 'pipeline-as-code': 'yaml workflow jenkinsfile', 'test-pyramid': 'unit integration e2e', 'parallel-jobs': 'matrix shard parallel slow', 'build-cache': 'npm docker layer slow', 'flaky-test': 'retry random red green quarantine', runner: 'agent machine self hosted wait line', artifact: 'registry tag semver latest digest storage', container: 'docker image dockerfile kubernetes', staging: 'environment dev prod uat', secrets: 'password token api key vault leak', iac: 'terraform pulumi ansible drift infrastructure', 'continuous-delivery': 'cd release button', approval: 'approve sign off cab', 'continuous-deployment': 'cd automatic', rollback: 'go back revert incident undo', 'db-migration': 'expand contract schema column database', 'rolling-update': 'kubernetes health check downtime', 'blue-green': 'load balancer switch traffic', canary: '5% gradual ramp', 'feature-flag': 'toggle switch launchdarkly dark launch', monitoring: 'monitoring alert slo alarm', 'dependency-scan': 'dependabot renovate cve log4j vulnerability library', 'least-privilege': 'oidc iam token permission tj-actions', signing: 'sigstore cosign slsa sbom signature', 'trunk-based': 'main short lived branch', 'merge-queue': 'queue gop bors', gitops: 'argo cd flux reconcile drift', dora: 'lead time mttr deployment frequency metrics' };
export const byId = Object.fromEntries(CONCEPTS.map((x, i) => [x.id, Object.assign(x, { i })]));
const loaded = {};
export const load = id => (loaded[id] ||= import(`./${id}.js`).then(m => ({ ...byId[id], ...m.default }), e => { delete loaded[id]; throw e; }));
