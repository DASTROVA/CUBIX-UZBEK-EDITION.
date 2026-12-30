// O'yin ochilganda studiya animatsiyasi (intro.mp4). O'tkazib yuborib bo'lmaydi.
(()=>{
  const box=document.getElementById('intro'),video=box.querySelector('video'),hint=box.querySelector('p');
  let done=false,waiting=false,timer;
  function close(){
    if(done)return;done=true;clearTimeout(timer);video.pause();
    removeEventListener('keydown',press,true);document.removeEventListener('visibilitychange',resume);
    box.style.opacity=0;setTimeout(()=>{box.remove();URL.revokeObjectURL(video.src);},450);
  }
  // video 15 soniya davomida umuman siljimasa, o'yin baribir ochiladi
  function watch(){clearTimeout(timer);timer=setTimeout(()=>document.hidden?watch():close(),15000);}
  async function play(){
    try{
      await video.play();waiting=false;hint.textContent='';watch();
    }catch(e){
      // brauzer ovozli videoni o'zi boshlashga ruxsat bermadi: bir marta bosish kerak
      if(e.name==='NotAllowedError'){waiting=true;clearTimeout(timer);hint.textContent='▶ Boshlash uchun bosing';}else if(e.name!=='AbortError')close();
    }
  }
  function resume(){if(!document.hidden&&!waiting&&video.src&&!video.ended)play();}
  // bosish va tugmalar videoni yopmaydi, o'yinga ham o'tmaydi
  function press(e){e.preventDefault();e.stopPropagation();if(video.src&&video.paused)play();}
  box.addEventListener('click',press);
  addEventListener('keydown',press,true);
  document.addEventListener('visibilitychange',resume);
  video.addEventListener('timeupdate',()=>{if(!done)watch();});
  video.addEventListener('ended',close);video.addEventListener('error',close);
  timer=setTimeout(close,30000); // umuman yuklanmasa kutib o'tirmaymiz
  // to'liq yuklab olamiz: hotspot serveri va oflayn rejimda ham bir xil ishlaydi
  fetch('intro.mp4').then(r=>{if(!r.ok)throw 0;return r.blob();}).then(b=>{
    if(done)return;video.src=URL.createObjectURL(new Blob([b],{type:'video/mp4'}));play();
  }).catch(close);
})();
