# BMI_calculator
**Name:** Zhibek Akberdiyeva  
**Group:** SE-2511
## About the project
This is my first assignment for Server-Side Programming Fundamentals with Node.js. I created a simple BMI Calculator using Node.js and Express.js.

The application allows users to enter their weight in kilograms and height in centimeters. After clicking the Calculate BMI button, the application calculates their BMI and shows the result with a category.
## How I created the project
First, I created a project folder and initialized it using npm. Then I installed Express.js.
```
npm init -y
npm install express
```
After that, I created the main server file called server.js and a public folder with index.html and style.css.

In server.js, I created an Express server that runs on port 3000. I used two routes:

- GET / to display the calculator page.
- POST /calculate-bmi to receive the user's input and calculate BMI.

I also added middleware to read the data submitted from the HTML form.
## BMI calculation
The BMI is calculated using this formula:

BMI = weight / height²

The height is entered in centimeters, so I converted it into meters before calculating BMI.

The application shows one of four categories:

- Underweight
- Normal weight
- Overweight
- Obese

I also added input validation to make sure that the values are not empty, are valid numbers, and are greater than zero.
## Design
I used HTML to create the form and CSS to style the page. I added different colors for each BMI category to make the results easier to understand.
## Screenshots
![Main page](1.png)
![Result](2.png)
![0 0](3.png)
![BMI results](4.png)
## Conclusion
While working on this assignment, I learned how to create a basic server with Node.js and Express.js. I practiced using GET and POST routes, middleware, HTML forms, and server-side validation. I also learned how to connect the frontend with the backend and display the calculated result on a web page.
