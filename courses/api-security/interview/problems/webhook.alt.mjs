export default [
  ['Không Redis, kiểm địa chỉ ở chốt riêng, hàng gửi lại riêng', 'a:svc q:queue w:worker z:authz x:ext k:queue d:sql v:vault p:client h:gw s:svc m:mon', 'aq qw wz zx wk kw wd wv ph hs sd dm'],
  ['Dùng luôn database làm hàng đợi (outbox)', 'a:svc d:sql w:worker g:gw x:ext c:cache v:vault p:client h:gw s:svc m:mon', 'ad dw wg gx wd wc wv ph hs sd dm'],
  ['Bộ chia tin và nhóm worker riêng cho đối tác chậm', 'a:svc q:queue f:worker n:queue k:queue w:worker t:worker g:gw x:ext c:cache d:sql v:vault p:client h:gw s:svc', 'aq qf fn fk fc nw kt wg tg gx wd td wv tv ph hs sd'],
];
