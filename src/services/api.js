import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'text/plain',
  },
  responseType: 'text',
  timeout: 15000,
});

export async function shortenUrl(originalUrl) {
  const response = await api.post('/short', originalUrl, {
    transformRequest: [(data) => data],
  });

  return response.data.trim();
}

export function getApiErrorMessage(error) {
  if (axios.isAxiosError(error)) {
    const responseMessage =
      typeof error.response?.data === 'string'
        ? error.response.data.trim()
        : '';

    if (responseMessage) {
      return responseMessage;
    }

    if (error.code === 'ECONNABORTED') {
      return 'The request took too long. Please try again.';
    }

    if (!error.response) {
      return 'Could not reach the URL service. Check that the backend is running on port 6060.';
    }

    return `The URL service returned an error (${error.response.status}). Please try again.`;
  }

  return 'Something went wrong while shortening your URL. Please try again.';
}
