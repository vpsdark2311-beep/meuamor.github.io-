/* ==========================================
   MEU AMOR ❤️
   Desenvolvido especialmente para ela
========================================== */

const intro = document.getElementById("intro");
const heartScreen = document.getElementById("heartScreen");
const letterScreen = document.getElementById("letterScreen");
const finalScreen = document.getElementById("finalScreen");

const startButton = document.getElementById("startButton");
const continueButton = document.getElementById("continueButton");

const music = document.getElementById("music");
const letterText = document.getElementById("letterText");

let started = false;

/* ==========================================
   CARTA
========================================== */

const letter = `Meu Amorrr ❤️

Desde que você entrou na minha vida,
tudo ficou mais bonitooo e mais maravilhoso.

Você transformou meus dias em momentos felizes
e me fez entender o verdadeiro significado do amorrrr.

Obrigado por cada sorriso,
cada momento ao seu lado
e cada motivo para ser um homem melhor.

Eu prometo estar sempre aqui por voceeee.

Eu te amo infinitamenteeeeee
meu AMORRRRR ❤️❤️❤️❤️`;
function showScreen(screen){

    document
    .querySelectorAll(".screen")
    .forEach(s=>s.classList.remove("active"));

    screen.classList.add("active");

}
/* ==========================================
   ESTRELAS
========================================== */

const stars = document.getElementById("stars");

function createStars(){

    for(let i=0;i<250;i++){

        const star=document.createElement("div");

        star.className="star";

        star.style.left=Math.random()*100+"%";

        star.style.top=Math.random()*100+"%";

        star.style.animationDelay=Math.random()*4+"s";

        stars.appendChild(star);

    }

}

createStars();
/* ==========================================
   CORAÇÕES
========================================== */

const floating=document.getElementById("floating-hearts");

function createHeart(){

    const heart=document.createElement("div");

    heart.className="heart";

    heart.innerHTML="❤️";

    heart.style.left=Math.random()*100+"%";

    heart.style.animationDuration=
    4+Math.random()*4+"s";

    floating.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },8000);

}

setInterval(createHeart,500);
/* ==========================================
   BOTÃO
========================================== */

startButton.onclick=()=>{

    if(started) return;

    started=true;

    music.play().catch(()=>{});

    showScreen(heartScreen);

    setTimeout(drawHeart,800);

};
/* ==========================================
   BLOCO 6 - CORAÇÃO
========================================== */

const heartText = document.getElementById("heartText");

const words = [];

function createHeartWords(){

    const scale = 16;

    for(let t=0; t<Math.PI*2; t+=0.035){

        const x = 16*Math.pow(Math.sin(t),3);

        const y =
        13*Math.cos(t)
        -5*Math.cos(2*t)
        -2*Math.cos(3*t)
        -Math.cos(4*t);

        words.push({

            x:x*scale,

            y:-y*scale

        });

    }

}

createHeartWords();

let index = 0;

function drawHeart(){

    if(index>=words.length){

        setTimeout(showLetter,1500);

        return;

    }

    const p = words[index];

    const text = document.createElement("div");

    text.innerHTML="Eu te amo ❤️";

    text.style.position="absolute";

    text.style.left="50%";

    text.style.top="50%";

    text.style.transform=
    `translate(${p.x}px,${p.y}px)`;

    text.style.color="#ff4f93";

    text.style.fontWeight="600";

    text.style.fontSize="13px";

    text.style.whiteSpace="nowrap";

    text.style.opacity="0";

    text.style.transition=".4s";

    heartText.appendChild(text);

    requestAnimationFrame(()=>{

        text.style.opacity="1";

    });

    index++;

    setTimeout(drawHeart,18);

}
/* ==========================================
   BLOCO 7 - CARTA
========================================== */

let typing = false;

function showLetter(){

    showScreen(letterScreen);

    typeLetter();

}

