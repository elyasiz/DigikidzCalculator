let prevNumber = '';
let calculationOperator = '';
let currentNumber = '';

const calculatorScreen = document.querySelector('.calc__screen');

const updateScreen = (number) => {
    calculatorScreen.value = number;
};

const clear = () => {
    prevNumber = '';
    calculationOperator = '';
    currentNumber = '';
};

const inputNumber = (number) => {
    currentNumber = currentNumber === '0' ? number : currentNumber + number;
};

const inputOperator = (operand) => {
    if (currentNumber === '') {
        return;
    }

    prevNumber = currentNumber;
    calculationOperator = operand;
    currentNumber = '';
};

const calculate = () => {
    let result = 0;

    switch (calculationOperator) {
        case '+':
            result = parseFloat(prevNumber) + parseFloat(currentNumber);
            break;
        case '-':
            result = parseFloat(prevNumber) - parseFloat(currentNumber);
            break;
        case 'X':
            result = parseFloat(prevNumber) * parseFloat(currentNumber);
            break;
        case '/':
            result = parseFloat(prevNumber) / parseFloat(currentNumber);
            break;
        default:
            result = '';
            break;
    }

    return result.toString();
};

const inputDecimal = (dot) => {
    if (currentNumber === '') {
        return;
    }

    const numberParts = currentNumber.split('');

    if (!numberParts.includes(dot)) {
        numberParts.push(dot);
        currentNumber = numberParts.join('');
        return;
    }

    const decimalIndex = numberParts.indexOf(dot);
    numberParts.splice(decimalIndex, 1);
    currentNumber = numberParts.join('');
};

const toPlusOrMinus = () => {
    if (currentNumber === '') {
        return currentNumber;
    }

    const currentNumberArr = currentNumber.split('');

    if (currentNumberArr.includes('-')) {
        currentNumberArr.shift();
    } else {
        currentNumberArr.unshift('-');
    }

    currentNumber = currentNumberArr.join('');
    return currentNumber;
};

const toUpdateDisplayPercent = (targetValue) => {
    if (currentNumber === '') {
        return;
    }

    const currentNumberArr = currentNumber.split('');

    if (currentNumberArr.includes('%')) {
        currentNumberArr.pop();
    } else {
        currentNumberArr.push(targetValue);
    }

    currentNumber = currentNumberArr.join('');
};

const toPercent = () => {
    const currentNumberArr = currentNumber.split('');

    if (prevNumber === '') {
        currentNumber = currentNumberArr.includes('%')
            ? (parseFloat(currentNumber) / 100).toString()
            : currentNumberArr.join('');
    } else {
        currentNumber = currentNumberArr.includes('%')
            ? (parseFloat(currentNumber) / 100 * prevNumber).toString()
            : currentNumberArr.join('');
    }

    return currentNumber;
};

document.querySelectorAll('.number').forEach((number) => {
    number.addEventListener('click', (event) => {
        inputNumber(event.target.value);
        updateScreen(currentNumber);
    });
});

document.querySelectorAll('.operand').forEach((operand) => {
    operand.addEventListener('click', (event) => {
        inputOperator(event.target.value);
    });
});

document.querySelector('.equal__sign').addEventListener('click', () => {
    updateScreen(calculate());
    clear();
});

document.querySelector('.all__clear').addEventListener('click', () => {
    clear();
    updateScreen(currentNumber);
});

document.querySelector('.decimal').addEventListener('click', (event) => {
    inputDecimal(event.target.value);
    updateScreen(currentNumber);
});

document.querySelector('.plus__minus__sign').addEventListener('click', () => {
    updateScreen(toPlusOrMinus());
});

document.querySelector('.percent__sign').addEventListener('click', (event) => {
    toUpdateDisplayPercent(event.target.value);
    updateScreen(toPercent());
});
