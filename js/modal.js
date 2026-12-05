// Быстрый просмотр карточки товара через доступный dialog
(() => {
 const dialog=document.querySelector('#quick-view');
 if(!dialog)return;
 document.addEventListener('click',event=>{
  const button=event.target.closest('[data-quick-view]');if(!button)return;
  const product=products.find(p=>p.id===Number(button.dataset.quickView));if(!product)return;
  const title=dialog.querySelector('[data-modal-title]'),description=dialog.querySelector('[data-modal-description]'),price=dialog.querySelector('[data-modal-price]');
  if(title)title.textContent=product.title;if(description)description.textContent=product.description;if(price)price.textContent=product.price.toLocaleString('ru-RU')+' руб.';
  const add=dialog.querySelector('[data-modal-add]');if(add){add.dataset.addCart=String(product.id);add.disabled=!product.isAvailable;}
  dialog.showModal();
 });
 const close=dialog.querySelector('[data-modal-close]');if(close)close.addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
})();