function typeLetter(){

    if(typing) return;

    typing = true;

    letterText.innerHTML = "";

    let i = 0;

    function write(){

        if(i < letter.length){

            letterText.innerHTML += letter.charAt(i);

            i++;

            setTimeout(write,35);

        }

    }

    write();

}
/* ==========================================
   CONTINUAR
========================================== */

continueButton.onclick = () => {

    showFinal();

};
/* ==========================================
   TELA FINAL
========================================== */

function showFinal(){

    showScreen(finalScreen);

    createFireworks();

}
/* ==========================================
   FOGOS
========================================== */

function createFireworks(){

    for(let i=0;i<40;i++){

        setTimeout(()=>{

            firework();

        },i*300);

    }

}
function firework(){

    const x = Math.random()*window.innerWidth;

    const y = Math.random()*window.innerHeight*0.6;

    for(let i=0;i<35;i++){

        const p=document.createElement("div");

        p.style.position="fixed";

        p.style.left=x+"px";

        p.style.top=y+"px";

        p.style.width="5px";

        p.style.height="5px";

        p.style.borderRadius="50%";

        p.style.background=`hsl(${Math.random()*360},100%,70%)`;

        p.style.pointerEvents="none";

        p.style.transition="1.4s";

        document.body.appendChild(p);

        requestAnimationFrame(()=>{

            const a=Math.random()*Math.PI*2;

            const d=60+Math.random()*140;

            p.style.transform=
            `translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px)`;

            p.style.opacity="0";

        });

        setTimeout(()=>{

            p.remove();

        },1500);

    }

}
/* ==========================================
   BLOCO 8 - EFEITOS FINAIS
========================================== */

/* -------- PÉTALAS -------- */

function startPetals(){

    setInterval(createPetal,250);

}

function createPetal(){

    const petal=document.createElement("div");

    petal.innerHTML="🌹";

    petal.style.position="fixed";

    petal.style.left=Math.random()*100+"vw";

    petal.style.top="-50px";

    petal.style.fontSize=(20+Math.random()*20)+"px";

    petal.style.pointerEvents="none";

    petal.style.zIndex="9999";

    petal.style.transition="10s linear";

    document.body.appendChild(petal);

    requestAnimationFrame(()=>{

        petal.style.transform=
        `translate(${Math.random()*250-125}px,110vh) rotate(${Math.random()*720}deg)`;

        petal.style.opacity="0.1";

    });

    setTimeout(()=>{

        petal.remove();

    },10000);

}

/* -------- CONTAGEM -------- */

function countdown(){

    const div=document.createElement("div");

    div.id="countdown";

    div.style.position="fixed";

    div.style.inset="0";

    div.style.display="flex";

    div.style.justifyContent="center";

    div.style.alignItems="center";

    div.style.fontSize="120px";

    div.style.fontWeight="bold";

    div.style.color="white";

    div.style.background="rgba(0,0,0,.92)";

    div.style.zIndex="99999";

    document.body.appendChild(div);

    let number=3;

    div.innerHTML=number;

    const timer=setInterval(()=>{

        number--;

        if(number>0){

            div.innerHTML=number;

        }else{

            clearInterval(timer);

            div.remove();

            showFinal();

        }

    },1000);

}

/* -------- ALTERAÇÃO DO BOTÃO -------- */

continueButton.onclick=()=>{

    countdown();

};

/* -------- BRILHO -------- */

function glowTitle(){

    const title=document.querySelector(".final-content h1");

    if(!title) return;

    let glow=0;

    setInterval(()=>{

        glow=(glow+1)%50;

        title.style.textShadow=
        `0 0 ${10+glow}px #ff0080,
         0 0 ${25+glow}px #ff3ea5,
         0 0 ${40+glow}px #ff5db7`;

    },60);

}

/* -------- ALTERAÇÃO DA TELA FINAL -------- */

const originalShowFinal=showFinal;

showFinal=function(){

    originalShowFinal();

    startPetals();

    glowTitle();

}