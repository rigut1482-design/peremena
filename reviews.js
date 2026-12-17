'use strict';
const cards=document.querySelector('#review-cards');
const message=document.querySelector('#review-message');
async function loadReviews(){
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),10000);
  try{
    const response=await fetch('https://gtnyfejkbxmvxlnipexx.supabase.co/rest/v1/rpc/community',{
      method:'POST',headers:{apikey:'sb_publishable_Z_bzSihlLueI3Jka5LE7pA_OuZ4GAXf','Content-Type':'application/json'},
      body:JSON.stringify({p_mode:'public'}),signal:controller.signal,credentials:'omit'
    });
    if(!response.ok) throw Error();
    const {items}=await response.json();
    if(!Array.isArray(items)) throw Error();
    const next=document.createDocumentFragment();
    for(const {stars,msg} of items){
      if(!Number.isInteger(stars)||stars<1||stars>5||typeof msg!=='string') continue;
      const card=document.createElement('article');
      const rating=document.createElement('div');
      rating.textContent='★'.repeat(stars)+'☆'.repeat(5-stars);
      rating.setAttribute('role','img');
      rating.setAttribute('aria-label',stars+' из 5');
      const body=document.createElement('p');
      body.textContent=msg;
      card.append(rating,body);
      next.append(card);
    }
    message.textContent=next.childElementCount?'':'Пока нет опубликованных отзывов.';
    cards.replaceChildren(next);
    cards.hidden=!cards.childElementCount;
  }catch{
    message.textContent='Не удалось загрузить отзывы. ';
    const retry=document.createElement('button');
    retry.textContent='Повторить';
    retry.onclick=()=>{message.textContent='Загружаем отзывы…';loadReviews()};
    message.append(retry);
  }finally{clearTimeout(timeout)}
}
loadReviews();
