// Корзина и избранное: хранение в localStorage
(() => {
 const KEY='vioe-cart-v1',FAV='vioe-favorites-v1';
 const safeRead=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))||fallback}catch{return fallback}};
 const save=(key,value)=>localStorage.setItem(key,JSON.stringify(value));
 const getCart=()=>safeRead(KEY,[]);
 const getFavorites=()=>safeRead(FAV,[]);
 const find=id=>products.find(p=>p.id===Number(id));
 function add(id){const p=find(id);if(!p||!p.isAvailable)return;const cart=getCart();const row=cart.find(x=>x.id===p.id);if(row)row.qty=Math.min(10,row.qty+1);else cart.push({id:p.id,qty:1});save(KEY,cart);updateBadges();showNotice('Товар добавлен в корзину.');}
 function remove(id){save(KEY,getCart().filter(x=>x.id!==Number(id)));renderCart();}
 function setQty(id,qty){const cart=getCart();const row=cart.find(x=>x.id===Number(id));if(row)row.qty=Math.max(1,Math.min(10,Number(qty)||1));save(KEY,cart);renderCart();}
 function toggleFavorite(id){const list=getFavorites();const n=Number(id);save(FAV,list.includes(n)?list.filter(x=>x!==n):[...list,n]);document.querySelectorAll('[data-favorite="'+n+'"]').forEach(b=>{const on=getFavorites().includes(n);b.setAttribute('aria-pressed',String(on));b.textContent=on?'♥':'♡'});showNotice('Избранное обновлено.');}
 function updateBadges(){const total=getCart().reduce((s,x)=>s+x.qty,0);document.querySelectorAll('[data-cart-count]').forEach(el=>el.textContent=String(total));}
 function showNotice(message){const el=document.querySelector('[data-global-status]');if(el)el.textContent=message;}
 function renderCart(){
  const root=document.querySelector('[data-cart-page]');if(!root){updateBadges();return;}
  const list=root.querySelector('[data-cart-list]'),empty=root.querySelector('[data-cart-empty]'),summary=root.querySelector('[data-cart-summary]');
  const rows=getCart();list.replaceChildren();
  rows.forEach(row=>{const p=find(row.id);if(!p)return;const item=document.createElement('article');item.classList.add('cart-item');
   const thumb=document.createElement('div');thumb.classList.add('cart-thumb');thumb.setAttribute('aria-hidden','true');
   if(p.image==='jacket'||p.image==='hoodie'||p.image==='backpack')thumb.style.backgroundImage='url("https://raw.githubusercontent.com/Violetta11383829/kr3-responsive-shop/main/images/'+p.image+'-md.webp")';
   else {thumb.style.backgroundImage='url("https://raw.githubusercontent.com/Violetta11383829/kr3-responsive-shop/main/images/vioe-products.webp")';thumb.style.backgroundSize='500% 300%';thumb.style.backgroundPosition=p.position;}
   const info=document.createElement('div');const title=document.createElement('h3');title.textContent=p.title;
   const price=document.createElement('p');price.textContent=p.price.toLocaleString('ru-RU')+' руб. за шт.';
   const actions=document.createElement('div');actions.classList.add('cart-item__actions');
   const label=document.createElement('label');label.textContent='Кол-во ';const qty=document.createElement('input');qty.type='number';qty.min='1';qty.max='10';qty.value=String(row.qty);qty.setAttribute('aria-label','Количество: '+p.title);qty.dataset.qty=String(p.id);label.append(qty);
   const del=document.createElement('button');del.type='button';del.classList.add('button','button--secondary');del.textContent='Удалить';del.dataset-remove=String(p.id);
   actions.append(label,del);info.append(title,price,actions);item.append(thumb,info);list.append(item);
  });
  empty.hidden=rows.length>0;summary.hidden=rows.length===0;
  const subtotal=rows.reduce((sum,row)=>sum+(find(row.id)?.price||0)*row.qty,0);
  const promo=localStorage.getItem('vioe-promo')==='VIOE10';const discount=promo?Math.round(subtotal*.1):0;
  const sub=summary.querySelector('[data-subtotal]'),disc=summary.querySelector('[data-discount]'),total=summary.querySelector('[data-total]');
  if(sub)sub.textContent=subtotal.toLocaleString('ru-RU')+' руб.';if(disc)disc.textContent='−'+discount.toLocaleString('ru-RU')+' руб.';if(total)total.textContent=(subtotal-discount).toLocaleString('ru-RU')+' руб.';
  updateBadges();
 }
 document.addEventListener('click',e=>{
  const addBtn=e.target.closest('[data-add-cart]');if(addBtn)add(addBtn.dataset.addCart);
  const removeBtn=e.target.closest('[data-remove]');if(removeBtn)remove(removeBtn.dataset.remove);
  const favBtn=e.target.closest('[data-favorite]');if(favBtn)toggleFavorite(favBtn.dataset.favorite);
  if(e.target.closest('[data-clear-cart]')){save(KEY,[]);renderCart();}
  if(e.target.closest('[data-apply-promo]')){const input=document.querySelector('[data-promo-input]');const status=document.querySelector('[data-promo-status]');if(input?.value.trim().toUpperCase()==='VIOE10'){localStorage.setItem('vioe-promo','VIOE10');if(status)status.textContent='Промокод применён: скидка 10%.';}else{localStorage.removeItem('vioe-promo');if(status)status.textContent='Промокод не найден.';}renderCart();}
 });
 document.addEventListener('change',e=>{if(e.target.matches('[data-qty]'))setQty(e.target.dataset.qty,e.target.value);});
 window.VioeStore={add,getCart,getFavorites,isFavorite:id=>getFavorites().includes(Number(id)),updateBadges,renderCart,showNotice};
 document.addEventListener('DOMContentLoaded',renderCart);renderCart();
})();
