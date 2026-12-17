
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



function addplaylist(namesong, file){
    const songplaylist = document.querySelector("playlistshow");
    if(!(playlist[namesong]))
    {
    let songadded = {
        Sname:namesong,
        Sfile:file
    }
    playlist[namesong] = {...songadded}

    songplaylist.insertAdjacentElement("beforeend",
        
    )
    }
    console.log(playlist)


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
  let y = document.querySelector("#file");
  let audiolink = URL.createObjectURL(y.files[0]);
  addplaylist(x.value, audiolink);
  x.value = "";
  y.value = "";
});