import { getImagesByQuery } from './js/pixabay-api.js';
import {
  form,
  input,
  clearGallery,
  setLoading,
  renderImages,
  noImages,
  showError,
} from './js/render-functions.js';

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const query = input.value.trim();
  if (!query || form.querySelector('button').disabled) return;
  clearGallery();
  setLoading(true);
  getImagesByQuery(query)
    .then(({ hits }) => {
      if (hits.length === 0) {
        noImages();
        return;
      }
      renderImages(hits, query);
    })
    .catch(showError)
    .finally(() => setLoading(false));
});
