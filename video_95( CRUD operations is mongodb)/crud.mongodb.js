use("crudDB")

// console.log(db);
// db.createCollection("courses")
// db.courses.insertOne({
//     "name":"Harry's web dev free course",
//     "price":0,
//     "assignments":12,
//     "projects":45
// })



// db.courses.insertMany([
//         {
//           "name": "Sarah's UX Design Crash Course",
//           "price": 0,
//           "assignments": 8,
//           "projects": 20
//         },
//         {
//           "name": "Alex's Mobile App Development Bootcamp",
//           "price": 0,
//           "assignments": 15,
//           "projects": 30
//         },
//         {
//           "name": "Emily's Data Science Foundations",
//           "price": 0,
//           "assignments": 10,
//           "projects": 25
//         },
//         {
//           "name": "Mike's Cybersecurity Essentials",
//           "price": 0,
//           "assignments": 12,
//           "projects": 35
//         }     
// ])


// let a = db.courses.find({"assignments":10})
// console.log(a);

// console.log(a.toArray());

// let b = db.courses.findOne({assignments:10})
// console.log(b);

// UPDATE
// db.courses.updateOne({price:0},{$set:{price:100}})

// db.courses.updateMany({price:0},{$set:{price:100}})

// DELETE
// db.courses.deleteOne({price:100})
// db.courses.deleteMany({price:100})


// mongodb operators google search it.