const searchBar=document.getElementById("search");
const button=document.getElementById("search-button");
button.addEventListener("click",function(){
    alert("You searched for: "+searchBar.value);
});
const menubtn=document.getElementById("button-2");
const sidebar=document.getElementById("sidebar-2");
menubtn.addEventListener("click",function(){
    sidebar.classList.toggle("hide");
});
const video=document.querySelectorAll(".video-preview");
function playVideo(){
    alert(" Playing the video");
}
video.forEach(function(video){
    video.addEventListener("click",playVideo);
});