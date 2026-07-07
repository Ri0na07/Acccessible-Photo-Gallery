function upDate(previewPic){

    console.log("Image selected");

    console.log(previewPic.alt);

    console.log(previewPic.src);

    document.getElementById("image").innerHTML = previewPic.alt;

    document.getElementById("image").style.backgroundImage =
    "url('" + previewPic.src + "')";

}

function unDo(){

    document.getElementById("image").style.backgroundImage = "url('')";

    document.getElementById("image").innerHTML =
    "Hover over an image below to display here.";

}

function addTabFocus(){

    console.log("Page Loaded");

    let images = document.querySelectorAll(".preview");

    for(let i = 0; i < images.length; i++){

        console.log("Adding tabindex to image " + i);

        images[i].setAttribute("tabindex","0");

    }

}