(()=>{
 const menu=document.getElementById('menu'),nav=document.getElementById('nav');
 const mobile=matchMedia('(max-width:800px)');
 function setOpen(open){
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'關閉選單':'開啟選單');
  if(open)nav.scrollTop=0;
 }
 menu.onclick=()=>setOpen(!nav.classList.contains('open'));
 document.addEventListener('click',e=>{
  if(!menu.contains(e.target)&&(!nav.contains(e.target)||e.target.closest('a')))setOpen(false);
 });
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&nav.classList.contains('open')){setOpen(false);menu.focus()}
 });
 document.addEventListener('focusin',e=>{
  if(!nav.contains(e.target)&&!menu.contains(e.target))setOpen(false)
 });
 mobile.addEventListener('change',()=>setOpen(false));
 const search=document.getElementById('search');
 if(search){
  const focusSearch=()=>search.focus({preventScroll:true});
  document.getElementById('find').onclick=e=>{
   e.preventDefault();setOpen(false);location.hash='shop';document.getElementById('shop').scrollIntoView();focusSearch();
  };
  if(location.hash==='#search')focusSearch();
 }
})();
