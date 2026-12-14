import { renderPictures } from './render.js';
import { createPhotos, OBJECT_QNT } from './data.js';
import { renderBigPicture } from './render-big.js';

const picturesContainer = document.querySelector('.pictures');
const photos = createPhotos(OBJECT_QNT);

renderPictures(photos, picturesContainer);
renderBigPicture(photos, picturesContainer);
