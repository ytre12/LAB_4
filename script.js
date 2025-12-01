const result1Element = document.querySelector("#Value1");
const result2Element = document.querySelector("#Value2");
const result3Element = document.querySelector("#Value3");
const result4Element = document.querySelector("#Value4");

const btnPrami = document.getElementById("PramiMetod");
const btnSimson = document.getElementById("SimpsonMetod");

const imgElement = document.querySelector("#img");

const taskPrampkut1 = (x) => {
    return x * Math.sin(x**2);
}

const taskPrampkut2 = (x) => {
    return 1 / Math.sqrt(x**2 + Math.PI**2);
}

const taskPrampkut3 = (x) => {
    return (Math.asin(x)+ 1) / Math.sqrt(1 - x**2); 
}

const taskPrampkut4 = (x) => {
    return Math.asin(x) / (1 + x**2);
}


const taskSimpson1 = (x) => {
    return x * Math.sin(x**2);
}

const taskSimpson2 = (x) => {
    return (Math.cos(x) / (x**2 + 1)) * Math.E**(-x);
}

const taskSimpson3 = (x) => {
    return (Math.asin(x) / Math.sqrt(1 - x**2)) * Math.E**(-x);
}

const taskSimpson4 = (x) => {
    return (Math.sin(x) * Math.E**(-x)) / (1 + Math.E**(-x));
}


const PramiPramokutMrthod = (xMax, xMin, funk) => {
    const N = 1001
    let sum = 0;
    var dx = (xMax - xMin)/(N); 

    for (let i = 1; i <= N; i++) {
        sum += funk(xMin + i * dx); 
    }

    console.log(`res = ${sum * dx}`);
    return `res = ${sum * dx}`;
} 

const SimsonMethod = (xMax, xMin, funk) => {
    const N = 1000;
    let sum = funk(xMax) + funk(xMin);
    var dx = (xMax - xMin) / N;

    for (let i = 1; i <= N; i++) {
        if (i % 2 === 0) {
            sum += 2 * funk(xMin + i * dx)
        }else {
            sum += 4 * funk(xMin + i * dx)
        }
    }

    console.log(`res = ${sum * dx / 3}`);
    return `res = ${sum * dx / 3}`;
}

result1Element.textContent = PramiPramokutMrthod(Math.sqrt(Math.PI / 2), 0, taskPrampkut1);
result2Element.textContent = PramiPramokutMrthod(Math.PI, 0, taskPrampkut2);
result3Element.textContent = PramiPramokutMrthod(0.5, 0, taskPrampkut3);
result4Element.textContent = PramiPramokutMrthod(1, 0, taskPrampkut4);

btnPrami.onclick = () => {
    imgElement.src = "./img/PramiPryamokut.png";
    result1Element.textContent = PramiPramokutMrthod(Math.sqrt(Math.PI / 2), 0, taskPrampkut1);
    result2Element.textContent = PramiPramokutMrthod(Math.PI, 0, taskPrampkut2);
    result3Element.textContent = PramiPramokutMrthod(0.5, 0, taskPrampkut3);
    result4Element.textContent = PramiPramokutMrthod(1, 0, taskPrampkut4);
}

btnSimson.onclick = () => {
    imgElement.src = "./img/Simson.png"
    result1Element.textContent = SimsonMethod(Math.sqrt(Math.PI / 2), 0, taskSimpson1); 
    result2Element.textContent = SimsonMethod(1, 0.5, taskSimpson2); 
    result3Element.textContent = SimsonMethod(0.5, -0.5, taskSimpson3);
    result4Element.textContent = SimsonMethod(Math.PI/2, 0, taskSimpson4);     
}
