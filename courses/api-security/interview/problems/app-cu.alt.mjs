export default [
  ['một dịch vụ, chưa tách BFF', 'a:client x:ext b:gw n:authn m:mon s:svc d:sql w:worker', 'ab xb bn bm bs sd wd'],
  ['BFF là hai gateway riêng, có cache', 'a:client c:client x:ext b:gw e:gw n:authn m:mon s:svc h:cache d:sql w:worker', 'ab ce xb bs es sn sm sh sd wd'],
  ['chép dữ liệu qua hàng chờ, đếm bằng nhật ký', 'a:client b:gw f:svc s:svc n:authn l:audit d:sql q:queue w:worker', 'ab bf fs bn bl sd sq qw wd'],
];
