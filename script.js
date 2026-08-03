document.getElementById("bgColorPicker")
.oninput = function(event) { 
document.body.style.backgroundColor = event.target.value;
}