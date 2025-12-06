/* Avatar tilt */
(function avatarTilt(){
  const avatarCard=document.querySelector('.avatar-card');
  const avatarWrap=document.querySelector('.avatar-wrap');
  if(!avatarCard||!avatarWrap)return;
  let w=avatarCard.offsetWidth,h=avatarCard.offsetHeight;
  let mx=0,my=0,raf=null,maxTilt=12;
  avatarCard.addEventListener('mousemove',(e)=>{
    mx=(e.offsetX/w)*2-1;
    my=(e.offsetY/h)*2-1;
    if(!raf)raf=requestAnimationFrame(update);
  });
  avatarCard.addEventListener('mouseleave',()=>{
    mx=0;my=0;
    if(!raf)raf=requestAnimationFrame(update);
  });
  function update(){
    const rx=(-my*maxTilt).toFixed(2), ry=(mx*maxTilt).toFixed(2);
    avatarWrap.style.transform=`perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    if(Math.abs(rx)<0.1&&Math.abs(ry)<0.1){
      avatarWrap.style.transform='perspective(900px) rotateX(0) rotateY(0)';
      cancelAnimationFrame(raf); raf=null; return;
    }
    raf=requestAnimationFrame(update);
  }
})();

/* particles minimal */
particlesJS('particles-js',{
  particles:{number:{value:40},color:{value:"#ffffff"},
    shape:{type:'circle'},size:{value:3},
    opacity:{value:0.7},move:{speed:0.4}},
  interactivity:{events:{onhover:{enable:false}}}
});

/* gsap entrance */
gsap.from('.headline',{y:20,opacity:0,duration:1});
gsap.from('.lead',{y:20,opacity:0,duration:1,delay:0.3});
