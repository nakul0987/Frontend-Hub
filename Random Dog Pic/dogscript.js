// API USED -> "https://dog.ceo/api/breeds/image/random"
console.log("Dog api research DONE");
const generateBtn = document.querySelector('.generate');
const imageSRC = document.querySelector('.imageDisplay');
const displayText = document.querySelector('.status');

generateBtn.addEventListener('click',async()=>{
    try{
        displayText.innerText = "Loading...";
        let response = await fetch('https://dog.ceo/api/breeds/image/random');
        let data = await response.json();

        imageSRC.src = data.message;
        imageSRC.alt = "A random dog";
        displayText.innerText = "";
    }
    catch(err){
        displayText.innerHTML = "Server side error occur.";
    }
});