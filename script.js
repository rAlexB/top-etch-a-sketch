const gameGridSizeBtn = document.querySelector("#game-size-btn");
const gameGridContainer = document.querySelector(".game-grid-container")

let darkness = 1.0;

gameGridSizeBtn.addEventListener("click", () => {
    const size = prompt("Insert the number that represents the grid line and column numbers:");
    //TODO method that validates if the input is valid within the grid measurements 
    createGrid(size);
})

function createGrid (lineAndColumnNumber = 16) {
    resetGrid();
    const gridSize = lineAndColumnNumber * lineAndColumnNumber;

    for(let i = 1; i <= gridSize; i++) {
        const gridElement = document.createElement("div");
        gridElement.classList.add("grid-element");
        gridElement.style.flexBasis = `${getGridElemWidth(gridSize)}px`; 
        gridElement.addEventListener("mouseover", () => {
            const newBgColor = darkenRandomRgbColor(randomRgbColor());
            gridElement.style.backgroundColor = `rgba(${newBgColor[0]},${newBgColor[1]},${newBgColor[2]})`;
        });
        gameGridContainer.appendChild(gridElement);
    }
}

function darkenRandomRgbColor (randomColors) {
    //[r,g,b]
    const finalColors = [];
    for (const color of randomColors) {
        finalColors.push(Math.floor(color * darkness));
    }

    if(!(darkness <= 0)) {
        darkness -= 0.1;
        darkness = darkness.toFixed(1);
    }
    return finalColors
}

function getGridElemWidth (numElements) {
    const containerWidth = gameGridContainer.getBoundingClientRect().width;
    const containerHeight = gameGridContainer.getBoundingClientRect().height;
    console.log(containerWidth);

    return containerHeight/Math.sqrt(numElements);
}

function randomRgbColor () {
    let r,g,b = 0;
    do {
        r = randomNumber(255);
        g = randomNumber(255);
        b = randomNumber(255);
    } while (r == 255 && g == 255 && b == 255)

    return [r,g,b]
}

function randomNumber (max) {
    return Math.floor(Math.random()* (max + 1));
}

function resetGrid() {
    //TODO it doesn't remove all previous children
    const gameGridContainerArray = Array.from(gameGridContainer);

    gameGridContainerArray.forEach(element => {
        gameGridContainerArray.remove(element);
    });
}