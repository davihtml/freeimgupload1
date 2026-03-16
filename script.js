const input = document.getElementById("input");

input.addEventListener("change", () => {
    const file = input.files[0];
    const reader = new FileReader();

    reader.onload = function() {
        localStorage.setItem("imagem", reader.result);
    }

    reader.readAsDataURL(file);
});

const img = localStorage.getItem("imagem");

if(img){
    const image = document.createElement("img");
    image.src = img;
    document.body.appendChild(image);
}