export default [
  ['khối Đăng nhập lo luôn việc đặt lại', 'a:client g:gw i:authn r:cache d:sql q:queue w:worker e:ext', 'ag gi ir id iq qw we wd'],
  ['phiên trong Postgres, cổng tự đếm lượt', 'a:client g:gw s:svc d:sql q:queue w:worker e:ext l:audit', 'ag gs sd sq qw we wd sl'],
  ['dịch vụ thông báo chung đứng sau queue', 'a:client g:gw s:svc r:cache d:sql q:queue n:svc e:ext m:mon', 'ag gr gs sr sd sq qn nd ne sm'],
];
