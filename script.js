function startSurprise(){

let text = "You are one of the most amazing people I know. I hope your day is full of happiness, laughter, and cake! 🎂✨ Happy Birthday Aanchal!";

let i = 0;

function typing(){
if(i < text.length){
document.getElementById("message").innerHTML += text.charAt(i);
i++;
setTimeout(typing,40);
}
}

typing();
confettiStart();
}

// Reveal photos when surprise starts
function revealPhotos(){
	const container = document.getElementById('photos');
	if(container){
		// add visible class to trigger CSS display:flex
		container.classList.add('visible');
	}
}

// Call revealPhotos at the start of the surprise
const _oldStart = startSurprise;
startSurprise = function(){
	revealPhotos();
	_oldStart();
};

function confettiStart(){

let canvas = document.getElementById("confetti");
let ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let pieces = [];

for(let i=0;i<150;i++){
pieces.push({
x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
r:Math.random()*6+2,
d:Math.random()*100
});
}

function draw(){
ctx.clearRect(0,0,canvas.width,canvas.height);

ctx.fillStyle="white";

for(let i=0;i<pieces.length;i++){
let p = pieces[i];
ctx.beginPath();
ctx.arc(p.x,p.y,p.r,0,Math.PI*2,true);
ctx.fill();
}

update();
}

function update(){
for(let i=0;i<pieces.length;i++){
let p = pieces[i];
p.y += Math.cos(p.d)+1+p.r/2;
p.x += Math.sin(p.d);

if(p.y > canvas.height){
pieces[i] = {x:Math.random()*canvas.width,y:0,r:p.r,d:p.d};
}
}
}

setInterval(draw,20);
}