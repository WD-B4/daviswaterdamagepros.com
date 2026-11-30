(function(){
  var nav=document.querySelector(".nav");
  var btn=document.querySelector(".navtoggle");
  if(!nav||!btn){return;}
  var mq=window.matchMedia("(max-width:900px)");
  function setOpen(v){
    nav.classList.toggle("open",v);
    btn.setAttribute("aria-expanded",v?"true":"false");
    btn.textContent=v?"Close":"Menu";
    document.documentElement.style.overflow=v&&mq.matches?"hidden":"";
  }
  btn.addEventListener("click",function(){setOpen(!nav.classList.contains("open"));});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"){setOpen(false);}});
  mq.addEventListener("change",function(){setOpen(false);});
  nav.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("a")&&mq.matches){setOpen(false);}});
})();
