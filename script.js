// =============================
// Forever Friends - Script.js
// Part 1
// =============================

// Typing Animation

const typingText =
"Welcome Mani 💖";

let i = 0;

function typingEffect() {

    const title = document.getElementById("typing");

    if (!title) return;

    if (i < typingText.length) {

        title.innerHTML += typingText.charAt(i);

        i++;

        setTimeout(typingEffect, 100);

    }

}

typingEffect();


// =============================
// Friendship Quotes
// =============================

const quotes = [

"💖 True friendship never fades.",

"🌸 Every memory has a heartbeat called friendship.",

"🤍 Thank you for being an amazing friend.",

"✨ Friends make ordinary days unforgettable.",

"💗 Some friendships last forever."

];

const quoteBox = document.createElement("div");

quoteBox.className = "quoteBox";

document.body.appendChild(quoteBox);

let quoteIndex = 0;

function showQuote(){

quoteBox.innerHTML = quotes[quoteIndex];

quoteIndex++;

if(quoteIndex >= quotes.length){

quoteIndex = 0;

}

}

showQuote();

setInterval(showQuote,4000);


// =============================
// Gemini API
// =============================

const API_KEY = "AQ.Ab8RN6JNWzBbsqcJYsip-jcshzoYhnIlk5NlV2qM3dE_8WIgcw";

const API_URL =
`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;


// =============================
// Send Message
// =============================

async function sendMessage(){

const input=document.getElementById("user-input");

const chat=document.getElementById("chat-box");

if(!input || !chat) return;

const message=input.value.trim();

if(message==="") return;

chat.innerHTML +=

`<div class="user">${message}</div>`;

input.value="";

chat.scrollTop=chat.scrollHeight;

try{

const response=await fetch(API_URL,{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify({

contents:[

{

parts:[

{

text:`

You are Mani's Best Friend.

Talk naturally.

Always call user Mani.

Be caring.

Be friendly.

Never behave like a robot.

Ask questions naturally.

Keep replies short.

User says:

${message}

`

}

]

}

]

})

});

const data=await response.json();

const reply=

data.candidates?.[0]?.content?.parts?.[0]?.text ||

"Sorry Mani... I couldn't reply.";

chat.innerHTML +=

`<div class="bot">${reply}</div>`;

chat.scrollTop=chat.scrollHeight;

}

catch(error){

chat.innerHTML +=

`<div class="bot">

😔 Unable to connect.

</div>`;

}

}


// =============================
// Enter Key Support
// =============================

document.addEventListener("DOMContentLoaded",()=>{

const input=document.getElementById("user-input");

if(input){

input.addEventListener("keypress",(e)=>{

if(e.key==="Enter"){

sendMessage();

}

});

}

});
// =============================
// MEMORY VAULT
// =============================

let memories = JSON.parse(localStorage.getItem("memories")) || [];

function saveMemories() {
    localStorage.setItem("memories", JSON.stringify(memories));
}

function addMemory() {

    const input = document.getElementById("memoryInput");

    if (!input) return;

    const text = input.value.trim();

    if (text === "") return;

    memories.push({
        text: text,
        date: new Date().toLocaleDateString()
    });

    saveMemories();

    input.value = "";

    displayMemories();

}

function displayMemories() {

    const list = document.getElementById("memoryList");

    if (!list) return;

    list.innerHTML = "";

    memories.forEach((memory, index) => {

        list.innerHTML += `

        <div class="memory-card">

            <h3>💖 Memory ${index + 1}</h3>

            <p>${memory.text}</p>

            <small>${memory.date}</small>

            <br><br>

            <button onclick="deleteMemory(${index})">

                Delete

            </button>

        </div>

        `;

    });

}

function deleteMemory(index) {

    memories.splice(index, 1);

    saveMemories();

    displayMemories();

}

window.onload = function () {

    displayMemories();

}
// =============================
// GALLERY
// =============================

function openImage(src){

const popup=document.createElement("div");

popup.className="image-popup";

popup.innerHTML=`
<div class="popup-bg" onclick="closeImage()">

<img src="${src}" class="popup-img">

</div>
`;

document.body.appendChild(popup);

}

function closeImage(){

const popup=document.querySelector(".image-popup");

if(popup){

popup.remove();

}

}


// =============================
// LETTER ANIMATION
// =============================

function openLetter(){

const letter=document.getElementById("letterContent");

if(letter){

letter.style.display="block";

letter.style.animation="fadeIn 1s";

}

}


// =============================
// WELCOME POPUP
// =============================

window.addEventListener("load",()=>{

setTimeout(()=>{

const msg="💖 Welcome Mani!\n\nThis website is specially created to celebrate friendship.\nHope you enjoy every memory.";

alert(msg);

},800);

});


// =============================
// SCROLL ANIMATION
// =============================

window.addEventListener("scroll",()=>{

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

const top=card.getBoundingClientRect().top;

if(top<window.innerHeight-100){

card.classList.add("show");

}

});

});


// =============================
// BUTTON HOVER
// =============================

document.querySelectorAll(".btn").forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.transform="scale(1.05)";

});

btn.addEventListener("mouseleave",()=>{

btn.style.transform="scale(1)";

});

});


// =============================
// RANDOM FRIENDSHIP MESSAGE
// =============================

const friendshipMessages=[

"💖 A true friend is life's greatest gift.",

"🌸 Friendship grows stronger with every memory.",

"✨ Thank you for being an amazing friend Mani.",

"🤍 Every smile becomes a memory.",

"💗 Friends Forever."

];

function randomMessage(){

const box=document.getElementById("friendshipMessage");

if(!box) return;

const random=Math.floor(Math.random()*friendshipMessages.length);

box.innerHTML=friendshipMessages[random];

}

setInterval(randomMessage,5000);


// =============================
// HEART EFFECT
// =============================

function createHeart(){

const heart=document.createElement("span");

heart.innerHTML="💖";

heart.style.position="fixed";

heart.style.left=Math.random()*100+"vw";

heart.style.top="100vh";

heart.style.fontSize=(20+Math.random()*20)+"px";

heart.style.animation="floatHeart 6s linear";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},6000);

}

setInterval(createHeart,800);


// =============================
// END OF SCRIPT
// =============================