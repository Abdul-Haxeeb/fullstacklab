import axios from 'axios'

// One Axios client is shared by the storefront and account pages.
// Vite proxies these relative URLs to the NestJS backend in development.
const apiClient = axios.create({
  baseURL: '/',
  headers: {
    'Content-Type': 'application/json',
    'x-store-key': 'demo-store-key'
  },
  withCredentials: true
})

apiClient.interceptors.response.use(
  response => response,
  error => {
    if (!error.response) {
      return Promise.reject(
        new Error('The store API is unavailable. Start the NestJS server with npm start.')
      )
    }

    const responseMessage = error.response.data?.message
    const message = responseMessage?.message || responseMessage || 'Request failed'
    return Promise.reject(new Error(Array.isArray(message) ? message.join(' ') : message))
  }
)

export async function api(path, method = 'GET', data) {
  const response = await apiClient({
    url: path,
    method,
    data
  })

  return response.data
}

export { apiClient }
