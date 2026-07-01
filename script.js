/* ===========================================================
   FOR DILEK ❤️
   Premium Script v1
=========================================================== */

window.addEventListener("load", () => {

    gsap.to("#loader", {
        opacity: 0,
        duration: 1.2,
        delay: 1.5,
        onComplete() {
            document.getElementById("loader").style.display = "none";
        }
    });

});

/* ===========================================================
   Typed.js
=========================================================== */

new Typed("#typedText", {

    strings: [

`Bugün gökyüzü biraz daha mavi...<br><br>

Çünkü senin gülüşün değmiş güne.<br><br>

Bir umut gibi doğmuşsun hayata...<br><br>

Sevgi bırakmışsın dokunduğun her güne.<br><br>

Yeni yaşın;<br>

Mutluluğun en güzelini,<br>

Huzurun en derinini,<br>

Hayallerinin en gerçeğini getirsin sana.<br><br>

Unutma...<br><br>

Bazı insanlar hayatı güzelleştirir.<br>

Sen de onlardan birisin.<br><br>

❤️`

    ],

    typeSpeed:45,

    backSpeed:0,

    showCursor:true,

    cursorChar:"|",

    startDelay:600

});

/* ===========================================================
   GSAP
=========================================================== */

gsap.from(".hero-content",{

    y:100,

    opacity:0,

    duration:1.8,

    ease:"power3.out"

});

gsap.from(".topText",{

    scale:.8,

    opacity:0,

    delay:.3,

    duration:1

});

/* ===========================================================
   Envelope
=========================================================== */

document.getElementById("openLetter").onclick=function(){

    gsap.to("#hero",{

        opacity:0,

        duration:1

    });

    gsap.to(window,{

        duration:1.2,

        scrollTo:"#letterSection"

    });

}

/* ===========================================================
   Continue
=========================================================== */

document.getElementById("continue").onclick=function(){

    gsap.to(window,{

        duration:1.3,

        scrollTo:"#birthdaySection"

    });

}

/* ===========================================================
   Cake
=========================================================== */

document.getElementById("cakeButton").onclick=function(){

    gsap.to(window,{

        duration:1,

        scrollTo:"#cakeSection"

    });

}

/* ===========================================================
   Candles
=========================================================== */

document.querySelectorAll(".candle").forEach(c=>{

c.onclick=function(){

this.style.opacity=".15";

}

});

/* ===========================================================
   Fireworks
=========================================================== */

const canvas=document.getElementById("particles");

const ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;

canvas.height=window.innerHeight;

let fireworks=[];

function Firework(){

this.x=Math.random()*canvas.width;

this.y=canvas.height;

this.target=Math.random()*canvas.height/2;

this.color=`hsl(${Math.random()*360},100%,60%)`;

}

Firework.prototype.draw=function(){

ctx.beginPath();

ctx.arc(this.x,this.y,3,0,Math.PI*2);

ctx.fillStyle=this.color;

ctx.fill();

}

Firework.prototype.update=function(){

this.y-=8;

if(this.y<this.target){

for(let i=0;i<45;i++){

ctx.beginPath();

ctx.arc(

this.x+Math.random()*80-40,

this.y+Math.random()*80-40,

2,

0,

Math.PI*2

);

ctx.fillStyle=this.color;

ctx.fill();

}

this.y=canvas.height;

this.target=Math.random()*canvas.height/2;

}

}

for(let i=0;i<7;i++){

fireworks.push(new Firework());

}

function animate(){

ctx.clearRect(0,0,canvas.width,canvas.height);

fireworks.forEach(f=>{

f.update();

f.draw();

});

requestAnimationFrame(animate);

}

animate();

/* ===========================================================
   Stars
=========================================================== */

const starCanvas=document.getElementById("stars");

const sctx=starCanvas.getContext("2d");

starCanvas.width=window.innerWidth;

starCanvas.height=window.innerHeight;

let stars=[];

for(let i=0;i<300;i++){

stars.push({

x:Math.random()*starCanvas.width,

y:Math.random()*starCanvas.height,

r:Math.random()*2,

o:Math.random()

});

}

function drawStars(){

sctx.clearRect(0,0,starCanvas.width,starCanvas.height);

stars.forEach(s=>{

sctx.beginPath();

sctx.arc(s.x,s.y,s.r,0,Math.PI*2);

sctx.fillStyle=`rgba(255,255,255,${s.o})`;

sctx.fill();

});

requestAnimationFrame(drawStars);

}

drawStars();

/* ===========================================================
   Music Button
=========================================================== */

document.getElementById("musicButton").onclick=function(){

alert("🎵 Buraya romantik piyano müziği eklenecek.");

}

/* ===========================================================
   Scroll Indicator
=========================================================== */

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

document.getElementById("scrollIndicator").style.opacity=0;

}else{

document.getElementById("scrollIndicator").style.opacity=1;

}

});