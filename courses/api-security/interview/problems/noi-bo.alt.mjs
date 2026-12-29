export default [
  ['luật nằm trong cổng nội bộ, đo bằng monitor', 'a:client b:gw n:authn c:svc h:gw d:svc v:vault z:authz m:mon q:sql g:gw x:ext', 'ab bn bc ch hd hz cv dv dq dm cg gx'],
  ['chưa có chốt đi ra, dịch vụ gọi thẳng', 'a:client b:gw n:authn c:svc d:svc v:vault z:authz l:audit x:ext', 'ab bn bc cd cv dv dz dl cx'],
  ['nối qua hàng chờ, vé do cổng phát', 'a:client b:gw c:svc k:queue d:svc v:vault z:authz l:audit g:gw x:ext q:sql', 'ab bc ck kd cv dv cz dz dl dq dg gx'],
];
