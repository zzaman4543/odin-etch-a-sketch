function generateGrid(numberOfSquaresPerSide) {    
    const grid = document.getElementById("grid-container");
    const totalNumberOfSquares = numberOfSquaresPerSide * numberOfSquaresPerSide;

    for (let i = 0; i < totalNumberOfSquares; i++) {
        const div = document.createElement("div");
        grid.appendChild(div);
    }
}

function initializeCanvasSize() {
    const canvas = document.getElementById("canvas-id");
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
}

function initializeGridEvents() {
    const container = document.getElementById("grid-container");

    container.addEventListener("mouseover", (event) => {
        darkenSquare(event);
        toggleHighlight(event);
    });

    container.addEventListener("mouseout", toggleHighlight);
}

function initializeNewGridButton() {
    const newGridButton = document.getElementById("new-grid-button");

    newGridButton.addEventListener("click", () => {
        const numberOfSquaresPerSide = getNumberOfSquaresPerSide();
        generateNewGrid(numberOfSquaresPerSide);
    });
}

function toggleHighlight(event) {
    const rgbValues = [];

    for (let i = 0; i < 3; i++) {
        rgbValues[i] = generateRandomRgbValue();
    }

    event.target.style.setProperty(
        "--square-color", 
        `rgb(${rgbValues[0]} ${rgbValues[1]} ${rgbValues[2]})`
    );

    event.target.classList.toggle("highlight");
}

function generateRandomRgbValue() {
    const randomRgbValue = Math.floor(Math.random() * 255) + 1;
    return randomRgbValue;
}

function darkenSquare(event) {
    const gridSquare = event.target;
    const gridSquareStyle = window.getComputedStyle(gridSquare);
    

    if (gridSquare.classList.contains("darker") === false) {
        gridSquare.classList.add("darker");
    }

    let squareOpacity = parseFloat(
            gridSquareStyle.getPropertyValue("--darkness")
        );

    if ((squareOpacity + 0.1) <= 1) {
        squareOpacity += 0.1;
    };

    if (squareOpacity !== 0 && squareOpacity !== 1) {
        squareOpacity = Number(squareOpacity.toFixed(1));
    }

    gridSquare.style.setProperty("--darkness", `${squareOpacity}`);
    console.log(gridSquareStyle.getPropertyValue("--darkness"));
}

function drawTrail() {
    const container = document.getElementById("grid-container");
    container.addEventListener("mousemove", drawTrailLine);
    container.addEventListener("mouseleave", beginNewPath);

    const gridRect = container.getBoundingClientRect();
    const gridClientX = gridRect.left + window.scrollX;
    const gridClientY = gridRect.top + window.scrollY;

    let isNewMouseEntryCanvas = true;
    let previousX;
    let previousY;

    function drawTrailLine(event) {
        const mouseClientX = event.clientX + window.scrollX;
        const mouseClientY = event.clientY + window.scrollY;

        let mouseCanvasX = mouseClientX - gridClientX;
        let mouseCanvasY = mouseClientY - gridClientY;

        const currentX = mouseCanvasX;
        const currentY = mouseCanvasY;

        const canvas = document.getElementById("canvas-id");
        const context = canvas.getContext("2d");
        context.lineWidth = 3;

        if (isNewMouseEntryCanvas) {
            context.beginPath(); 
            isNewMouseEntryCanvas = false;
        } else {
            context.moveTo(previousX, previousY);
            context.lineTo(currentX, currentY);
            context.stroke();
        }

        previousX = currentX;
        previousY = currentY;
    }

    function beginNewPath() {
        isNewMouseEntryCanvas = true;
    }
}


function getNumberOfSquaresPerSide() {
    const numberOfSquaresPerSide = parseInt(
        prompt(
            "How many squares do you want per each side of the new grid?"
        ),
        10
    );
    
    if (numberOfSquaresPerSide > 100) {
        alert("The number of squares per side can't be greater than 100.");
    } else {
        return numberOfSquaresPerSide;
    }
}


function generateNewGrid(numberOfSquaresPerSide) {
    const grid = document.getElementById("grid-container");
    
    while (grid.lastElementChild && 
           grid.lastElementChild.tagName !== "CANVAS") {

        grid.removeChild(grid.lastElementChild);

    }

    generateGrid(numberOfSquaresPerSide);

    const totalNumberOfSquares = numberOfSquaresPerSide * numberOfSquaresPerSide
    const percentageOfSquaresPerRow = (
        numberOfSquaresPerSide / totalNumberOfSquares
    ) * 
    100;

    grid.style.setProperty("--squares-per-row", `${percentageOfSquaresPerRow}%`);
}

generateGrid(16);
initializeCanvasSize();
initializeGridEvents();
initializeNewGridButton();
drawTrail();

