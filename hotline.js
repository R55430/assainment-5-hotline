let number =100;
let loves = 0;
let copyCount = 0;
let historyList = [];



// coin komanor function
function updateCoinDisplay(number){
    document.getElementById("coin-count").textContent = number
}


// call function
function callService(serviceName){
    if(number < 20){
        alert("Not available enough coins...for calling needs 20 coins")
        return;
 }
else{
 number = parseInt(number) - 20;
         updateCoinDisplay(number);
         
         alert(`"${serviceName}"`)

}
}

// history list

function addCallHistory(serviceName, number){
   
}

// clear button



// copy function


// heart komar function

function updateLoves(){
    document.getElementById("heartCount").textContent = loves;
}


// heart count
function addLove(){
    loves = parseInt(loves + 1);
    updateLoves();
}




// call button



// emergency service

document.getElementById("emergency-btn").addEventListener("click",function(){
    callService("Calling National Emergency  999")
    
const data = {
       name : "Emergency service",
       number : "999",
       date : new Date().toLocaleTimeString()
}
historyList.push(data);
const historyListDocument =document.getElementById("history-show")

 historyListDocument.innerText = ""

 for(const data of historyList){
    const div = document.createElement("div")

    div.innerHTML = `<div class="flex items-center justify-between bg-white h-[50px] rounded-2xl mt-5">
    <div>
        <h1>${data.name}</h1>
        <p>${data.number}</p>
    </div>
  <p>${data.date}</p>
</div>`

historyListDocument.appendChild(div)
 }


});

// police button

document.getElementById("police-btn").addEventListener("click",function(){
    callService("Calling Police Helpline Number  999");

    const data = {
       name : "Police Helpline Number",
       number: "999",
       date : new Date().toLocaleTimeString()
}
historyList.push(data);
 const historyListDocument =document.getElementById("history-show")

 historyListDocument.innerText = ""

 for(const data of historyList){
    const div = document.createElement("div")

    div.innerHTML = `<div class="flex items-center justify-between bg-white h-[50px] rounded-2xl mt-5">
    <div>
        <h1>${data.name}</h1>
        <p>${data.number}</p>
    </div>
  <p>${data.date}</p>
</div>`

historyListDocument.appendChild(div)
 }


});

// fire btn

document.getElementById("fire-btn").addEventListener("click",function(){
    callService("Calling Fire Service Number  999");

    const data = {
       name : "Fire Service Number",
       number: "999",
       date : new Date().toLocaleTimeString()
}
historyList.push(data);


const historyListDocument =document.getElementById("history-show")

 historyListDocument.innerText = ""

 for(const data of historyList){
    const div = document.createElement("div")

    div.innerHTML = `<div class="flex items-center justify-between bg-white h-[50px] rounded-2xl mt-5">
    <div>
        <h1>${data.name}</h1>
        <p>${data.number}</p>
    </div>
  <p>${data.date}</p>
</div>`

historyListDocument.appendChild(div)
 }
});


// Ambulance btn

document.getElementById("ambulance-btn").addEventListener("click",function(){
    callService("Calling Ambulance Service  1994 999999");
    const data = {
       name : "Ambulance Service",
       number: "1994 999999",
       date : new Date().toLocaleTimeString()
}
historyList.push(data);



const historyListDocument =document.getElementById("history-show")

 historyListDocument.innerText = ""

 for(const data of historyList){
    const div = document.createElement("div")

    div.innerHTML = `<div class="flex items-center justify-between bg-white h-[50px] rounded-2xl mt-5">
    <div>
        <h1>${data.name}</h1>
        <p>${data.number}</p>
    </div>
  <p>${data.date}</p>
</div>`

historyListDocument.appendChild(div)
 }
});


// women btn


document.getElementById("women-btn").addEventListener("click",function(){
    callService("Calling Women & Child Helpline  109");

    const data = {
       name : "Women & Child Helpline",
       number: "109",
       date : new Date().toLocaleTimeString()
}
historyList.push(data);


const historyListDocument =document.getElementById("history-show")

 historyListDocument.innerText = ""

 for(const data of historyList){
    const div = document.createElement("div")

    div.innerHTML = `<div class="flex items-center justify-between bg-white h-[50px] rounded-2xl mt-5">
    <div>
        <h1>${data.name}</h1>
        <p>${data.number}</p>
    </div>
  <p>${data.date}</p>
</div>`

historyListDocument.appendChild(div)
 }
});




