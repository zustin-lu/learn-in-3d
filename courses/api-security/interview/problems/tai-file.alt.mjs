export default [
  ['Kiểm quyền trong service, một kho hai ngăn', 'a:client b:gw c:svc d:sql e:blob f:queue g:worker h:vault i:audit', 'ab bc cd ae ef fg ge gd gh ci'],
  ['File nhỏ nên đi qua API, không ký liên kết', 'a:client b:gw c:svc d:authz e:sql f:blob g:queue h:worker i:vault j:audit', 'ab bc cd ce cf cg gh hf ci cj'],
  ['Thuê bên ngoài quét, API bỏ việc vào queue', 'a:client b:gw c:svc d:authz e:sql f:blob g:queue h:worker i:ext j:vault k:audit', 'ab bc cd ce af cg gh hi hf he cj ck'],
];
