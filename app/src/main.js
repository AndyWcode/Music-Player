
// function changebackground(){
//   if(document.querySelector("body").classList.contains("dark")){
//     console.log("gi")
//     document.querySelector("body").classList.remove("dark")
//     document.querySelector("body").classList.add("light")
//   }
//   else{
//     document.querySelector("body").classList.remove("light")
//     document.querySelector("body").classList.add("dark")
//   }
// }
let playlist ={}
function addsong(aud){
    if(!(playlist[aud])){

}


}







 document.querySelector("button").addEventListener("click", function (){
    console.log("hi")
    let song = document.querySelector("audio");
    if(song.paused){song.play();}
    else{song.pause()}
 })

 document.querySelector("form").addEventListener("submit", function (event) {
  event.preventDefault();
  let x = document.querySelector("#name");
  let y = document.querySelector("#img");
  console.log(x.value);
  console.log(y.value);
  x.value = "";
});