// corruption btn


document.getElementById("corruption-btn").addEventListener("click",function(){
    callService("Calling Anti-corruption Number 106");

    const data = {
       name : "Anti-Corruption Helpline",
       number: "106",
       date : new Date().toLocaleTimeString()
}
historyList.push(data);

const historyListDocument =document.getElementById("history-show")

 historyListDocument.innerText = ""

 for(const data of historyList){
    const div = document.createElement("div")

    div.innerHTML = `<div class="flex items-center justify-between bg-white h-[50px] rounded-2xl mt-5">
    <div>
        <h1>${data.name}</h1>
        <p>${data.number}</p>
    </div>
  <p>${data.date}</p>
</div>`

historyListDocument.appendChild(div)
 }
});




// electricity btn


document.getElementById("electricity-btn").addEventListener("click",function(){
    callService("Calling Electricity Helpline 16216");


    const data = {
       name : "Electricity Helpline",
       number: "16216",
       date : new Date().toLocaleTimeString()
}
historyList.push(data);


const historyListDocument =document.getElementById("history-show")

 historyListDocument.innerText = ""

 for(const data of historyList){
    const div = document.createElement("div")

    div.innerHTML = `<div class="flex items-center justify-between bg-white h-[50px] rounded-2xl mt-5">
    <div>
        <h1>${data.name}</h1>
        <p>${data.number}</p>
    </div>
  <p>${data.date}</p>
</div>`

historyListDocument.appendChild(div)
 }
});




// BRAC btn


document.getElementById("brac-btn").addEventListener("click",function(){
    callService("Calling BRAC Helpline 16445");

    const data = {
       name : "BRAC Helpline",
       number: "16445",
       date : new Date().toLocaleTimeString()
}
historyList.push(data);


const historyListDocument =document.getElementById("history-show")

 historyListDocument.innerText = ""

 for(const data of historyList){
    const div = document.createElement("div")

    div.innerHTML = `<div class="flex items-center justify-between bg-white h-[50px] rounded-2xl mt-5">
    <div>
        <h1>${data.name}</h1>
        <p>${data.number}</p>
    </div>
  <p>${data.date}</p>
</div>`

historyListDocument.appendChild(div)
 }
});




// Railway btn


document.getElementById("railway-btn").addEventListener("click",function(){
    callService("Calling Bangladesh Railway Helpline 163");
  
    const data = {
       name : "Bangladesh Railway Helpline",
       number: "163",
       date : new Date().toLocaleTimeString()
}
historyList.push(data);


const historyListDocument =document.getElementById("history-show")

 historyListDocument.innerText = ""
     
 for(const data of historyList){
    const div = document.createElement("div")

    div.innerHTML = `<div class="flex items-center justify-between bg-white h-[50px] rounded-2xl mt-5">
    <div>
        <h1>${data.name}</h1>
        <p>${data.number}</p>
    </div>
  <p>${data.date}</p>
</div>`

historyListDocument.appendChild(div)
 }
});





// ******************
// Add hearts

// emergency hearts
document.getElementById("emergency-hearts").addEventListener("click",addLove);


//police hearts
document.getElementById("police-hearts").addEventListener("click",addLove);



//fire hearts
document.getElementById("fire-hearts").addEventListener("click",addLove);



//Ambulance hearts
document.getElementById("ambulance-hearts").addEventListener("click",addLove);


//women hearts
document.getElementById("women-hearts").addEventListener("click",addLove);



//corruption hearts
document.getElementById("corruption-hearts").addEventListener("click",addLove);



//electricity hearts
document.getElementById("electricity-hearts").addEventListener("click",addLove);


//BRAC hearts
document.getElementById("brac-hearts").addEventListener("click",addLove);


// railway hearts
document.getElementById("railway-hearts").addEventListener("click",addLove);





// ******************
// copy count

// emergency copy cunt
document.getElementById("emergency-copy").addEventListener("click", copyNumber()
);