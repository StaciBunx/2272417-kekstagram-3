
const pictureTemplate = document.querySelector('#picture').content;

const createPicture = ({ id, url, description, likes, comments }) => {
  const fragment = pictureTemplate.cloneNode(true);
  const picture = fragment.querySelector('.picture');
  const img = picture.querySelector('.picture__img');
  img.src = url;
  img.alt = description;
  picture.querySelector('.picture__comments').textContent = comments.length;
  picture.querySelector('.picture__likes').textContent = likes;
  picture.dataset.id = id;
  return picture;
};

const renderPictures = (photosData, container) => {
  const fragment = document.createDocumentFragment();
  photosData.forEach((photo) => fragment.appendChild(createPicture(photo)));
  container.appendChild(fragment);
};

export { renderPictures };
