export default [
  ['Kiểm quyền đứng ngay sau cổng', 'a:client b:gw c:authz d:svc e:sql f:cache g:queue h:worker', 'ab bc cd ce cf de dg gh'],
  ['Nhớ trong RAM của khối kiểm quyền, không có Redis', 'a:client b:gw c:svc d:authz e:sql f:sql g:queue h:worker i:audit', 'ab bc cd ce df dg gh hf di'],
  ['Sự kiện lấy từ luồng thay đổi của database', 'a:client b:gw c:svc d:svc e:authz f:cache g:sql h:queue i:worker j:audit', 'ab bc bd ce de ef eg gh hi id ej'],
];
