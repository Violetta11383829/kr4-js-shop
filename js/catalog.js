// Генерация каталога, поиск, фильтрация и сортировка
(() => {
 const root=document.querySelector('[data-catalog]');
 if(!root || !Array.isArray(window.products)) { console.error('VIOÉ: каталог или массив товаров не найден.'); return; }
 const products=window.products;
 const list=root.querySelector('[data-products]');
 if(!list) { console.error('VIOÉ: контейнер карточек не найден.'); return; }
 const search=root.querySelector('[data-search]');
 const category=root.querySelector('[data-category]');
 const sort=root.querySelector('[data-sort]');
 const availability=root.querySelector('[data-available]');
 const count=root.querySelector('[data-count]');
 const empty=root.querySelector('[data-empty]');
 const priceFrom=root.querySelector('[data-price-from]');
 const priceTo=root.querySelector('[data-price-to]');
 const sprite='https://raw.githubusercontent.com/Violetta11383829/kr3-responsive-shop/main/images/vioe-products.webp';
 const imageUrls={
  jacket:'https://raw.githubusercontent.com/Violetta11383829/kr3-responsive-shop/main/images/jacket-md.webp',
  hoodie:'https://raw.githubusercontent.com/Violetta11383829/kr3-responsive-shop/main/images/hoodie-md.webp',
  backpack:'https://raw.githubusercontent.com/Violetta11383829/kr3-responsive-shop/main/images/backpack-md.webp',
  sweatshirt:'https://raw.githubusercontent.com/Violetta11383829/kr3-responsive-shop/main/images/vioe-sweatshirt.jpg'
 };
 function makeCard(product){
  const li=document.createElement('li'); li.classList.add('product-card');
  const photo=document.createElement('div'); photo.classList.add('product-card__image');
  photo.setAttribute('role','img'); photo.setAttribute('aria-label',product.title);
  if(imageUrls[product.image]) photo.style.backgroundImage='url("'+imageUrls[product.image]+'")';
  else {photo.style.backgroundImage='url("'+sprite+'")';photo.style.backgroundSize='500% 300%';photo.style.backgroundPosition=product.position;}
  const body=document.createElement('div');body.classList.add('product-card__body');
  const title=document.createElement('h3');title.textContent=product.title;
  const description=document.createElement('p');description.textContent=product.description;
  const price=document.createElement('p');price.classList.add('product-card__price');price.textContent=product.price.toLocaleString('ru-RU')+' руб.';
  const state=document.createElement('span');state.classList.add('badge');state.textContent=product.isAvailable?'В наличии':'Нет в наличии';
  const actions=document.createElement('div');actions.classList.add('product-card__actions');
  const details=document.createElement('button');details.type='button';details.classList.add('button','button--secondary');details.textContent='Подробнее';details.dataset.quickView=String(product.id);
  const add=document.createElement('button');add.type='button';add.classList.add('button');add.textContent='В корзину';add.dataset.addCart=String(product.id);add.disabled=!product.isAvailable;
  // Привязываем обработчик непосредственно к кнопке — добавление не зависит от всплытия события.
  add.addEventListener('click', event => {
   event.preventDefault();
   event.stopPropagation();
   try {
    // Записываем напрямую в тот же формат, который читает cart.js.
    const key = 'vioe-cart-v1';
    const stored = JSON.parse(window.localStorage.getItem(key) || '[]');
    const cart = Array.isArray(stored) ? stored : [];
    const row = cart.find(item => Number(item.id) === Number(product.id));
    if (row) row.qty = Math.min(10, Math.max(1, Number(row.qty) || 1) + 1);
    else cart.push({ id: Number(product.id), qty: 1 });
    window.localStorage.setItem(key, JSON.stringify(cart));

    const total = cart.reduce((sum, item) => sum + Math.max(0, Number(item.qty) || 0), 0);
    document.querySelectorAll('[data-cart-count]').forEach(el => { el.textContent = String(total); });

    if (window.VioeStore && typeof window.VioeStore.renderCart === 'function') {
     window.VioeStore.renderCart();
    }
    const status = document.querySelector('[data-global-status]');
    if (status) status.textContent = 'Товар «' + product.title + '» добавлен в корзину.';
   } catch (error) {
    console.error('VIOÉ: не удалось добавить товар в корзину.', error);
    const status = document.querySelector('[data-global-status]');
    if (status) status.textContent = 'Не удалось сохранить корзину. Разреши сайту использовать локальное хранилище браузера.';
   }
  });
  const fav=document.createElement('button');fav.type='button';fav.classList.add('icon-button','favorite-button');fav.textContent='♡';fav.setAttribute('aria-label','Добавить в избранное');fav.setAttribute('aria-pressed',String(Boolean(window.VioeStore && window.VioeStore.isFavorite && window.VioeStore.isFavorite(product.id))));fav.dataset.favorite=String(product.id);
  actions.append(details,add,fav);body.append(title,description,price,state,actions);li.append(photo,body);return li;
 }
 function render(){
  const q=(search?.value||'').trim().toLocaleLowerCase('ru');
  const cat=category?.value||'all';const mode=sort?.value||'default';
  const min=priceFrom?.value===''||!priceFrom?0:Number(priceFrom.value);
  const max=priceTo?.value===''||!priceTo?Infinity:Number(priceTo.value);
  let result=products.filter(p=>(p.title.toLocaleLowerCase('ru').includes(q))&&(cat==='all'||p.category===cat)&&p.price>=min&&p.price<=max&&(!availability?.checked||p.isAvailable));
  if(mode==='price-asc') result=[...result].sort((a,b)=>a.price-b.price);
  if(mode==='price-desc') result=[...result].sort((a,b)=>b.price-a.price);
  if(mode==='title') result=[...result].sort((a,b)=>a.title.localeCompare(b.title,'ru'));
  list.replaceChildren();result.forEach(p=>list.append(makeCard(p)));
  if(count) count.textContent='Найдено товаров: '+result.length;
  if(empty) empty.hidden=result.length!==0;
 }
 [search,category,sort,availability,priceFrom,priceTo].forEach(el=>{if(el)el.addEventListener(el===search?'input':'change',render);});
 const reset=root.querySelector('[data-reset-filters]');
 if(reset) reset.addEventListener('click',()=>{if(search)search.value='';if(category)category.value='all';if(sort)sort.value='default';if(availability)availability.checked=false;if(priceFrom)priceFrom.value='';if(priceTo)priceTo.value='';render();});
 render();
})();
