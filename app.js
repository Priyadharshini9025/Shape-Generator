window.onload = function () {
    document.getElementById("generateBtn").addEventListener("click", generateShapes);
};

let lastNumber = 0; 

function generateShapes() {
    const container = document.getElementById("shapesContainer");
    const count = parseInt(document.getElementById("shapeCount").value);
    const shapeType = document.querySelector('input[name="shape"]:checked').value;

    for (let i = 1; i <= count; i++) {
        const shape = document.createElement("div");
        shape.classList.add("shape", shapeType);
        shape.textContent = lastNumber + i;
        container.appendChild(shape);
    }

    lastNumber += count; 
}