const result = document.getElementById('result');

function clearResult() {
    result.value = '';
}

function appendToResult(value) {
    result.value += value;
}

function calculate() {
    try {
        const expression = result.value;
        const evaluatedResult = eval(expression);
        result.value = evaluatedResult;
    } catch (error) {
        result.value = 'Error';
    }
}