// Клиентская проверка формы заказа и сообщения без alert()
(() => {
 const form=document.querySelector('[data-order-form]');if(!form)return;
 const status=form.querySelector('[data-form-status]');
 const show=(message,type)=>{if(!status)return;status.textContent=message;status.classList.remove('error','success');status.classList.add(type);status.hidden=false;};
 form.addEventListener('submit',event=>{
  event.preventDefault();
  const name=form.querySelector('[name="name"]'),email=form.querySelector('[name="email"]'),phone=form.querySelector('[name="phone"]'),product=form.querySelector('[name="product"]'),agree=form.querySelector('[name="agree"]');
  const errors=[];
  if(!name?.value.trim())errors.push('Укажите имя.');
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email?.value.trim()||''))errors.push('Проверьте e-mail.');
  if(!/^[+\d][\d\s()\-]{8,}$/.test(phone?.value.trim()||''))errors.push('Проверьте номер телефона.');
  if(!product?.value)errors.push('Выберите товар.');
  if(!agree?.checked)errors.push('Необходимо согласие на обработку данных.');
  const qty=form.querySelector('[name="quantity"]');if(qty&&(Number(qty.value)<1||Number(qty.value)>10))errors.push('Количество должно быть от 1 до 10.');
  if(errors.length){show(errors.join(' '),'error');return;}
  const chosen=products.find(p=>p.id===Number(product.value));
  show('Спасибо, '+name.value.trim()+'! Заявка на «'+(chosen?.title||'товар')+'» подготовлена. Это демонстрационная отправка.','success');
  form.reset();
 });
 form.addEventListener('reset',()=>{if(status){status.hidden=true;status.textContent='';}});
})();
