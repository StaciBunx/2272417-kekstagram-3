import { isEscapeKey } from './util.js';

const AVATAR_WIDTH = 35;
const AVATAR_HEIGHT = 35;

const bigPicture = document.querySelector('.big-picture');
const bigPictureCloseButton = bigPicture.querySelector('.big-picture__cancel');
const commentsList = bigPicture.querySelector('.social__comments');
const commentsCount = bigPicture.querySelector('.social__comment-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');

let renderedPhotos = [];

const createComment = ({ avatar, name, message }) => {
  const li = document.createElement('li');
  li.className = 'social__comment';
  const img = document.createElement('img');
  img.className = 'social__picture';
  img.src = avatar;
  img.alt = `Аватар комментатора ${name}`;
  img.width = AVATAR_WIDTH;
  img.height = AVATAR_HEIGHT;
  const p = document.createElement('p');
  p.className = 'social__text';
  p.textContent = message;
  li.append(img, p);
  return li;
};

const renderComments = (comments) => {
  commentsList.textContent = '';
  const fragment = document.createDocumentFragment();
  comments.forEach((comment) => {
    fragment.appendChild(createComment(comment));
  });
  commentsList.appendChild(fragment);
};

const createBigPicture = (photo) => {
  const bigImg = bigPicture.querySelector('.big-picture__img img');
  bigImg.src = photo.url;
  bigImg.alt = photo.description;
  bigPicture.querySelector('.social__caption').textContent = photo.description;
  bigPicture.querySelector('.likes-count').textContent = photo.likes;
  bigPicture.querySelector('.social__comment-shown-count').textContent = photo.comments.length;
  bigPicture.querySelector('.social__comment-total-count').textContent = photo.comments.length;
  renderComments(photo.comments);
};

const openBigPicture = () => {
  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');
  commentsCount.classList.add('hidden');
  commentsLoader.classList.add('hidden');
  document.addEventListener('keydown', onDocumentKeydown);
};

function closeBigPicture () {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
  commentsCount.classList.remove('hidden');
  commentsLoader.classList.remove('hidden');
  document.removeEventListener('keydown', onDocumentKeydown);
}

function onDocumentKeydown (evt) {
  if (isEscapeKey(evt)) {
    closeBigPicture();
  }
}

const onCloseButtonClick = () => {
  closeBigPicture();
};
const onPictureClick = (evt) => {
  const picture = evt.target.closest('.picture');
  if (!picture) {
    return;
  }
  evt.preventDefault();
  const id = Number(picture.dataset.id);
  const foundPhoto = renderedPhotos.find((photo) => photo.id === id);
  createBigPicture(foundPhoto);
  openBigPicture();
};

const renderBigPicture = (photos, container) => {
  renderedPhotos = photos;
  container.addEventListener('click', onPictureClick);
  bigPictureCloseButton.addEventListener('click', onCloseButtonClick);
};

export { renderBigPicture };
