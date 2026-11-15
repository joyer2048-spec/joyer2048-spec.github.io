
'use strict';
// All visual assets are served locally. No Google Play image-CDN dependency.
// Screenshot links also work when JavaScript is disabled.
(() => {
 const links = Array.from(document.querySelectorAll('[data-gallery-index]'));
 const dialog = document.querySelector('.lightbox');
 if (!dialog || typeof dialog.showModal !== 'function' || !links.length) return;
 const photo = dialog.querySelector('.lightbox-image');
 const counter = dialog.querySelector('.lightbox-counter');
 const caption = dialog.querySelector('.lightbox-caption');
 let index = 0;
 let opener = null;
 const render = () => {
   const link = links[index];
   const source = link.querySelector('img');
   photo.src = source && source.complete && source.naturalWidth ? source.currentSrc : link.href;
   photo.alt = source ? source.alt : 'Home Run Smash gameplay screenshot';
   photo.width = 526; photo.height = 296;
   photo.onerror = () => { photo.onerror = null; photo.src = link.href; };
   counter.textContent = `HOME RUN SMASH · ${index + 1} / ${links.length}`;
   caption.textContent = photo.alt;
 };
 links.forEach((link, n) => link.addEventListener('click', event => {
   // Keep modifier-clicks available to open the original image in another tab.
   if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
   event.preventDefault(); index = n; opener = link; render();
   dialog.showModal(); document.body.classList.add('lightbox-open');
 }));
 const close = () => dialog.close();
 const move = direction => { index = (index + direction + links.length) % links.length; render(); };
 dialog.querySelector('.lightbox-close').addEventListener('click', close);
 dialog.querySelector('.lightbox-prev').addEventListener('click', () => move(-1));
 dialog.querySelector('.lightbox-next').addEventListener('click', () => move(1));
 dialog.addEventListener('keydown', event => {
   if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1); }
   if (event.key === 'ArrowRight') { event.preventDefault(); move(1); }
 });
 dialog.addEventListener('click', event => {
   if (event.target !== dialog) return;
   const r = dialog.getBoundingClientRect();
   if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) close();
 });
 dialog.addEventListener('close', () => {
   document.body.classList.remove('lightbox-open');
   if (opener) opener.focus();
 });
})();
