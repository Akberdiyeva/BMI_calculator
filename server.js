
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'public'), {
    index: false
}));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/calculate-bmi', (req, res) => {

    const weightInput = req.body.weight;
    const heightInput = req.body.height;

    const weight = Number(weightInput);
    const heightCm = Number(heightInput);

    if (
        typeof weightInput !== 'string' ||
        typeof heightInput !== 'string' ||
        weightInput.trim() === '' ||
        heightInput.trim() === '' ||
        !Number.isFinite(weight) ||
        !Number.isFinite(heightCm) ||
        weight <= 0 ||
        heightCm <= 0
    ) {
        return res.status(400).send(`
            <h1>Invalid Input</h1>
            <p>Please enter valid positive numbers.</p>
            <a href="/">Go Back</a>
        `);
    }

    const height = heightCm / 100;

    const bmi = weight / (height * height);
    const roundedBMI = bmi.toFixed(2);

    let category;
    let resultClass;
    
    if (bmi < 18.5) {
        category = 'Underweight';
        resultClass = 'underweight';
    } else if (bmi < 25) {
        category = 'Normal weight';
        resultClass = 'normal';
    } else if (bmi < 30) {
        category = 'Overweight';
        resultClass = 'overweight';
    } else {
        category = 'Obese';
        resultClass = 'obese';
    }

    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>BMI Result</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <div class="container">
                <h1>Your BMI Result</h1>

                <div class="result ${resultClass}">
                    <h2>${roundedBMI}</h2>
                    <p>${category}</p>
                </div>

                <p>Weight: ${weight} kg</p>
                <p>Height: ${heightCm} cm</p>

                <a href="/" class="back-link">
                    <button type="button">Calculate Again</button>
                </a>
            </div>
        </body>
        </html>
    `);
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
