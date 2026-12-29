export default [
  ['Kiểm khóa ở cổng, kiểm quyền ngay trong service', 'a:client b:gw c:svc d:cache e:sql f:queue g:worker h:audit', 'ab bd bc ce bf fg ge ch'],
  ['Không queue: worker đọc lượt từ nhật ký của cổng', 'a:client b:gw c:authz d:cache e:svc f:sql g:audit h:worker', 'ab bc cd be ef bg gh hf'],
  ['Service bắn sự kiện, giữ bản gốc ở kho file', 'a:client b:gw c:svc d:authz e:cache f:sql g:queue h:worker i:blob j:audit', 'ab be bc cd cf cg gh hi hf cj'],
];
