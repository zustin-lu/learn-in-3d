// Linh kiện trên bảng trắng và cách viết tiêu chí chấm. File thuần (không DOM) để kiểm tra được bằng node.
export const KINDS = {
  client: { n: 'Users & apps', c: '#e6c27a', ref: 'request-response', d: 'M12 4a3.500 3.500 0 100 7 3.500 3.500 0 000-7zM5 20c.5-4 3.500-6 7-6s6.500 2 7 6' },
  gw: { n: 'API gateway', c: '#a9c3cf', ref: 'api-gateway', d: 'M4 20V9l8-5 8 5v11M9 20v-7h6v7M4 20h16' },
  svc: { n: 'Service', c: '#9fc4aa', ref: 'rest', d: 'M4 4h16v7H4zM4 13h16v7H4zM7.500 7.500h.01M7.500 16.500h.01M12 7.500h5M12 16.500h5' },
  authn: { n: 'Login (IdP)', c: '#e6c27a', ref: 'oidc', d: 'M8 11V8a4 4 0 018 0v3M5 11h14v9H5zM12 14.500v2.500' },
  authz: { n: 'Permission check', c: '#a9d0bc', ref: 'roles', d: 'M12 3l8 3v6c0 4.500-3.300 7.700-8 9-4.700-1.300-8-4.500-8-9V6zM8.500 12l2.500 2.500 4.500-5' },
  cache: { n: 'Redis (sessions, counts)', c: '#dfa596', ref: 'session-cookie', d: 'M13 3L5 14h6l-1 7 8-11h-6z' },
  sql: { n: 'Database', c: '#c2b8d4', ref: 'tenant-isolation', d: 'M5 6c0-1.700 3.100-3 7-3s7 1.300 7 3-3.100 3-7 3-7-1.300-7-3zM5 6v12c0 1.700 3.100 3 7 3s7-1.300 7-3V6M5 12c0 1.700 3.100 3 7 3s7-1.300 7-3' },
  blob: { n: 'File store', c: '#c2b8d4', ref: 'encryption-at-rest', d: 'M4 7l2 13h12l2-13M4 7c0-1.700 3.600-3 8-3s8 1.300 8 3-3.600 3-8 3-8-1.300-8-3z' },
  queue: { n: 'Queue', c: '#e0b48c', ref: 'async-jobs', d: 'M3 8h18v8H3zM8 8v8M13 8v8M18 8v8' },
  worker: { n: 'Worker', c: '#9fc4aa', ref: 'async-jobs', d: 'M12 8.500a3.500 3.500 0 100 7 3.500 3.500 0 000-7zM12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M18.400 5.600l-2.100 2.100M7.700 16.300l-2.100 2.100' },
  vault: { n: 'Secrets vault, KMS', c: '#e0b48c', ref: 'secrets', d: 'M4 4h16v15H4zM12 8.500a3 3 0 100 6 3 3 0 000-6zM12 8.500V7M15 11.500h1.500M7 19v2M17 19v2' },
  audit: { n: 'Audit log', c: '#d3d8cc', ref: 'audit-log', d: 'M6 3h10l3 3v15H6zM9 9h6M9 13h6M9 17h4' },
  mon: { n: 'Monitor', c: '#d3d8cc', ref: 'audit-log', d: 'M3 13h4l3-8 4 14 3-6h4' },
  ext: { n: 'Third party', c: '#d3d8cc', ref: 'webhook', d: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6' },
  note: { n: 'Note', c: '#e3d3a0', d: 'M5 4h14v11l-5 5H5zM14 20v-5h5' },
};

// Tiêu chí: need = phải có khối, link = hai khối phải nối (thẳng hoặc qua gateway), flow = yêu cầu chảy đúng thứ tự.
export const need = (k, label, hint, ans, ref, w = 2) => ({ k: k.split('|'), label, hint, ans, ref, w });
export const link = (a, b, label, hint, ans, ref, w = 2) => ({ a: a.split('|'), b: b.split('|'), label, hint, ans, ref, w });
export const flow = (chain, ans, ref = 'request-response') => ({ flow: chain, label: 'Requests flow in the right order', hint: 'Follow the arrows from start to end: is anything broken or pointing backward?', ans, ref, w: 3 });
export const front = [
  need('client', 'There\'s a caller', 'Where does the first request come from?', 'Put a Users & apps block at the left edge as the starting point.', 'request-response', 1),
  need('gw', 'There\'s a shared front door', 'Checking tickets, counting calls, HTTPS: does each service do it, or one place?', 'An API gateway sits in front of the services. Permission on each item still has to be checked by the service.', 'api-gateway'),
];
export const hasDb = need('sql', 'There\'s a database', 'Turn every machine off and on again. Where is the data?', 'The database keeps the original.', 'rest', 2);
