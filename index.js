
function upDate(previewPic) {

    console.log("Mouse over image");

    console.log("Alt text:", previewPic.alt);
    console.log("Image source:", previewPic.src);


    document.getElementById("image").innerHTML = previewPic.alt;


    document.getElementById("image").style.backgroundImage = "url('" + previewPic.src + "')";
}


function undo() {
    console.log("Mouse left image");
}
