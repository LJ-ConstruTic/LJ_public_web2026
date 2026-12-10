const target = process.env.CMS_API_TARGET || 'https://ap-v2-1.ljconstrutic.com';

module.exports = {
  '/v2': {
    target,
    secure: true,
    changeOrigin: true,
    configure(proxy) {
      proxy.on('error', (error, _request, response) => {
        if (!response || response.headersSent) return;

        response.writeHead(502, { 'Content-Type': 'application/json; charset=utf-8' });
        response.end(
          JSON.stringify({
            code: 'CMS_UPSTREAM_UNAVAILABLE',
            message: 'The CMS API is temporarily unavailable.',
          }),
        );

        console.error(`[CMS proxy] ${error.code ?? 'UPSTREAM_ERROR'}: ${target}`);
      });
    },
  },
};
