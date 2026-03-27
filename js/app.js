let i=0;
function moveSlide(step){
  const slides=document.getElementById('slides');
  i+=step;
  if(i>4)i=0;
  if(i<0)i=4;
  slides.style.transform=`translateX(-${i*100}%)`;
}
setInterval(()=>moveSlide(1),3000);
