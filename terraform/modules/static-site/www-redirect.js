// Sends www.example.com to example.com. Runs in CloudFront, before the cache.
function handler(event) {
  var request = event.request;
  var host = request.headers.host.value;

  if (!host.startsWith('www.')) {
    return request;
  }

  var query = request.rawQueryString();
  var url = 'https://' + host.slice(4) + request.uri + (query ? '?' + query : '');

  return {
    statusCode: 301,
    statusDescription: 'Moved Permanently',
    headers: { location: { value: url } },
  };
}
