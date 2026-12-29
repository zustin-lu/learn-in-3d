export default [
  ['đếm lượt và kiểm quyền nằm trong service', 'a:client x:ext g:gw s:svc r:cache d:sql', 'ag xg gs sr sd'],
  ['không Redis, cổng tự đếm lượt', 'a:client x:ext g:gw s:svc z:authz d:sql m:mon', 'ag xg gs sz sd sm'],
  ['tách tìm ngăn khỏi đặt ngăn, báo tin qua queue', 'a:client x:ext g:gw t:svc s:svc z:authz r:cache d:sql q:queue w:worker l:audit', 'ag xg gr gt gz zs td sd sq qw sl'],
];
