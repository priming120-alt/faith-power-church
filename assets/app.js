// 공유·답 보기·복사 공용 동작
function toast(msg){let t=document.querySelector('.toast');if(!t){t=document.createElement('div');t.className='toast';document.body.appendChild(t)}
  t.textContent=msg;t.classList.add('on');setTimeout(()=>t.classList.remove('on'),1800)}
async function sharePage(){const data={title:document.title,url:location.href};
  if(navigator.share){try{await navigator.share(data)}catch(e){}return}
  try{await navigator.clipboard.writeText(location.href);toast('주소를 복사했습니다')}catch(e){prompt('주소를 복사해 주세요',location.href)}}
document.addEventListener('click',e=>{
  const a=e.target.closest('.ans');if(a){a.classList.toggle('on');return}
  const s=e.target.closest('[data-share]');if(s){e.preventDefault();sharePage();return}
  const c=e.target.closest('[data-copy]');if(c){e.preventDefault();const v=c.dataset.copy;(navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject()).then(()=>toast('계좌번호를 복사했습니다')).catch(()=>prompt('계좌번호를 복사해 주세요',v));return}
  const all=e.target.closest('.toggle-all');if(all){const list=document.querySelectorAll('.ans');const on=!all.dataset.on;
    list.forEach(x=>x.classList.toggle('on',on));all.dataset.on=on?'1':'';all.textContent=on?'답 모두 가리기':'답 모두 보기';}
});

/* 영문명 너비를 한글 이름에 맞춤 */
(function(){
  function fit(){
    document.querySelectorAll('[data-fitto]').forEach(function(en){
      var ko=en.parentElement.querySelector(en.getAttribute('data-fitto')); if(!ko) return;
      en.style.letterSpacing='0px';
      var r=document.createRange(); r.selectNodeContents(ko); var kw=r.getBoundingClientRect().width; r.selectNodeContents(en); var ew=r.getBoundingClientRect().width, n=en.textContent.length;
      if(n<2) return; var ls=(kw-ew)/(n-1);
      en.style.letterSpacing=ls+'px'; en.style.marginRight=(-ls)+'px';
    });
  }
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(fit);
  window.addEventListener('load',fit); window.addEventListener('resize',fit); fit();
})();
