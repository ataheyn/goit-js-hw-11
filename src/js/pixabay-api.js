const key = import.meta.env.VITE_PIXABAY_API_KEY;

export function getImagesByQuery(query) {
  if (!key) return Promise.reject(new Error('Missing API key'));
  const params = new URLSearchParams({
    key,
    q: query,
    image_type: 'photo',
    orientation: 'horizontal',
    safesearch: true,
  });
  return fetch(`https://pixabay.com/api/?${params}`).then((response) => {
    if (!response.ok) throw new Error('Search failed');
    return response.json();
  });
}
