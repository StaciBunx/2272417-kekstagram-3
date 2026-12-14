
const pictureTemplate = document.querySelector('#picture').content;

const createPicture = ({ url, description, likes, comments }) => {
  const fragment = pictureTemplate.cloneNode(true);
  const pictureElement = fragment.querySelector('.picture');

  const img = pictureElement.querySelector('.picture__img');
  img.src = url;
  img.alt = description;
  pictureElement.querySelector('.picture__comments').textContent = comments.length;
  pictureElement.querySelector('.picture__likes').textContent = likes;

  return pictureElement;
};

const renderPictures = (photosData, container) => {
  const fragment = document.createDocumentFragment();
  photosData.forEach((photo) => {
    const picture = createPicture(photo);
    picture.dataset.id = photo.id;
    fragment.appendChild(picture);
  }
  );
  container.appendChild(fragment);
};

export { renderPictures };
