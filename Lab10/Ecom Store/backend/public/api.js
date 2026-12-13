async function api(path, method = 'GET', data) {
  const response = await fetch(path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      'x-store-key': 'demo-store-key',
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();
  if (!response.ok) {
    const message = result.message.message || result.message;
    throw new Error(Array.isArray(message) ? message.join('\n') : message);
  }
  return result;
}
