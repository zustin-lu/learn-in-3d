export default [
  ['Webhook vào hàng đợi, worker xử lý sau', 'a:client b:gw c:svc h:svc q:queue w:worker d:sql e:ext l:audit v:vault', 'ae ab bc cd ce eb bh hq qw wd we cl cv'],
  ['Thu tiền qua outbox: service ghi, worker gọi cổng', 'a:client b:gw c:svc d:sql w:worker e:ext h:svc l:audit', 'ae ab bc cd dw we eh hd wl'],
  ['Có Redis đếm lượt ở gateway', 'a:client b:gw r:cache c:svc d:sql w:worker e:ext l:audit v:vault', 'ae ab br bc cd ce ec we wd cl cv'],
];
