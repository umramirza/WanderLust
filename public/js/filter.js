let taxSwitch=document.getElementById("switchCheckDefaultDesktop");
taxSwitch.addEventListener("click",()=>{
    let taxInfo=document.getElementsByClassName("tax-info");
    for(info of taxInfo){
        if(info.style.display!="inline"){
            info.style.display="inline"
        }else{
            info.style.display="none"
        }
        
    }
})

const filterBtn = document.getElementById("filterBtn");
const filterSidebar = document.getElementById("filterSidebar");
const filterOverlay = document.getElementById("filterOverlay");
const closeSidebar = document.getElementById("closeSidebar");

// Open sidebar
filterBtn.addEventListener("click", () => {
filterSidebar.classList.add("active");
filterOverlay.classList.add("active");
});

// Close sidebar
closeSidebar.addEventListener("click", () => {
filterSidebar.classList.remove("active");
filterOverlay.classList.remove("active");
});
filterOverlay.addEventListener("click", () => {
filterSidebar.classList.remove("active");
filterOverlay.classList.remove("active");
});

