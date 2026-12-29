export default [
  ['phiên nằm ngay trong Postgres', 'a:client g:gw i:authn d:sql k:vault l:audit s:svc', 'ag gi gs id ik il'],
  ['đăng nhập là một service thường', 'a:client g:gw s:svc r:cache d:sql k:vault m:mon', 'ag gs sr sd sk sm'],
  ['app và web hai lối, có báo tin máy lạ', 'a:client b:client g:gw i:authn r:cache d:sql k:vault q:queue w:worker e:ext l:audit', 'ag bg gi gr id ik iq qw we il'],
];
