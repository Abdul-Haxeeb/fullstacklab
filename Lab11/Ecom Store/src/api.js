export async function api(path, method = 'GET', data) {
  const response = await fetch(path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      'x-store-key': 'demo-store-key'
    },
    body: JSON.stringify(data)
  })

  if (!response.headers.get('content-type')?.includes('application/json')) {
    throw new Error('The store API is unavailable. Start the NestJS server with npm start.')
  }

  const result = await response.json()
  if (!response.ok) {
    const message = result.message?.message || result.message || 'Request failed'
    throw new Error(Array.isArray(message) ? message.join(' ') : message)
  }
  return result
}
