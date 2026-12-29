export default [
  ['mỗi khách một kho, chưa có Redis', 'a:client b:gw i:authn s:svc d:sql k:sql v:vault l:audit q:queue w:worker', 'ab bi bs sd sk sv sl sq qw wd'],
  ['kiểm quyền tách riêng, worker chạy theo lịch', 'a:client b:gw i:authn z:authz s:svc d:sql v:vault l:audit c:cache w:worker', 'ab bi bc bs sz zl sd dv wd wl'],
  ['service tự nhận khách, không gateway', 'a:client s:svc i:authn d:sql v:vault c:cache l:audit q:queue w:svc', 'as si sc sd sv sl sq qw wd'],
];
