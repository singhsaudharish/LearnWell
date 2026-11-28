
export interface Course {
  _id: string;
  title: string;
  description: string;
  learningOutcomes: string[];
  finalProject: {
  title: string;
  description: string;
  requirements: string[];
};
  instructor: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  price: number;
  image?: string;
  
  modules: {
    title: string;
    lessons: {
  title: string;
  content: string;
  example?: string;
  exercise?: string;
  quiz?: {
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
  };
  
}[];
  }[];
  
}

export const courses: Course[] = [
  {
    _id: "html-css-foundations",
    title: "HTML & CSS: Complete Foundations",
    description:
      "Learn how websites are structured and styled. Build responsive pages using semantic HTML, CSS selectors, layouts, Flexbox and Grid.",
      learningOutcomes: [
  "Understand HTML elements and webpage structure",
  "Create accessible forms, links, and images",
  "Style webpages using CSS selectors and layouts",
  "Build responsive webpages for different devices"
],
finalProject: {
  title: "Personal Portfolio Website",
  description: "Build a responsive personal portfolio using HTML and CSS.",
  requirements: [
    "Create a homepage with an introduction",
    "Add an About and Skills section",
    "Create a contact section",
    "Make the website responsive"
  ]
},
    instructor: "Learn Well Education",
    category: "Web Development",
    level: "Beginner",
    duration: "12 hours",
    price: 0,
    modules: [
      {
        title: "Getting Started with HTML",
        lessons: [
          
{
  title: "What is HTML?",
  content: `HTML stands for HyperText Markup Language. It is the standard markup language used to create the structure of webpages.

HTML tells a web browser how different pieces of content should be organized. These elements include headings, paragraphs, images, hyperlinks, lists, tables, and forms.

HTML uses elements written with tags. Most elements have an opening tag, content, and a closing tag. For example, the <p> element represents a paragraph.

HTML is not a programming language because it does not provide programming logic such as loops or conditional statements. Instead, it describes the structure and meaning of webpage content.

How HTML works:
1. A developer writes HTML in a text editor.
2. The browser reads and parses the HTML.
3. The browser displays the structured content as a webpage.

HTML is commonly used together with CSS and JavaScript:
- HTML defines the structure.
- CSS controls the appearance and layout.
- JavaScript adds interactive behavior.

Understanding HTML is the first step toward learning frontend web development.`,
  example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My First Webpage</title>
</head>
<body>
  <h1>Welcome to Learn Well</h1>
  <p>I am learning HTML.</p>
  <a href="https://example.com">Visit Example</a>
</body>
</html>`,
  exercise: `1. Create a file named index.html.
2. Add the HTML document structure.
3. Write a heading containing your name.
4. Add a paragraph explaining why you want to learn web development.
5. Add a hyperlink to a website you find useful.
6. Open the file in your browser and observe the result.`,
  quiz: {
    question: "What is the primary purpose of HTML?",
    options: [
      "To add animations to webpages",
      "To define the structure and meaning of webpage content",
      "To manage databases",
      "To create operating systems"
    ],
    correctAnswer: 1,
    explanation: "HTML defines webpage structure and content. CSS handles presentation, while JavaScript adds interactive behavior."
  }
},
{
  title: "HTML Document Structure",
  content: `Every HTML webpage follows a standard document structure. This structure helps browsers understand the document and display its content correctly.

A basic HTML document contains five important parts:

1. <!DOCTYPE html>
This declaration tells the browser to interpret the document using modern HTML standards (HTML5).

2. <html>
This is the root element. All other HTML elements are placed inside it. The lang attribute identifies the document language, such as English.

3. <head>
The head contains information about the webpage that is not normally displayed as page content. It can include the character encoding, page title, description, and links to CSS files.

4. <title>
The title element specifies the webpage title shown in the browser tab. It is placed inside the head.

5. <body>
The body contains the visible content of the webpage, including headings, paragraphs, images, links, and other elements.

Understanding this structure makes HTML documents easier to read, maintain, and develop.`,
  example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="My first HTML webpage">
  <title>My First Page</title>
</head>
<body>
  <header>
    <h1>Welcome to My Website</h1>
  </header>

  <main>
    <p>This is my first webpage.</p>
  </main>

  <footer>
    <p>Created while learning HTML.</p>
  </footer>
</body>
</html>`,
  exercise: `1. Create a file named index.html.
2. Add the HTML5 doctype declaration.
3. Set the document language to English.
4. Add a title and description inside the head.
5. Add a header, main section, and footer inside the body.
6. Open the file in a browser and check the browser tab title.`,
  quiz: {
    question: "Which HTML element contains the visible content of a webpage?",
    options: [
      "<head>",
      "<title>",
      "<body>",
      "<meta>"
    ],
    correctAnswer: 2,
    explanation: "The body element contains the content displayed in the browser, such as headings, paragraphs, images, and links."
  }
},
{
  title: "HTML Forms",
  content: `HTML forms allow websites to collect information from users. They are commonly used for registration, login, contact messages, surveys, and search features.

The <form> element acts as a container for form controls. Its important attributes include:

- action: Specifies where form data should be submitted.
- method: Specifies how data is submitted, commonly GET or POST.

Common form elements:

1. <label>: Provides a descriptive name for an input field.
2. <input>: Accepts different types of information, such as text, email, password, and numbers.
3. <textarea>: Allows users to enter longer text.
4. <select>: Creates a dropdown list.
5. <option>: Defines an item inside a dropdown.
6. <button>: Creates a clickable button.

Important form concepts:

- Use the required attribute when a field must be completed.
- Use appropriate input types such as email and password.
- Connect labels to inputs using matching for and id attributes.
- Use name attributes so form controls can be identified when data is submitted.

HTML validation provides basic browser-side checks, but applications must also validate submitted data on the server.

Remember that client-side validation alone does not protect sensitive information or replace server-side validation.`,
  example: `<form action="/register" method="post">
  <label for="name">Full Name:</label>
  <input
    type="text"
    id="name"
    name="name"
    required
  >

  <label for="email">Email:</label>
  <input
    type="email"
    id="email"
    name="email"
    required
  >

  <label for="password">Password:</label>
  <input
    type="password"
    id="password"
    name="password"
    required
  >

  <button type="submit">Register</button>
</form>`,
  exercise: `Create a student registration form containing:

1. Full name field.
2. Email field.
3. Password field.
4. Date of birth field.
5. A dropdown for selecting a course.
6. A submit button.

Connect every label to its corresponding input using for and id attributes. Add required where appropriate.

Test the form in your browser and observe how required fields and the email input type behave.`,
  quiz: {
    question: "Which HTML element is used to collect a user's email address?",
    options: [
      "<heading>",
      "<input type=\"email\">",
      "<paragraph>",
      "<image>"
    ],
    correctAnswer: 1,
    explanation: "An input element with type=\"email\" is designed to accept email addresses and provides basic browser validation."
  }
}


          
        ]
      },
      
      {
        title: "CSS Styling",
        lessons: [
          {
            
  title: "CSS Selectors and Properties",
  content: `CSS stands for Cascading Style Sheets. It is used to control the visual presentation of HTML documents, including colors, fonts, spacing, borders, and layouts.

CSS works by selecting HTML elements and applying style declarations to them.

A CSS rule contains:
- Selector: Identifies the HTML elements to style.
- Property: Specifies what aspect of the element to change.
- Value: Defines the style to apply.

For example, color is a property and blue is its value.

Common CSS selectors:

1. Element selector: Targets all elements of a particular type, such as p or h1.
2. Class selector: Targets elements with a particular class using a dot, such as .card.
3. ID selector: Targets an element with a particular ID using #, such as #header.
4. Universal selector: Uses * to target all elements.

Common CSS properties:

- color: Changes text color.
- background-color: Changes background color.
- font-size: Controls text size.
- margin: Adds space outside an element.
- padding: Adds space inside an element.
- border: Adds a visible border.
- border-radius: Rounds element corners.

CSS can be added through an external stylesheet, an internal style element, or inline styles. External stylesheets are generally preferred for organizing larger projects.

When multiple CSS rules apply to an element, the cascade determines which declaration takes precedence. Specificity, source order, and importance all play a role.`,
  example: `/* Element selector */
h1 {
  color: navy;
  font-size: 32px;
}

/* Class selector */
.card {
  background-color: white;
  padding: 20px;
  border-radius: 12px;
}

/* ID selector */
#main-heading {
  text-align: center;
}

/* Universal selector */
* {
  box-sizing: border-box;
}`,
  exercise: `Create an HTML page containing a heading, paragraph, and content card.

1. Give the heading a class named page-title.
2. Give the card a class named card.
3. Give the paragraph an ID named description.
4. Use CSS to change the heading color and font size.
5. Add padding, a background color, and rounded corners to the card.
6. Change the paragraph's text color and line height.

Experiment with different values and observe how each property changes the appearance.`,
  quiz: {
    question: "Which CSS selector targets elements with the class name card?",
    options: [
      "#card",
      ".card",
      "card()",
      "*card"
    ],
    correctAnswer: 1,
    explanation: "A class selector begins with a dot. Therefore, .card selects HTML elements whose class includes card."
  }


          },
          
{
  title: "Flexbox and Grid",
  content: `CSS Flexbox and CSS Grid are layout systems that help developers arrange webpage elements.

Both systems are important for responsive web design, but they solve slightly different layout problems.

1. CSS Flexbox

Flexbox is designed primarily for one-dimensional layouts. It arranges items in a row or column.

Important Flexbox properties:

- display: flex: Enables Flexbox on a container.
- flex-direction: Sets the direction of items using row or column.
- justify-content: Controls alignment along the main axis.
- align-items: Controls alignment along the cross axis.
- flex-wrap: Allows items to move onto another line.
- gap: Adds space between items.

2. CSS Grid

CSS Grid is designed for two-dimensional layouts. It allows developers to control rows and columns together.

Important Grid properties:

- display: grid: Enables Grid on a container.
- grid-template-columns: Defines the columns.
- grid-template-rows: Defines the rows.
- gap: Adds spacing between grid items.
- grid-column: Controls how many columns an item occupies.

3. When should you use each?

Use Flexbox when arranging navigation links, buttons, or items in a single row or column.

Use Grid when building card collections, dashboards, galleries, and page layouts with multiple rows and columns.

Both systems can work together in the same webpage.`,
  example: `/* Flexbox example */
.flex-container {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}

/* Grid example */
.grid-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

/* Responsive grid */
@media (max-width: 600px) {
  .grid-container {
    grid-template-columns: 1fr;
  }
}`,
  exercise: `Build a responsive collection of six cards.

1. Create a container with six card elements.
2. First, arrange the cards using Flexbox.
3. Change the layout to CSS Grid with three equal columns.
4. Add a gap between the cards.
5. Use a media query to display one column on screens narrower than 600px.
6. Compare how Flexbox and Grid arrange the same content.`,
  quiz: {
    question: "Which CSS layout system is designed to handle rows and columns together?",
    options: [
      "CSS Grid",
      "CSS Variables",
      "CSS Selectors",
      "CSS Typography"
    ],
    correctAnswer: 0,
    explanation: "CSS Grid is a two-dimensional layout system designed to organize content using rows and columns."
  }
},

          
{
  title: "Responsive Web Design",
  content: `Responsive Web Design is an approach to building websites that adapt to different screen sizes and devices.

A responsive website should remain readable and usable on desktop computers, tablets, and mobile phones without requiring a separate website for each device.

Why responsive design matters:

- Visitors use devices with different screen dimensions.
- Text and images should fit within the available space.
- Navigation and buttons should remain easy to use.
- Layouts should adapt instead of creating unnecessary horizontal scrolling.

Important responsive design techniques:

1. Viewport meta tag

The viewport meta tag helps mobile browsers display webpages using the device's actual screen width.

2. Fluid layouts

Use relative units such as percentages, rem, and flexible CSS Grid or Flexbox layouts instead of relying entirely on fixed pixel widths.

3. Responsive images

The max-width property can prevent images from overflowing their containers.

4. Media queries

Media queries allow CSS rules to change when certain conditions, such as viewport width, are met.

5. Mobile-first development

Start by designing for smaller screens, then add layout enhancements for larger screens.

Responsive design is not just about making a page smaller. It is about ensuring that content remains accessible, readable, and useful on different devices.`,
  example: `/* Prevent images from overflowing */
img {
  max-width: 100%;
  height: auto;
}

/* Mobile-first container */
.container {
  width: 100%;
  padding: 16px;
}

/* Larger screens */
@media (min-width: 768px) {
  .container {
    max-width: 720px;
    margin: 0 auto;
  }
}

/* Desktop screens */
@media (min-width: 1024px) {
  .container {
    max-width: 1100px;
  }
}`,
  exercise: `Create a simple responsive webpage containing a heading, paragraph, image, and three content cards.

1. Add the viewport meta tag.
2. Make the image fit its container.
3. Use a mobile-first layout.
4. Display cards in one column on small screens.
5. Use CSS Grid to display three columns on larger screens.
6. Test the webpage using your browser's developer tools at different screen widths.
7. Check that text, images, and buttons remain usable without horizontal scrolling.`,
  quiz: {
    question: "Which CSS feature allows styles to change based on screen width?",
    options: [
      "HTML forms",
      "CSS media queries",
      "JavaScript variables",
      "HTML headings"
    ],
    correctAnswer: 1,
    explanation: "CSS media queries apply different styles when conditions such as viewport width are met, making responsive layouts possible."
  }
}

        ]
      }
    ]
  },

  {
    _id: "javascript-fundamentals",
    title: "JavaScript Programming Fundamentals",
    description:
      "Understand variables, data types, conditions, loops, functions, arrays, objects and DOM interaction through practical programming exercises.",
    learningOutcomes: [
  "Understand variables, data types, and operators",
  "Write conditional statements and loops",
  "Create reusable functions",
  "Work with arrays and objects"
],
finalProject: {
  title: "Interactive To-Do List",
  description: "Build a task manager using JavaScript.",
  requirements: [
    "Add new tasks",
    "Mark tasks as completed",
    "Delete tasks",
    "Display tasks dynamically"
  ]
},
      instructor: "Learn Well Education",
    category: "Programming",
    level: "Beginner",
    duration: "15 hours",
    price: 0,
    modules: [
      {
        title: "JavaScript Basics",
        lessons: [
          
{
  title: "Introduction to JavaScript",
  content: `JavaScript is a programming language widely used to make websites interactive and dynamic.

HTML provides the structure of a webpage, CSS controls its appearance, and JavaScript adds behavior.

What can JavaScript do?

- Respond to button clicks and other user actions.
- Validate information entered into forms.
- Change HTML content and CSS styles.
- Create interactive menus, sliders, and image galleries.
- Fetch information from web services.
- Build applications for browsers and servers.

Where does JavaScript run?

JavaScript can run in web browsers using their built-in JavaScript engines. It can also run outside browsers using environments such as Node.js.

How to add JavaScript to HTML:

You can write JavaScript inside a script element or connect an external JavaScript file using the src attribute.

The console.log() method is commonly used to display information in the browser's developer console. It is useful when learning JavaScript and debugging programs.

JavaScript is case-sensitive. For example, studentName and studentname are different identifiers.

Learning JavaScript starts with understanding variables, data types, operators, conditions, loops, and functions.`,
  example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>JavaScript Introduction</title>
</head>
<body>
  <h1>Learning JavaScript</h1>

  <button id="welcomeButton">Click Me</button>

  <script>
    console.log("Welcome to Learn Well!");

    const button = document.querySelector("#welcomeButton");

    button.addEventListener("click", function () {
      alert("You just executed JavaScript!");
    });
  </script>
</body>
</html>`,
  exercise: `1. Create an HTML file named javascript-intro.html.
2. Add a heading and a button.
3. Add a script element to your page.
4. Display a welcome message using console.log().
5. Select the button using document.querySelector().
6. Add a click event listener that displays an alert.
7. Open the browser developer tools and inspect the console output.
8. Click the button and observe what happens.`,
  quiz: {
    question: "What is the main role of JavaScript in frontend web development?",
    options: [
      "To define the structure of HTML documents",
      "To add interactive behavior and dynamic functionality",
      "To store images on a server",
      "To replace CSS styling"
    ],
    correctAnswer: 1,
    explanation: "JavaScript adds behavior and interactivity to webpages, such as responding to user actions and updating content."
  }
},
          
{
  title: "Variables and Data Types",
  content: `Variables are named containers used to store information in a JavaScript program. They allow developers to reuse and update values while a program runs.

JavaScript provides three main ways to declare variables:

1. let
Use let when a variable's value may need to change.

2. const
Use const when a variable should not be reassigned after initialization. Objects and arrays declared with const can still have their contents modified.

3. var
var is an older declaration keyword. It has function scope and can behave differently from let and const. Modern JavaScript generally favors let and const.

Common JavaScript data types:

- String: Represents text, such as "Learn Well".
- Number: Represents integers and decimal values.
- Boolean: Represents true or false.
- Undefined: A variable that has been declared but not assigned a value.
- Null: Represents an intentional absence of a value.
- Object: Stores collections of related information.
- BigInt: Represents integers larger than the safe range of the Number type.
- Symbol: Creates unique identifiers.

JavaScript is dynamically typed, meaning a variable can hold values of different types at different points in a program.

Use typeof to inspect the type of many JavaScript values. Remember that typeof null returns "object", which is a historical JavaScript behavior.`,
  example: `// String
const studentName = "Alex";

// Number
let score = 85;

// Boolean
const isEnrolled = true;

// Undefined
let result;

// Null
const selectedCourse = null;

// Array
const subjects = ["HTML", "CSS", "JavaScript"];

// Object
const student = {
  name: "Alex",
  age: 20
};

console.log(typeof studentName); // string
console.log(typeof score);       // number
console.log(typeof isEnrolled);  // boolean

score = 92;
console.log(score);              // 92`,
  exercise: `1. Create a variable named studentName using const.
2. Create a variable named age using let.
3. Store a boolean indicating whether the student is enrolled.
4. Create an array containing three programming subjects.
5. Create an object containing a student's name, age, and course.
6. Use console.log() to display the values.
7. Use typeof to inspect the data types.
8. Change the age variable and display its updated value.`,
  quiz: {
    question: "Which JavaScript keyword is recommended for a variable that should not be reassigned?",
    options: [
      "var",
      "let",
      "const",
      "change"
    ],
    correctAnswer: 2,
    explanation: "const prevents reassignment of the variable binding. It is appropriate when the variable should continue referring to the same value."
  }
},
          
{
  title: "Conditions and Loops",
  content: `Conditional statements and loops are important programming concepts. They allow a program to make decisions and repeat instructions.

1. Conditional statements

Conditional statements execute different blocks of code depending on whether a condition is true or false.

JavaScript provides:
- if: Executes code when a condition is true.
- else: Executes an alternative block when the if condition is false.
- else if: Checks additional conditions.
- switch: Selects a block based on the value of an expression.

2. Comparison operators

Comparison operators compare two values and return a boolean result.

Common operators include:
- === : Strict equality.
- !== : Strict inequality.
- > : Greater than.
- < : Less than.
- >= : Greater than or equal to.
- <= : Less than or equal to.

Use strict equality (===) when you want to compare both value and type.

3. Logical operators

Logical operators combine or reverse conditions:
- && : Logical AND.
- || : Logical OR.
- ! : Logical NOT.

4. Loops

Loops repeat instructions until a condition is no longer satisfied or a collection has been processed.

Common loops:
- for: Repeats code using an initialization, condition, and update.
- while: Repeats while a condition remains true.
- do...while: Executes the block at least once before checking the condition.
- for...of: Iterates over values in iterable objects such as arrays.

The break statement exits a loop, while continue skips the current iteration and moves to the next one.

Choose the loop structure that makes your program easiest to understand.`,
  example: `// if and else
const score = 72;

if (score >= 50) {
  console.log("Pass");
} else {
  console.log("Try again");
}

// else if
const marks = 85;

if (marks >= 90) {
  console.log("Grade A");
} else if (marks >= 75) {
  console.log("Grade B");
} else {
  console.log("Grade C");
}

// for loop
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

// while loop
let count = 1;

while (count <= 3) {
  console.log(count);
  count++;
}

// for...of loop
const subjects = ["HTML", "CSS", "JavaScript"];

for (const subject of subjects) {
  console.log(subject);
}`,
  exercise: `1. Create a variable containing a student's exam score.
2. Use if and else if to assign a grade based on the score.
3. Write a for loop that prints numbers from 1 to 20.
4. Write a loop that prints only even numbers from 2 to 20.
5. Create an array of five programming languages.
6. Use for...of to display each language.
7. Experiment with break and continue and observe how they affect loop execution.`,
  quiz: {
    question: "Which JavaScript operator checks whether two values are equal without converting their types?",
    options: [
      "=",
      "==",
      "===",
      "!"
    ],
    correctAnswer: 2,
    explanation: "The strict equality operator (===) compares both value and type without performing type conversion."
  }
},

        ]
      },
      {
        title: "Functions and Data Structures",
        lessons: [
          
{
  title: "Functions",
  content: `A function is a reusable block of JavaScript code designed to perform a particular task.

Functions help developers organize programs into smaller parts, avoid repeating code, and make applications easier to maintain.

1. Function declarations

A function can be declared using the function keyword, followed by its name and parentheses.

2. Parameters and arguments

Parameters are variables listed in a function definition. Arguments are the actual values passed when the function is called.

3. Return values

The return statement sends a result back to the code that called the function. A function without an explicit return statement returns undefined.

4. Function expressions

A function can also be stored in a variable. This is called a function expression.

5. Arrow functions

Arrow functions provide a shorter syntax for writing functions. They are commonly used in modern JavaScript, especially for callbacks.

6. Default parameters

Default parameters provide a fallback value when an argument is missing or undefined.

7. Scope

Variables declared inside a function are generally available only within that function. This helps prevent unrelated parts of a program from accidentally changing local data.

Functions are a fundamental part of JavaScript and are used in everything from simple calculations to complex web applications.`,
  example: `// Function declaration
function add(a, b) {
  return a + b;
}

console.log(add(5, 3)); // 8

// Function expression
const multiply = function(a, b) {
  return a * b;
};

console.log(multiply(4, 2)); // 8

// Arrow function
const subtract = (a, b) => a - b;

console.log(subtract(10, 4)); // 6

// Default parameter
function greet(name = "Student") {
  return "Hello, " + name + "!";
}

console.log(greet());
console.log(greet("Alex"));`,
  exercise: `1. Create a function named calculateArea that accepts length and width.
2. Return the area of a rectangle.
3. Call the function with at least three different sets of values.
4. Create an arrow function that converts Celsius to Fahrenheit.
5. Create a greeting function with a default name parameter.
6. Display the returned results using console.log().
7. Try calling a function without providing all its arguments and observe the result.`,
  quiz: {
    question: "Which JavaScript keyword sends a value back from a function?",
    options: [
      "break",
      "return",
      "continue",
      "const"
    ],
    correctAnswer: 1,
    explanation: "The return statement ends a function's execution and sends a value back to the caller."
  }
}
,
          
{
  title: "Arrays and Objects",
  content: `Arrays and objects are two important JavaScript data structures used to organize and manage information.

1. Arrays

An array stores an ordered collection of values. Each element has an index, starting at zero.

For example, the first element is accessed using index 0, the second using index 1, and so on.

Common array properties and methods:

- length: Returns the number of elements.
- push(): Adds an element to the end.
- pop(): Removes the last element.
- unshift(): Adds an element to the beginning.
- shift(): Removes the first element.
- includes(): Checks whether an element exists.
- map(): Creates a new array by transforming elements.
- filter(): Creates a new array containing elements that match a condition.
- find(): Returns the first element that matches a condition.

2. Objects

An object stores related information as key-value pairs. Each key is called a property.

Object properties can contain strings, numbers, booleans, arrays, functions, and other objects.

You can access object properties using dot notation or bracket notation.

3. Working with collections

Arrays of objects are particularly useful when working with lists of students, products, courses, or other records.

Array methods such as map() and filter() make it easier to process these collections without manually writing repetitive loops.

Understanding arrays and objects is essential for building interactive JavaScript applications.`,
  example: `// Creating an array
const subjects = ["HTML", "CSS", "JavaScript"];

console.log(subjects[0]); // HTML
console.log(subjects.length); // 3

// Adding an item
subjects.push("Python");

// Using map()
const numbers = [1, 2, 3];

const doubled = numbers.map(number => number * 2);

console.log(doubled); // [2, 4, 6]

// Using filter()
const scores = [45, 80, 90, 35];

const passed = scores.filter(score => score >= 50);

console.log(passed); // [80, 90]

// Creating an object
const student = {
  name: "Alex",
  age: 20,
  course: "JavaScript"
};

console.log(student.name);
console.log(student["course"]);

// Array of objects
const students = [
  { name: "Alex", score: 85 },
  { name: "Sam", score: 92 }
];

console.log(students[0].name);`,
  exercise: `1. Create an array containing five programming languages.
2. Display the first and last elements.
3. Add another language using push().
4. Remove the last language using pop().
5. Use map() to create a new array containing the lengths of all language names.
6. Use filter() to select language names containing more than five characters.
7. Create a student object with name, age, and course properties.
8. Create an array containing three student objects and display their names.`,
  quiz: {
    question: "Which JavaScript array method creates a new array containing only elements that satisfy a condition?",
    options: [
      "push()",
      "filter()",
      "pop()",
      "shift()"
    ],
    correctAnswer: 1,
    explanation: "filter() returns a new array containing elements that pass the supplied test function."
  }
}
,

{
  title: "DOM Manipulation",
  content: `# Understanding the DOM

The Document Object Model (DOM) is a programming interface that represents an HTML document as a tree of objects. JavaScript uses the DOM to read and change webpage content, structure, and styles.

## 1. How the DOM Works

When a browser loads an HTML page, it creates a DOM tree. Each HTML element becomes a node that JavaScript can access and modify.

For example:

- The document object represents the entire webpage.
- Element nodes represent HTML elements such as headings and buttons.
- Text nodes contain text inside elements.
- Attributes provide additional information about elements.

## 2. Selecting HTML Elements

JavaScript provides several methods to select elements:

- document.getElementById() selects an element by its ID.
- document.querySelector() selects the first element matching a CSS selector.
- document.querySelectorAll() selects all matching elements.
- document.getElementsByClassName() selects elements by class name.

Example:

const heading = document.querySelector("h1");
const button = document.getElementById("myButton");

## 3. Changing Text and HTML Content

JavaScript can update webpage content dynamically.

- textContent changes the text inside an element.
- innerHTML reads or changes HTML markup inside an element.

Use textContent when inserting plain text, especially when the content comes from users. Avoid inserting untrusted input through innerHTML because it can introduce cross-site scripting (XSS) vulnerabilities.

Example:

const message = document.querySelector("#message");
message.textContent = "Welcome to JavaScript DOM manipulation!";

## 4. Changing CSS Styles and Classes

JavaScript can change an element's appearance.

You can use:

- element.style to update inline styles.
- element.classList.add() to add a CSS class.
- element.classList.remove() to remove a class.
- element.classList.toggle() to switch a class on or off.

Example:

const box = document.querySelector(".box");
box.style.backgroundColor = "lightblue";
box.classList.add("active");

For larger style changes, CSS classes are usually easier to maintain than many inline style assignments.

## 5. Creating and Removing Elements

JavaScript can create new HTML elements without reloading the page.

Useful methods include:

- document.createElement() creates an element.
- appendChild() adds a node as a child.
- append() adds nodes or text.
- remove() removes an element.

Example:

const newParagraph = document.createElement("p");
newParagraph.textContent = "This paragraph was created using JavaScript.";

document.body.appendChild(newParagraph);

To remove an element:

newParagraph.remove();

## 6. Handling User Events

Events allow webpages to respond to user actions.

Common events include:

- click: when an element is clicked.
- input: when an input value changes.
- submit: when a form is submitted.
- mouseover: when the pointer moves over an element.
- keydown: when a keyboard key is pressed.

Use addEventListener() to attach an event handler.

Example:

const button = document.querySelector("#myButton");

button.addEventListener("click", () => {
  console.log("Button clicked!");
});

## 7. Working with Input Values

JavaScript can read values entered into form fields.

Example:

const input = document.querySelector("#username");
const button = document.querySelector("#submitButton");

button.addEventListener("click", () => {
  const username = input.value.trim();

  if (username.length === 0) {
    alert("Please enter your name.");
    return;
  }

  document.querySelector("#result").textContent =
    "Hello, " + username + "!";
});

For real applications, also validate data on the server. Browser-side validation alone is not a security boundary.

## 8. Complete Interactive Example

The following example combines element selection, event handling, creating elements, and updating text.

HTML:

<div>
  <h2>My Task List</h2>
  <input id="taskInput" type="text" placeholder="Enter a task">
  <button id="addTask">Add Task</button>
  <ul id="taskList"></ul>
</div>

JavaScript:

const taskInput = document.querySelector("#taskInput");
const addButton = document.querySelector("#addTask");
const taskList = document.querySelector("#taskList");

addButton.addEventListener("click", () => {
  const task = taskInput.value.trim();

  if (task === "") {
    alert("Please enter a task.");
    return;
  }

  const listItem = document.createElement("li");
  listItem.textContent = task;

  taskList.appendChild(listItem);
  taskInput.value = "";
});

This example adds tasks to a list without refreshing the webpage. It uses textContent to safely insert the task text.

## 9. Best Practices

- Use meaningful IDs and class names.
- Prefer querySelector() for flexible element selection.
- Use addEventListener() instead of inline event attributes.
- Use textContent for plain text.
- Check that an element exists before modifying it.
- Keep JavaScript separate from HTML when building larger applications.
- Remove unnecessary event listeners when components are no longer needed.

## Summary

The DOM connects JavaScript with HTML documents. By selecting elements, updating content, changing styles, creating nodes, and handling events, you can build interactive webpages that respond to user actions.`,
  example: `// Select elements
const button = document.querySelector("#myButton");
const message = document.querySelector("#message");

// Respond to a click
button.addEventListener("click", () => {
  message.textContent = "You clicked the button!";

  // Add a CSS class
  message.classList.toggle("highlight");
});`,
  exercise: "Create a simple task list using HTML and JavaScript. Add a text input and an Add Task button. When the user enters a task and clicks the button, create a new list item and append it to an unordered list. Clear the input after adding the task. Also handle empty input by displaying an appropriate message. Use textContent to insert the task safely.",
  quiz: {
    question: "Which JavaScript method is commonly used to select the first element matching a CSS selector?",
    options: [
      "document.createElement()",
      "document.querySelector()",
      "document.appendChild()",
      "document.remove()"
    ],
    correctAnswer: 1,
    explanation: "document.querySelector() returns the first element that matches the specified CSS selector. It can select elements using IDs, classes, element names, and other CSS selectors."
  }
}


        ]
      }
    ]
  },

  {
    _id: "python-programming",
    title: "Python Programming: Beginner to Practical",
    description:
      "Learn Python syntax, variables, conditions, loops, functions, collections, file handling and exception handling with hands-on examples.",
    learningOutcomes: [
  "Understand Python syntax and data types",
  "Use conditions and loops",
  "Write functions and reusable code",
  "Work with lists, dictionaries, and basic problem-solving"
],
finalProject: {
  title: "Student Management System",
  description: "Create a simple command-line student management application.",
  requirements: [
    "Add student records",
    "Display student information",
    "Search for students",
    "Update and delete records"
  ]
},
instructor: "Learn Well Education",
    category: "Programming",
    level: "Beginner",
    duration: "18 hours",
    price: 0,
    modules: [
      {
        title: "Python Essentials",
        lessons: [
          
{
  title: "Introduction to Python",
  content: `Python is a high-level, general-purpose programming language known for its readable syntax and versatility. It is commonly used in web development, automation, data analysis, artificial intelligence, machine learning, and software development.

Why learn Python?

- Simple and readable syntax.
- Large collection of built-in modules and external libraries.
- Supports procedural, object-oriented, and functional programming.
- Useful for automation and scripting.
- Strong applications in data science and AI.

1. Installing Python

Download Python from the official website:
https://www.python.org/

After installation, check the version using:

python --version

2. Writing your first Python program

Python programs are commonly saved with the .py extension.

Example:

print("Hello, World!")

The print() function displays output on the screen.

3. Python syntax

Python uses indentation to define code blocks instead of curly braces.

Example:

if 10 > 5:
    print("10 is greater than 5")

4. Comments

Comments explain code and are ignored during execution.

Single-line comment:

# This is a Python comment

5. Running Python programs

Save your code in a file named app.py and run it from a terminal:

python app.py

Python is an excellent starting point for learning programming concepts and developing practical software skills.`,
  example: `# My first Python program

print("Welcome to Python!")

# Display basic information
name = "Alex"
print("Hello,", name)

# Perform a calculation
first_number = 10
second_number = 5

result = first_number + second_number

print("The sum is:", result)`,
  exercise: `1. Install Python on your computer.
2. Check your Python version using the terminal.
3. Create a file named hello.py.
4. Print the message "Hello, World!".
5. Create a variable containing your name.
6. Display a greeting using that variable.
7. Add a comment explaining your program.
8. Calculate and print the sum of two numbers.
9. Run your program and verify the output.`,
  quiz: {
    question: "Which function is commonly used to display output in Python?",
    options: [
      "echo()",
      "print()",
      "displayText()",
      "console.log()"
    ],
    correctAnswer: 1,
    explanation: "Python's print() function displays text, values, and other output in the terminal or console."
  }
}
,
          
{
  title: "Variables and Data Types",
  content: `Variables are names used to store data in a Python program. Python automatically determines a variable's data type when a value is assigned.

1. Creating variables

Use the assignment operator (=) to create a variable.

Examples:

name = "Alex"
age = 22
price = 99.50

Python does not require you to declare a variable's type before assigning a value.

2. Naming rules

- A variable name can contain letters, numbers, and underscores.
- It cannot start with a number.
- Variable names are case-sensitive.
- Python keywords cannot be used as variable names.
- Use descriptive names to make code easier to understand.

3. Common Python data types

- str: Text values, such as "Hello".
- int: Whole numbers, such as 25.
- float: Decimal numbers, such as 12.5.
- bool: Boolean values, True or False.
- list: Ordered, changeable collections.
- tuple: Ordered, unchangeable collections.
- dict: Key-value collections.
- set: Collections of unique values.
- NoneType: Represents the absence of a value.

4. Checking data types

Use the type() function to identify the type of a value.

Example:

age = 25
print(type(age))

5. Type conversion

You can convert values using functions such as:

- int(): Converts a compatible value to an integer.
- float(): Converts a compatible value to a decimal number.
- str(): Converts a value to a string.
- bool(): Converts a value to a Boolean.

Invalid conversions can raise a ValueError.

6. Getting user input

The input() function reads user input and returns it as a string. Convert the value when you need a number.

Example:

age = int(input("Enter your age: "))`,
  example: `# Variables
name = "Alex"
age = 22
height = 5.8
is_student = True

# Display values
print("Name:", name)
print("Age:", age)
print("Height:", height)
print("Student:", is_student)

# Check data types
print(type(name))
print(type(age))
print(type(height))
print(type(is_student))

# Type conversion
number = "100"
converted_number = int(number)

print(converted_number + 50)

# User input
user_name = input("Enter your name: ")
print("Welcome,", user_name)`,
  exercise: `1. Create variables for your name, age, and city.
2. Store your height as a float.
3. Create a Boolean variable representing whether you are a student.
4. Print all variable values.
5. Use type() to check the data type of each variable.
6. Convert the string "250" into an integer.
7. Convert the integer 100 into a string.
8. Ask the user to enter two numbers and display their sum.
9. Use descriptive variable names throughout your program.`,
  quiz: {
    question: "Which Python function checks the data type of a variable?",
    options: [
      "typeof()",
      "datatype()",
      "type()",
      "checkType()"
    ],
    correctAnswer: 2,
    explanation: "The type() function returns the type of an object, such as int, str, float, or bool."
  }
},
          
{
  title: "Conditions and Loops",
  content: `Conditions and loops control the flow of a Python program. Conditions allow a program to make decisions, while loops repeat instructions.

1. Conditional statements

Python uses if, elif, and else to execute code based on conditions.

- if: Checks the first condition.
- elif: Checks another condition when previous conditions are false.
- else: Executes when no earlier condition is true.

Example:

marks = 75

if marks >= 90:
    print("Grade A")
elif marks >= 60:
    print("Grade B")
else:
    print("Needs improvement")

2. Comparison operators

Comparison operators compare two values and return True or False.

- == Equal to
- != Not equal to
- > Greater than
- < Less than
- >= Greater than or equal to
- <= Less than or equal to

3. Logical operators

- and: True when both conditions are true.
- or: True when at least one condition is true.
- not: Reverses a Boolean result.

4. The for loop

A for loop iterates over items in a sequence, such as a list or string.

The range() function generates a sequence of numbers.

Example:

for number in range(1, 6):
    print(number)

5. The while loop

A while loop repeats while its condition remains true.

Example:

count = 1

while count <= 5:
    print(count)
    count += 1

6. break and continue

- break stops the current loop.
- continue skips the current iteration and moves to the next one.

7. Nested loops

A nested loop is a loop inside another loop. It is useful for working with tables, patterns, and two-dimensional data.

Remember to update variables in while loops when necessary to avoid infinite loops.`,
  example: `# Conditional statements
age = 20

if age >= 18:
    print("You are an adult.")
else:
    print("You are under 18.")

# Comparison and logical operators
marks = 85

if marks >= 60 and marks <= 100:
    print("Passed")

# For loop
for number in range(1, 6):
    print("Number:", number)

# While loop
count = 1

while count <= 3:
    print("Count:", count)
    count += 1

# Break and continue
for number in range(1, 6):
    if number == 3:
        continue

    if number == 5:
        break

    print(number)`,
  exercise: `1. Ask the user to enter their age.
2. Use if and else to determine whether they are eligible to vote.
3. Ask the user to enter marks and display a grade using if, elif, and else.
4. Write a for loop that prints numbers from 1 to 10.
5. Use range() to print even numbers between 2 and 20.
6. Write a while loop that counts from 5 down to 1.
7. Use break to stop a loop when it reaches 7.
8. Use continue to skip the number 4.
9. Create a nested loop that prints a multiplication pattern.`,
  quiz: {
    question: "Which Python keyword skips the current loop iteration and continues with the next one?",
    options: [
      "break",
      "stop",
      "continue",
      "exit"
    ],
    correctAnswer: 2,
    explanation: "The continue keyword skips the remaining statements in the current iteration and moves to the next iteration."
  }
}

        ]
      },
      {
        title: "Functions and Collections",
        lessons: [
          
{
  title: "Writing Functions",
  content: `A function is a reusable block of code that performs a specific task. Functions help organize programs, reduce repetition, and make code easier to maintain.

1. Defining a function

Python uses the def keyword to define a function.

Example:

def greet():
    print("Hello!")

2. Calling a function

A function runs when you call it using its name followed by parentheses.

Example:

greet()

3. Parameters and arguments

Parameters are variables listed in a function definition. Arguments are the actual values passed when calling the function.

Example:

def greet(name):
    print("Hello,", name)

greet("Alex")

4. Return values

The return keyword sends a result back to the code that called the function.

Example:

def add(a, b):
    return a + b

result = add(10, 5)

5. Default parameters

You can provide default values for parameters. These values are used when the caller does not supply an argument.

Example:

def greet(name="Guest"):
    print("Welcome,", name)

6. Keyword and positional arguments

Positional arguments are matched according to their order. Keyword arguments identify parameters by name.

7. Variable-length arguments

- *args collects additional positional arguments into a tuple.
- **kwargs collects additional keyword arguments into a dictionary.

8. Variable scope

Local variables are defined inside a function. Global variables are defined outside functions.

Use local variables where possible to keep functions predictable.

9. Lambda functions

A lambda creates a small anonymous function using a single expression.

Example:

square = lambda number: number * number

Functions are essential for building reusable and well-structured Python applications.`,
  example: `# Basic function
def greet():
    print("Hello, Python!")

greet()

# Function with parameters
def welcome(name):
    print("Welcome,", name)

welcome("Alex")

# Function with a return value
def add(a, b):
    return a + b

total = add(10, 20)
print("Sum:", total)

# Default parameter
def introduce(name, city="Mumbai"):
    print(name, "lives in", city)

introduce("Alex")
introduce("Sam", "Pune")

# Variable-length arguments
def calculate_sum(*numbers):
    return sum(numbers)

print(calculate_sum(10, 20, 30))

# Lambda function
square = lambda number: number ** 2

print(square(5))`,
  exercise: `1. Create a function named greet that prints a welcome message.
2. Create a function that accepts a person's name and displays a greeting.
3. Write an add function that accepts two numbers and returns their sum.
4. Create a function that calculates the area of a rectangle.
5. Write a function with a default parameter for a city.
6. Create a function that checks whether a number is even or odd.
7. Use *args to calculate the sum of multiple numbers.
8. Write a lambda function that calculates the square of a number.
9. Call each function with different arguments and verify its output.`,
  quiz: {
    question: "Which Python keyword sends a result back from a function?",
    options: [
      "print",
      "return",
      "yield_value",
      "output"
    ],
    correctAnswer: 1,
    explanation: "The return keyword sends a value back to the caller and ends the function's current execution."
  }
}
,
          
{
  title: "Lists, Tuples and Dictionaries",
  content: `Python provides built-in collection types for storing and organizing multiple values.

1. Lists

A list is an ordered and changeable collection. Lists allow duplicate values and can contain different data types.

Example:

fruits = ["apple", "banana", "mango"]

Common list operations:

- append(): Adds an item to the end.
- insert(): Adds an item at a specific position.
- remove(): Removes the first matching item.
- pop(): Removes and returns an item.
- sort(): Sorts the list.
- reverse(): Reverses the list.
- len(): Returns the number of items.

Lists use zero-based indexing. Negative indexes can access items from the end.

2. Tuples

A tuple is an ordered collection that cannot be changed after creation.

Example:

colors = ("red", "green", "blue")

Tuples are useful for storing fixed collections of values.

They support indexing, slicing, iteration, and duplicate values.

3. Dictionaries

A dictionary stores information as key-value pairs.

Example:

student = {
    "name": "Alex",
    "age": 21,
    "course": "Python"
}

Access values using their keys.

Common dictionary methods:

- keys(): Returns the dictionary keys.
- values(): Returns the dictionary values.
- items(): Returns key-value pairs.
- get(): Retrieves a value safely.
- update(): Adds or updates entries.
- pop(): Removes an entry.

Dictionary keys must be hashable and unique.

4. Sets

A set is an unordered collection of unique elements.

Example:

numbers = {1, 2, 3, 3}

The repeated value is stored only once.

Sets are useful for removing duplicates and performing union, intersection, and difference operations.

5. Iterating through collections

Use for loops to process collection items.

Example:

for fruit in fruits:
    print(fruit)

For dictionaries, use items() to access keys and values together.

6. Choosing the right collection

- List: Ordered, changeable data.
- Tuple: Ordered, unchangeable data.
- Dictionary: Key-value information.
- Set: Unique values and set operations.

Understanding these collections helps you organize data effectively in Python programs.`,
  example: `# List
fruits = ["apple", "banana", "mango"]

fruits.append("orange")
fruits.remove("banana")

print("Fruits:", fruits)
print("First fruit:", fruits[0])

# Tuple
colors = ("red", "green", "blue")

print("Colors:", colors)
print("Second color:", colors[1])

# Dictionary
student = {
    "name": "Alex",
    "age": 21,
    "course": "Python"
}

print("Name:", student["name"])
print("Age:", student.get("age"))

student["age"] = 22
student["city"] = "Mumbai"

for key, value in student.items():
    print(key, ":", value)

# Set
numbers = {1, 2, 3, 3, 4}

print("Unique numbers:", numbers)

# Set operations
first_set = {1, 2, 3}
second_set = {3, 4, 5}

print("Union:", first_set | second_set)
print("Intersection:", first_set & second_set)`,
  exercise: `1. Create a list containing five programming languages.
2. Add another language using append().
3. Remove one item using remove().
4. Sort the list alphabetically.
5. Create a tuple containing three city names and access its second item.
6. Create a dictionary containing a student's name, age, and course.
7. Add a new key-value pair to the dictionary.
8. Use a for loop to display every dictionary key and value.
9. Create a set containing repeated numbers and observe how duplicates are handled.
10. Find the union and intersection of two sets.`,
  quiz: {
    question: "Which Python collection stores data as key-value pairs?",
    options: [
      "List",
      "Tuple",
      "Dictionary",
      "Set"
    ],
    correctAnswer: 2,
    explanation: "A dictionary stores values using unique keys, allowing you to retrieve information by its key."
  }
}
,
          
{
  title: "File Handling and Exceptions",
  content: `File handling allows Python programs to create, read, write, and update files. Exception handling helps programs respond safely to errors instead of crashing unexpectedly.

1. Opening files

Python uses the open() function to open a file.

Syntax:

file = open("example.txt", "r")

Common file modes:

- "r": Read an existing file.
- "w": Write to a file, replacing existing content.
- "a": Append content to a file.
- "x": Create a new file and raise an error if it already exists.
- "b": Open a file in binary mode.
- "t": Open a file in text mode.

2. Reading files

Useful methods include:

- read(): Reads the file content.
- readline(): Reads one line.
- readlines(): Returns lines as a list.

3. Writing and appending

The write() method writes text to a file.

The "w" mode replaces existing content, while "a" mode adds content to the end.

4. Using the with statement

The with statement manages file resources and automatically closes the file when the block finishes.

Example:

with open("notes.txt", "r") as file:
    content = file.read()

This is generally preferred over manually opening and closing files.

5. Handling exceptions

An exception is an error that occurs during program execution.

Python uses try and except to handle exceptions.

Example:

try:
    number = int(input("Enter a number: "))
except ValueError:
    print("Please enter a valid integer.")

6. Common exceptions

- ValueError: A value has an inappropriate format.
- TypeError: An operation uses an incompatible type.
- FileNotFoundError: A requested file does not exist.
- ZeroDivisionError: A number is divided by zero.
- KeyError: A dictionary key is missing.
- IndexError: A sequence index is out of range.

7. finally and else

- else runs when the try block completes without an exception.
- finally runs whether an exception occurs or not.

8. Raising exceptions

Use raise to generate an exception when a condition is invalid.

Good file handling and exception handling make programs more reliable and easier to maintain.`,
  example: `# Writing to a file
with open("notes.txt", "w", encoding="utf-8") as file:
    file.write("Welcome to Python file handling.\\n")
    file.write("Learning Python is practical.")

# Reading a file
with open("notes.txt", "r", encoding="utf-8") as file:
    content = file.read()

print(content)

# Appending to a file
with open("notes.txt", "a", encoding="utf-8") as file:
    file.write("\\nThis line was appended.")

# Handling exceptions
try:
    number = int(input("Enter a number: "))
    result = 100 / number

except ValueError:
    print("Please enter a valid integer.")

except ZeroDivisionError:
    print("Division by zero is not allowed.")

else:
    print("Result:", result)

finally:
    print("Program execution completed.")`,
  exercise: `1. Create a text file named notes.txt using Python.
2. Write three lines of text into the file.
3. Read and display the complete file content.
4. Read the file one line at a time.
5. Append a new line without deleting existing content.
6. Use a try-except block to handle invalid integer input.
7. Handle a ZeroDivisionError when dividing two numbers.
8. Try opening a file that does not exist and handle FileNotFoundError.
9. Use finally to display a message after an operation.
10. Create a small program that saves and reads student information from a text file.`,
  quiz: {
    question: "Which Python statement automatically closes a file after its block finishes?",
    options: [
      "try",
      "with",
      "return",
      "continue"
    ],
    correctAnswer: 1,
    explanation: "The with statement uses a context manager to manage the file and close it automatically when the block exits."
  }
}

        ]
      }
    ]
  },

  {
    _id: "dsa-fundamentals",
    title: "Data Structures and Algorithms",
    description:
      "Develop problem-solving skills with arrays, strings, searching, sorting, stacks, queues, linked lists and algorithm complexity.",
    learningOutcomes: [
  "Understand common data structures",
  "Use arrays, stacks, and queues",
  "Understand searching and sorting algorithms",
  "Analyze basic time and space complexity"
],
finalProject: {
  title: "Student Record Search",
  description: "Build a small program that stores and searches student records.",
  requirements: [
    "Store records in a suitable data structure",
    "Implement a searching algorithm",
    "Sort records by a selected field",
    "Explain the time complexity of your algorithms"
  ]
},
instructor: "Learn Well Education",
    category: "Computer Science",
    level: "Intermediate",
    duration: "20 hours",
    price: 0,
    modules: [
      {
        title: "Problem Solving Foundations",
        lessons: [
          
{
  title: "Understanding Data Structures",
  content: `A data structure is a way of organizing and storing data so that it can be accessed, modified, and processed efficiently.

Data structures are important because they help developers build programs that handle information effectively.

1. Why data structures matter

- Organize large amounts of information.
- Improve data access and modification.
- Reduce unnecessary memory usage.
- Support efficient searching and sorting.
- Help solve complex programming problems.

2. Arrays

An array stores elements in an ordered collection. Elements can be accessed using their indexes.

Example:

numbers = [10, 20, 30, 40]

Arrays are useful when you need indexed access to a collection of values.

3. Linked Lists

A linked list consists of nodes. Each node stores data and a reference to another node.

Common types:

- Singly linked list: Each node points to the next node.
- Doubly linked list: Each node points to both previous and next nodes.
- Circular linked list: The last node connects back to the beginning.

Linked lists allow flexible insertion and deletion, although accessing an arbitrary position requires traversal.

4. Stacks

A stack follows the LIFO principle: Last In, First Out.

Common operations:

- push: Adds an element.
- pop: Removes the top element.
- peek: Views the top element.

Stacks are used in undo operations, browser history, and function call management.

5. Queues

A queue follows the FIFO principle: First In, First Out.

Common operations:

- enqueue: Adds an element.
- dequeue: Removes the front element.
- front: Views the next element to be removed.

Queues are useful in scheduling, task processing, and request management.

6. Trees

A tree organizes data in a hierarchical structure.

Important terms:

- Root: The topmost node.
- Parent: A node with child nodes.
- Child: A node connected below another node.
- Leaf: A node without children.
- Height: The longest path from a node to a leaf, measured in edges under the common convention.

Binary trees allow each node to have at most two children.

7. Graphs

A graph contains vertices (nodes) and edges (connections).

Graphs can represent social networks, maps, and computer networks.

8. Hash Tables

A hash table stores key-value pairs and uses a hash function to determine where values are stored.

Hash tables can provide efficient average-case lookup, insertion, and deletion.

Choosing the correct data structure depends on the operations your application performs most frequently.`,
  example: `# Array-like collection in Python
numbers = [10, 20, 30, 40]

print("First element:", numbers[0])
numbers.append(50)

# Stack using a list
stack = []

stack.append(10)
stack.append(20)
stack.append(30)

print("Stack:", stack)
print("Removed:", stack.pop())
print("Top element:", stack[-1])

# Queue using a list
from collections import deque

queue = deque()

queue.append("Task 1")
queue.append("Task 2")
queue.append("Task 3")

print("Queue:", queue)
print("Processed:", queue.popleft())

# Dictionary as a hash-table example
student = {
    "name": "Alex",
    "age": 21
}

print("Student:", student["name"])`,
  exercise: `1. Create a list containing five integer values.
2. Access and display the first and last elements.
3. Add a new element and remove an existing element.
4. Implement a stack using a Python list.
5. Perform push and pop operations.
6. Implement a queue using collections.deque.
7. Insert three tasks and remove them in FIFO order.
8. Create a dictionary representing a student.
9. Identify real-world examples of stacks, queues, trees, and graphs.
10. Explain which data structure you would choose for a browser's back-button history and why.`,
  quiz: {
    question: "Which data structure follows the Last In, First Out (LIFO) principle?",
    options: [
      "Queue",
      "Stack",
      "Graph",
      "Linked List"
    ],
    correctAnswer: 1,
    explanation: "A stack follows LIFO, meaning the most recently added element is the first one removed."
  }
}
,
         
{
  title: "Time and Space Complexity",
  content: `Algorithm complexity describes how the resource requirements of an algorithm grow as the input size increases.

The two main measurements are time complexity and space complexity.

1. Time Complexity

Time complexity describes how the number of operations performed by an algorithm grows with input size.

It is commonly expressed using Big O notation.

2. Big O Notation

Big O describes an upper bound on an algorithm's growth rate, commonly used to discuss worst-case performance.

Common complexities:

- O(1): Constant time. The operation does not depend on input size.
- O(log n): Logarithmic time. The search space is repeatedly reduced.
- O(n): Linear time. Work grows proportionally with input size.
- O(n log n): Common in efficient comparison-based sorting algorithms.
- O(n²): Quadratic time. Often occurs with two nested loops.
- O(2ⁿ): Exponential time. Work can double with each additional input element.

3. Understanding examples

O(1):

Accessing an element by its index in an array.

O(n):

Traversing every element in a list.

O(n²):

Comparing every pair of elements using two nested loops.

4. Space Complexity

Space complexity describes how memory usage grows with input size.

It includes auxiliary memory used by an algorithm and, depending on the analysis, memory occupied by its input.

Example:

Creating a second list containing n elements requires O(n) additional space.

5. Best, Average, and Worst Cases

- Best case: The minimum work required for an input.
- Average case: The expected work over a defined input distribution.
- Worst case: The maximum work required for an input of a given size.

6. Asymptotic Notations

- Big O (O): Upper bound.
- Big Omega (Ω): Lower bound.
- Big Theta (Θ): Tight asymptotic bound.

7. How to analyze an algorithm

- Identify the input size, usually represented by n.
- Count how many times important operations execute.
- Simplify the growth rate.
- Ignore constant factors and lower-order terms for asymptotic analysis.

For example, 3n² + 5n + 10 has a growth rate of O(n²).

Understanding complexity helps developers compare algorithms and choose efficient solutions for larger datasets.`,
  example: `# O(1) - Constant time
numbers = [10, 20, 30, 40]
print(numbers[0])

# O(n) - Linear time
for number in numbers:
    print(number)

# O(n^2) - Quadratic time
for first in numbers:
    for second in numbers:
        print(first, second)

# O(n) auxiliary space
original = [1, 2, 3, 4, 5]
copied = []

for number in original:
    copied.append(number)

print(copied)

# O(log n) - Binary search
def binary_search(items, target):
    left = 0
    right = len(items) - 1

    while left <= right:
        middle = (left + right) // 2

        if items[middle] == target:
            return middle
        elif items[middle] < target:
            left = middle + 1
        else:
            right = middle - 1

    return -1

sorted_numbers = [10, 20, 30, 40, 50]
print(binary_search(sorted_numbers, 30))`,
  exercise: `1. Write a loop that visits every element in a list. Identify its time complexity.
2. Access the first element of a list and explain its time complexity.
3. Write a program with two nested loops and identify its complexity.
4. Implement a function that creates a copy of a list and discuss its additional space usage.
5. Study the difference between O(1), O(n), and O(n²).
6. Explain why binary search requires sorted input.
7. Identify the best, average, and worst cases of linear search.
8. Simplify the expression 4n² + 3n + 8 using Big O notation.
9. Compare linear search and binary search for large sorted datasets.
10. Explain why choosing an efficient algorithm becomes important as input size grows.`,
  quiz: {
    question: "What is the time complexity of accessing an element in an array by its index?",
    options: [
      "O(n)",
      "O(n²)",
      "O(1)",
      "O(log n)"
    ],
    correctAnswer: 2,
    explanation: "Array index access takes constant time, O(1), because the element can be located directly using its index."
  }
}
,
          
{
  title: "Arrays and Strings",
  content: `Arrays and strings are fundamental structures used in programming and problem-solving. Many algorithm challenges involve searching, sorting, or transforming these collections.

1. Arrays

An array stores elements in an ordered sequence. Each element can be accessed using an index.

Important operations:

- Access: Retrieve an element using its index.
- Traversal: Visit every element.
- Insertion: Add an element.
- Deletion: Remove an element.
- Searching: Find a particular value.
- Updating: Change an existing value.

Array indexing commonly starts at zero.

2. Static and Dynamic Arrays

A static array has a fixed capacity. A dynamic array can grow or shrink as elements are added or removed.

Python lists behave like dynamic arrays.

3. Common Array Problems

- Find the maximum and minimum values.
- Calculate the sum of all elements.
- Reverse an array.
- Remove duplicate values.
- Find the second-largest element.
- Search for a target value.
- Find two numbers that add up to a target.

4. Strings

A string is a sequence of characters. Strings are immutable in Python, meaning individual characters cannot be changed directly.

Common string operations:

- len(): Returns the string length.
- lower(): Converts text to lowercase.
- upper(): Converts text to uppercase.
- strip(): Removes surrounding whitespace.
- split(): Divides a string into a list.
- replace(): Replaces matching text.
- find(): Searches for a substring.

5. String Indexing and Slicing

Characters can be accessed using indexes.

Example:

word = "Python"
print(word[0])
print(word[1:4])

Negative indexes access characters from the end.

6. Common String Problems

- Reverse a string.
- Check whether a string is a palindrome.
- Count vowels and consonants.
- Count character frequencies.
- Check whether two strings are anagrams.
- Find the first non-repeating character.

7. Two-Pointer Technique

The two-pointer technique uses two indexes to process a collection efficiently.

For example, one pointer can start at the beginning and another at the end when reversing an array or checking a palindrome.

8. Sliding Window Technique

Sliding window processes a continuous section of an array or string while moving the window through the data.

It is useful for problems involving subarrays and substrings.

Arrays and strings are essential foundations for solving technical interview and competitive programming problems.`,
  example: `# Array operations
numbers = [10, 20, 30, 40, 50]

print("First:", numbers[0])
print("Last:", numbers[-1])

numbers.append(60)
numbers.remove(20)

print("Updated:", numbers)

# Find maximum and minimum
print("Maximum:", max(numbers))
print("Minimum:", min(numbers))

# Reverse an array
reversed_numbers = numbers[::-1]
print("Reversed:", reversed_numbers)

# String operations
text = "Learning Python"

print(text.upper())
print(text.lower())
print(text[0:8])
print(text.replace("Python", "Programming"))

# Check palindrome
def is_palindrome(value):
    cleaned = value.lower().replace(" ", "")
    return cleaned == cleaned[::-1]

print(is_palindrome("madam"))
print(is_palindrome("hello"))

# Two-pointer array reversal
def reverse_array(items):
    left = 0
    right = len(items) - 1

    while left < right:
        items[left], items[right] = items[right], items[left]
        left += 1
        right -= 1

    return items

print(reverse_array([1, 2, 3, 4, 5]))`,
  exercise: `1. Create an array containing ten integers.
2. Find and display the maximum and minimum values.
3. Calculate the sum and average of the elements.
4. Write a function that reverses an array.
5. Find the second-largest distinct value in an array.
6. Count the number of vowels in a string.
7. Write a function that checks whether a word is a palindrome.
8. Check whether two words are anagrams.
9. Use two pointers to reverse an array without creating another array.
10. Given a list of numbers, find two values whose sum equals a target number.
11. Explore the sliding window technique by finding the maximum sum of any three consecutive elements.`,
  quiz: {
    question: "What is the time complexity of accessing a character in a Python string using its index?",
    options: [
      "O(n)",
      "O(1)",
      "O(n²)",
      "O(log n)"
    ],
    correctAnswer: 1,
    explanation: "Python strings support constant-time indexed character access, so accessing a character by index takes O(1) time."
  }
}

        ]
      },
      {
        title: "Core Algorithms and Structures",
        lessons: [
          
{
  title: "Searching Algorithms",
  content: `Searching algorithms are used to locate specific elements in a collection of data. Different algorithms are suitable for different data structures and input conditions.

1. Linear Search

Linear search checks elements one by one until the target is found or the collection ends.

How it works:

- Start from the first element.
- Compare the current element with the target.
- Return its position when a match is found.
- Continue until the target is found or all elements have been checked.

Time complexity:
- Best case: O(1).
- Average case: O(n).
- Worst case: O(n).

Linear search works on both sorted and unsorted collections.

2. Binary Search

Binary search repeatedly divides a sorted search range into two halves.

How it works:

- Start with the first and last indexes.
- Find the middle index.
- Compare the middle element with the target.
- If they match, return the position.
- If the target is smaller, search the left half.
- Otherwise, search the right half.
- Repeat until the target is found or the range becomes empty.

Time complexity:
- Best case: O(1).
- Average case: O(log n).
- Worst case: O(log n).

Binary search requires data to be sorted and efficient access to the middle element.

3. Iterative and Recursive Binary Search

Iterative binary search uses a loop to update the search boundaries.

Recursive binary search calls itself with a smaller search range until the target is found or no elements remain.

4. Choosing a Searching Algorithm

- Linear search is simple and useful for small or unsorted collections.
- Binary search is effective for large, sorted collections.
- Hash tables can provide average O(1) lookup by key, depending on the implementation and hash distribution.

5. Practical Applications

Searching algorithms are used in databases, contact lists, product catalogs, file systems, and information retrieval.

Understanding the input data and required operations helps you choose an appropriate searching method.`,
  example: `# Linear Search
def linear_search(items, target):
    for index in range(len(items)):
        if items[index] == target:
            return index

    return -1

numbers = [15, 8, 22, 4, 30]

print(linear_search(numbers, 22))
print(linear_search(numbers, 100))

# Iterative Binary Search
def binary_search(items, target):
    left = 0
    right = len(items) - 1

    while left <= right:
        middle = (left + right) // 2

        if items[middle] == target:
            return middle
        elif items[middle] < target:
            left = middle + 1
        else:
            right = middle - 1

    return -1

sorted_numbers = [4, 8, 15, 22, 30, 45]

print(binary_search(sorted_numbers, 22))

# Recursive Binary Search
def recursive_binary_search(items, target, left, right):
    if left > right:
        return -1

    middle = (left + right) // 2

    if items[middle] == target:
        return middle

    if items[middle] < target:
        return recursive_binary_search(
            items, target, middle + 1, right
        )

    return recursive_binary_search(
        items, target, left, middle - 1
    )

print(
    recursive_binary_search(
        sorted_numbers, 15, 0, len(sorted_numbers) - 1
    )
)`,
  exercise: `1. Implement linear search for a list of integers.
2. Search for a value that exists and one that does not exist.
3. Return the index of the first matching element.
4. Implement iterative binary search.
5. Test binary search with an empty list and a list containing one element.
6. Implement recursive binary search.
7. Compare linear search and binary search using a sorted list.
8. Explain why binary search cannot be directly applied to an unsorted list.
9. Identify the best, average, and worst-case time complexity of linear search.
10. Explain the worst-case time complexity of binary search.`,
  quiz: {
    question: "What is the worst-case time complexity of binary search on a sorted array?",
    options: [
      "O(n)",
      "O(n²)",
      "O(log n)",
      "O(1)"
    ],
    correctAnswer: 2,
    explanation: "Binary search halves the remaining search range at each step, resulting in logarithmic worst-case time complexity."
  }
}
,
          
{
  title: "Sorting Algorithms",
  content: `Sorting algorithms arrange data in a particular order, usually ascending or descending.

Sorting makes information easier to search, compare, and analyze.

1. Bubble Sort

Bubble sort repeatedly compares adjacent elements and swaps them when they are in the wrong order.

- Best case with an optimized implementation: O(n).
- Average case: O(n²).
- Worst case: O(n²).
- Space complexity: O(1).

2. Selection Sort

Selection sort repeatedly finds the smallest remaining element and places it in the correct position.

- Best case: O(n²).
- Average case: O(n²).
- Worst case: O(n²).
- Space complexity: O(1).

3. Insertion Sort

Insertion sort builds a sorted section by inserting each new element into its correct position.

- Best case: O(n).
- Average case: O(n²).
- Worst case: O(n²).
- Space complexity: O(1).

Insertion sort is useful for small or nearly sorted datasets.

4. Merge Sort

Merge sort uses the divide-and-conquer approach.

How it works:

- Divide the collection into smaller sections.
- Sort each section recursively.
- Merge the sorted sections.

- Best, average, and worst case: O(n log n).
- Auxiliary space: O(n) for a typical array implementation.

5. Quick Sort

Quick sort selects a pivot, partitions elements around it, and recursively sorts the resulting sections.

- Best case: O(n log n).
- Average case: O(n log n).
- Worst case: O(n²).
- Typical in-place implementations use O(log n) average recursion stack space, but worst-case stack space can be O(n).

6. Stable and In-place Sorting

A stable sorting algorithm preserves the relative order of elements with equal sorting keys.

An in-place algorithm uses little additional memory beyond the input, although implementation details matter.

7. Comparing Sorting Algorithms

- Bubble sort: Simple but inefficient for large datasets.
- Selection sort: Uses relatively few swaps.
- Insertion sort: Effective for small or nearly sorted data.
- Merge sort: Predictable O(n log n) performance.
- Quick sort: Often fast in practice, but has a quadratic worst case.

Python also provides sorted() and list.sort() for practical sorting tasks.

Understanding sorting algorithms helps developers choose suitable methods based on input size, memory constraints, and performance requirements.`,
  example: `# Bubble Sort
def bubble_sort(items):
    numbers = items.copy()
    n = len(numbers)

    for i in range(n):
        swapped = False

        for j in range(0, n - i - 1):
            if numbers[j] > numbers[j + 1]:
                numbers[j], numbers[j + 1] = (
                    numbers[j + 1], numbers[j]
                )
                swapped = True

        if not swapped:
            break

    return numbers

# Selection Sort
def selection_sort(items):
    numbers = items.copy()

    for i in range(len(numbers)):
        minimum = i

        for j in range(i + 1, len(numbers)):
            if numbers[j] < numbers[minimum]:
                minimum = j

        numbers[i], numbers[minimum] = (
            numbers[minimum], numbers[i]
        )

    return numbers

# Insertion Sort
def insertion_sort(items):
    numbers = items.copy()

    for i in range(1, len(numbers)):
        current = numbers[i]
        j = i - 1

        while j >= 0 and numbers[j] > current:
            numbers[j + 1] = numbers[j]
            j -= 1

        numbers[j + 1] = current

    return numbers

# Merge Sort
def merge_sort(items):
    if len(items) <= 1:
        return items.copy()

    middle = len(items) // 2

    left = merge_sort(items[:middle])
    right = merge_sort(items[middle:])

    result = []
    i = 0
    j = 0

    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1

    result.extend(left[i:])
    result.extend(right[j:])

    return result

numbers = [64, 25, 12, 22, 11]

print("Bubble:", bubble_sort(numbers))
print("Selection:", selection_sort(numbers))
print("Insertion:", insertion_sort(numbers))
print("Merge:", merge_sort(numbers))

# Python built-in sorting
print("Built-in:", sorted(numbers))`,
  exercise: `1. Implement bubble sort for a list of integers.
2. Implement selection sort and identify how it selects the minimum element.
3. Implement insertion sort.
4. Test each algorithm with an already sorted list.
5. Test each algorithm with a reverse-sorted list.
6. Implement merge sort using recursion.
7. Compare the time complexities of all four algorithms.
8. Explain why insertion sort can perform well on nearly sorted data.
9. Explain the difference between stable and unstable sorting.
10. Use Python's sorted() function to sort a list of names alphabetically.`,
  quiz: {
    question: "Which sorting algorithm uses the divide-and-conquer approach by splitting and merging smaller sections?",
    options: [
      "Bubble Sort",
      "Selection Sort",
      "Insertion Sort",
      "Merge Sort"
    ],
    correctAnswer: 3,
    explanation: "Merge sort divides the input into smaller sections, sorts them recursively, and merges the sorted sections."
  }
}
,
          
{
  title: "Stacks and Queues",
  content: `Stacks and queues are linear data structures used to manage collections of elements. They differ in how elements are added and removed.

1. Stacks

A stack follows the LIFO (Last In, First Out) principle. The most recently added element is removed first.

Main operations:

- push(): Adds an element to the top.
- pop(): Removes and returns the top element.
- peek(): Views the top element without removing it.
- isEmpty(): Checks whether the stack is empty.

Stack applications:

- Undo and redo functionality.
- Browser navigation history.
- Function call management.
- Expression evaluation.
- Parentheses matching.

2. Implementing a Stack

A Python list can be used as a stack.

Use append() to push an element and pop() to remove the top element.

3. Queues

A queue follows the FIFO (First In, First Out) principle. The earliest added element is removed first.

Main operations:

- enqueue(): Adds an element to the rear.
- dequeue(): Removes an element from the front.
- front(): Views the next element to be removed.
- isEmpty(): Checks whether the queue is empty.

Queue applications:

- Printer job scheduling.
- Customer service systems.
- Task processing.
- Network request handling.
- Breadth-first search.

4. Implementing a Queue

Python's collections.deque provides efficient operations at both ends.

Use append() to add an element to the rear and popleft() to remove an element from the front.

5. Circular Queues

A circular queue connects the last position back to the first position. It can reuse available space in a fixed-size array.

Circular queues are useful in buffering and resource management.

6. Priority Queues

A priority queue processes elements according to priority instead of simple insertion order.

Python provides the heapq module for implementing a min-heap priority queue.

7. Deques

A deque (double-ended queue) allows insertion and removal from both ends.

It can support use cases that need both stack-like and queue-like behavior.

8. Choosing Between Stacks and Queues

Use a stack when the newest item should be processed first.

Use a queue when items should be processed in arrival order.

Understanding these structures is important for algorithm design, scheduling, and real-world application development.`,
  example: `from collections import deque
import heapq

# Stack implementation
stack = []

stack.append(10)
stack.append(20)
stack.append(30)

print("Stack:", stack)
print("Top element:", stack[-1])
print("Removed:", stack.pop())
print("Updated stack:", stack)

# Queue implementation
queue = deque()

queue.append("Task 1")
queue.append("Task 2")
queue.append("Task 3")

print("Queue:", queue)
print("Processed:", queue.popleft())
print("Remaining:", queue)

# Circular queue
class CircularQueue:
    def __init__(self, capacity):
        self.items = [None] * capacity
        self.capacity = capacity
        self.front = 0
        self.size = 0

    def enqueue(self, value):
        if self.size == self.capacity:
            return False

        index = (self.front + self.size) % self.capacity
        self.items[index] = value
        self.size += 1
        return True

    def dequeue(self):
        if self.size == 0:
            return None

        value = self.items[self.front]
        self.items[self.front] = None
        self.front = (self.front + 1) % self.capacity
        self.size -= 1
        return value

# Priority queue using a min-heap
priority_queue = []

heapq.heappush(priority_queue, (2, "Normal task"))
heapq.heappush(priority_queue, (1, "Urgent task"))
heapq.heappush(priority_queue, (3, "Low priority task"))

print("Next task:", heapq.heappop(priority_queue))`,
  exercise: `1. Create a stack using a Python list.
2. Push five numbers onto the stack.
3. Pop two elements and display the remaining stack.
4. Create a function that checks whether a stack is empty.
5. Implement a queue using collections.deque.
6. Add three customer requests and process them in FIFO order.
7. Implement a circular queue with a fixed capacity.
8. Use heapq to create a priority queue of tasks.
9. Explain how a stack is used in undo functionality.
10. Explain why a queue is appropriate for printer job scheduling.
11. Compare stacks, queues, priority queues, and deques.`,
  quiz: {
    question: "Which principle does a standard queue follow?",
    options: [
      "LIFO",
      "FIFO",
      "Random access",
      "Last priority first"
    ],
    correctAnswer: 1,
    explanation: "A standard queue follows First In, First Out (FIFO), meaning the earliest inserted element is removed first."
  }
}
        ]
      }
    ]
  }
];
