
use('sigma');

// Insert a few documents into the courses collection.

db.getCollection('courses').insertMany([
    {
      "Name": "Java",
      "Price": 20000,
      "Instructor": "Harry"
    },
    {
      "Name": "Python",
      "Price": 15000,
      "Instructor": "Alex"
    },
    {
      "Name": "JavaScript",
      "Price": 18000,
      "Instructor": "Sarah"
    },
    {
      "Name": "C++",
      "Price": 22000,
      "Instructor": "Mike"
    },
    {
      "Name": "Ruby",
      "Price": 17000,
      "Instructor": "Emily"
    },
    {
      "Name": "C#",
      "Price": 19000,
      "Instructor": "John"
    },
    {
      "Name": "Swift",
      "Price": 21000,
      "Instructor": "Julia"
    },
    {
      "Name": "PHP",
      "Price": 16000,
      "Instructor": "David"
    } 
]);

console.log("Done! inserting the data.");
