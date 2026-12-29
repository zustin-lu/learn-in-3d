// Mục lục 38 khái niệm, theo 8 chương của hành trình. Nội dung chi tiết + mô hình nằm ở ./<id>.js (tải khi cần).
export const CHAPTERS = [
  { n: 1, name: 'Open the counter', users: 'One app, 50 customers' },
  { n: 2, name: 'Busy shop, shaky network', users: '10,000 customers' },
  { n: 3, name: 'Don\'t break other people', users: 'The first partner' },
  { n: 4, name: 'Everyone asks differently', users: '12 services' },
  { n: 5, name: 'Who are you?', users: 'Everyone has an account' },
  { n: 6, name: 'Which locker is yours?', users: 'A company rents a floor' },
  { n: 7, name: 'The tricks', users: 'Bad guys take notice' },
  { n: 8, name: 'Keep the house safe', users: '1 million customers' },
];
const c = (ch, id, vi, en, gist) => ({ ch, id, vi, en, gist });
export const CONCEPTS = [
  c(1, 'request-response', 'HTTP request and response', 'Send a slip, get an answer', 'The app sends a slip to the server. The server does the work and sends back an answer.'),
  c(1, 'tls', 'HTTPS and TLS', 'The sealed envelope', 'Data is encrypted on the way, and the app knows for sure it\'s talking to the right server.'),
  c(1, 'rest', 'REST and resources', 'Name things by what they are', 'Everything has an address, and a few familiar actions work on all of it.'),
  c(1, 'status-errors', 'Status codes and errors', 'Give a clear answer', 'A number tells you the result, with an explanation so the app knows what to do next.'),
  c(1, 'validation', 'Input validation', 'Check the slip at the door', 'If a slip has missing, wrong or strange fields, hand it back at once. Don\'t let it into the database.'),
  c(2, 'pagination', 'Cursor pagination', 'Turn one page at a time', 'Return a long list page by page, with a marker showing where the next page starts.'),
  c(2, 'filtering', 'Filtering, sorting and fields', 'Ask for just what you need', 'Let people filter, sort and pick columns, but only from a list you allow.'),
  c(2, 'idempotency', 'Idempotency keys', 'Ten times counts as once', 'Send the same slip again and nothing is done twice. You just get the old result.'),
  c(2, 'etag', 'ETag and optimistic locking', 'Two people, one form', 'Edits based on an old copy are refused, so nobody wipes out someone else\'s work.'),
  c(2, 'rate-limiting', 'Rate limiting', 'So many calls each', 'Each customer gets a set number of calls. When they run out, they wait a bit.'),
  c(3, 'contract', 'OpenAPI and contract tests', 'The written agreement', 'Write down exactly what the API takes and returns, then let a machine check that nobody breaks it.'),
  c(3, 'versioning', 'Versioning and compatibility', 'Change without breaking', 'Adding an optional field is fine. Changing or removing one needs a new version and fair warning.'),
  c(3, 'async-jobs', '202 Accepted and async jobs', 'Take a ticket for slow jobs', 'When a job takes minutes, accept it, hand over a claim ticket and report back when it\'s done.'),
  c(3, 'webhook', 'Webhooks and signatures', 'We\'ll call you with news', 'The server calls the partner when something new happens, with a signature so they can trust it.'),
  c(4, 'graphql', 'GraphQL', 'Customers pick their own dish', 'The app writes down exactly the fields it needs and gets them all in one trip, nothing extra.'),
  c(4, 'n-plus-one', 'N+1 and DataLoader', 'Collect it all in one trip', 'Don\'t ask the database for items one by one. Collect the whole list and ask once.'),
  c(4, 'grpc', 'gRPC and Protocol Buffers', 'The house phone', 'Services in the same house talk in compact messages that follow a fixed template.'),
  c(4, 'api-gateway', 'API gateway and BFF', 'One gate for everyone', 'One way in: it checks passes, counts calls and points to the right service.'),
  c(5, 'password-hashing', 'Password hashing', 'Never keep the real password', 'Store only the fingerprint of a password. If the database leaks, thieves still have to guess each one.'),
  c(5, 'session-cookie', 'Sessions and cookies', 'The entry wristband', 'After login you get a random code. The server looks it up to know who you are.'),
  c(5, 'jwt', 'JWT', 'The ticket with a seal', 'The ticket itself says who you are. It\'s signed, so any change shows. Anyone who finds it can read it.'),
  c(5, 'refresh-token', 'Refresh token rotation', 'Short ticket, exchange slip', 'The ticket expires in minutes. The exchange slip works once, and using it again sets off an alarm.'),
  c(5, 'mfa-passkey', 'MFA and passkeys', 'A leaked password isn\'t enough', 'You also need something you\'re holding. With a passkey, even a fake page can\'t trick you.'),
  c(6, 'oauth', 'OAuth 2.0 and PKCE', 'The permission slip', 'Let another app do one job for you without giving it your password.'),
  c(6, 'oidc', 'OpenID Connect and SSO', 'Let someone else vouch for you', 'Google or your company confirms “this is the right person”, so you don\'t have to keep a password.'),
  c(6, 'roles', 'RBAC and ABAC', 'Every role has its job', 'Give permissions to roles, and roles to people. If nothing says yes, the answer is no.'),
  c(6, 'object-access', 'Object-level authorization', 'Right person, right locker', 'Being logged in isn\'t enough. Every time a locker opens, ask: is this one yours?'),
  c(6, 'tenant-isolation', 'Multi-tenant isolation', 'Everyone in their own home', 'Many companies share one system, and none of them sees another\'s things.'),
  c(7, 'cors', 'CORS and same-origin', 'A strange page asks along', 'The browser won\'t let a strange page read the answer unless the server says it knows that page.'),
  c(7, 'csrf', 'CSRF and SameSite', 'Using your hand to press', 'A strange page makes your browser send a command, cookie included. You need proof that you pressed it.'),
  c(7, 'xss', 'XSS and CSP', 'Text that turns into code', 'Someone else\'s text that your page runs as code. By default, show it as plain text.'),
  c(7, 'sql-injection', 'SQL injection', 'Words slipped into the question', 'Glue a customer\'s text into a command and they can rewrite the command. Keep command and data apart.'),
  c(7, 'ssrf', 'SSRF', 'Sending the server on an errand', 'The server opens a link for a customer and gets led to an internal door. Only let it visit places you know.'),
  c(8, 'secrets', 'Secrets management', 'Where the keys live', 'The system\'s passwords live in a safe, with an expiry date, never in the source code.'),
  c(8, 'encryption-at-rest', 'Encryption at rest and KMS', 'Locked even in storage', 'Data that\'s just sitting there is encrypted too. The key is kept somewhere else, far from the disk.'),
  c(8, 'audit-log', 'Audit log', 'The log you can\'t erase', 'Who did what, to what, and when. You can add to it but never change it.'),
  c(8, 'zero-trust', 'Zero trust and mTLS', 'Check people inside, too', 'Being on the internal network doesn\'t mean you\'re trusted. Every call gets checked.'),
  c(8, 'threat-model', 'Threat modeling and STRIDE', 'Think like a thief first', 'Draw the system, follow every arrow and ask: how could this go wrong?'),
];
// Từ hay gõ nhưng không có trong tên
export const ALSO = { 'request-response': 'http get post header body', tls: 'https ssl certificate eavesdrop wifi', rest: 'url crud get post put patch delete path', 'status-errors': '200 201 400 401 403 404 409 422 429 500 error code problem json', validation: 'schema dto check data mass assignment', pagination: 'paging page offset cursor limit', filtering: 'filter sort search query', idempotency: 'duplicate payment charged twice key retry', etag: 'if-match 412 overwrite lost update version', 'rate-limiting': 'token bucket 429 limit retry-after', contract: 'openapi swagger docs contract test', versioning: 'v1 v2 breaking change sunset deprecation compatible', 'async-jobs': '202 queue polling heavy job export report', webhook: 'hmac callback signature partner event', graphql: 'query schema overfetching resolver', 'n-plus-one': 'dataloader join slow n+1', grpc: 'protobuf http2 stream internal', 'api-gateway': 'bff gateway routing', 'password-hashing': 'bcrypt argon2 salt password leak', 'session-cookie': 'httponly secure samesite login session', jwt: 'token bearer signature claim', 'refresh-token': 'access token rotation expired logout', 'mfa-passkey': '2fa otp totp webauthn phishing sms', oauth: 'pkce scope permission authorization code', oidc: 'sso google login id token saml', roles: 'rbac abac roles permission admin', 'object-access': 'idor bola 403 404 peek change id', 'tenant-isolation': 'saas rls row level security company', cors: 'origin preflight options access-control', csrf: 'samesite token form cookie', xss: 'csp script escape html', 'sql-injection': 'sqli prepared statement parameterized orm', ssrf: 'metadata url internal egress', secrets: 'vault env api key rotate git', 'encryption-at-rest': 'kms aes envelope encryption', 'audit-log': 'log trace history', 'zero-trust': 'mtls spiffe internal service', 'threat-model': 'stride risk attacker' };
export const byId = Object.fromEntries(CONCEPTS.map((x, i) => [x.id, Object.assign(x, { i })]));
const loaded = {};
export const load = id => (loaded[id] ||= import(`./${id}.js`).then(m => ({ ...byId[id], ...m.default }), e => { delete loaded[id]; throw e; }));
