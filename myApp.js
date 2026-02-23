// Import mongoose
const mongoose = require("mongoose");

// Load environment variables
require("dotenv").config();

// ============================
// Connect to MongoDB
// ============================
// The URI must be stored in your .env file as:
// MONGO_URI="my-atlas-uri"
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch(err => console.error("MongoDB connection error:", err));

// ============================
// Create Person Schema
// ============================
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  age: Number,
  favoriteFoods: [String]
});

// ============================
// Create Person Model
// ============================
const Person = mongoose.model("Person", personSchema);

// ============================
// Create and Save a Person
// ============================
const createAndSavePerson = (done) => {

  // Create a new person document
  const person = new Person({
    name: "Theresa",
    age: 25,
    favoriteFoods: ["rice", "pizza"]
  });

  // Save the document to the database
  person.save(function (err, data) {
    if (err) return done(err);
    return done(null, data);
  });
};

// ============================
// Create Many People
// ============================
const createManyPeople = (arrayOfPeople, done) => {

  // Create multiple documents at once
  Person.create(arrayOfPeople, function (err, data) {
    if (err) return done(err);
    return done(null, data);
  });
};

// ============================
// Find people by name
// ============================
const findPeopleByName = (personName, done) => {

  Person.find({ name: personName }, function (err, data) {
    if (err) return done(err);
    return done(null, data);
  });
};

// ============================
// Find one person by favorite food
// ============================
const findOneByFood = (food, done) => {

  Person.findOne({ favoriteFoods: food }, function (err, data) {
    if (err) return done(err);
    return done(null, data);
  });
};

// ============================
// Find person by ID
// ============================
const findPersonById = (personId, done) => {

  Person.findById(personId, function (err, data) {
    if (err) return done(err);
    return done(null, data);
  });
};

// ============================
// Find, Edit and Save
// ============================
const findEditThenSave = (personId, done) => {

  const foodToAdd = "hamburger";

  // Find the person first
  Person.findById(personId, function (err, person) {
    if (err) return done(err);

    // Add a new food to the array
    person.favoriteFoods.push(foodToAdd);

    // Save the updated document
    person.save(function (err, updatedPerson) {
      if (err) return done(err);
      return done(null, updatedPerson);
    });
  });
};

// ============================
// Find One And Update
// ============================
const findAndUpdate = (personName, done) => {

  const ageToSet = 20;

  // Find by name and update age
  Person.findOneAndUpdate(
    { name: personName },
    { age: ageToSet },
    { new: true }, // return the updated document
    function (err, updatedDoc) {
      if (err) return done(err);
      return done(null, updatedDoc);
    }
  );
};

// ============================
// Delete one person by ID
// ============================
const removeById = (personId, done) => {

  Person.findByIdAndRemove(personId, function (err, removedDoc) {
    if (err) return done(err);
    return done(null, removedDoc);
  });
};

// ============================
// Delete many people named "Mary"
// ============================
const removeManyPeople = (done) => {

  const nameToRemove = "Mary";

  Person.remove({ name: nameToRemove }, function (err, result) {
    if (err) return done(err);

    // result contains the operation outcome
    return done(null, result);
  });
};

// ============================
// Chain Search Query Helpers
// ============================
const queryChain = (done) => {

  const foodToSearch = "burritos";

  Person.find({ favoriteFoods: foodToSearch })
    .sort({ name: 1 })      // sort by name ascending
    .limit(2)               // limit to 2 documents
    .select("-age")         // exclude the age field
    .exec(function (err, data) {
      if (err) return done(err);
      return done(null, data);
    });
};

// ============================
// Export functions for testing
// ============================
exports.Person = Person;
exports.createAndSavePerson = createAndSavePerson;
exports.createManyPeople = createManyPeople;
exports.findPeopleByName = findPeopleByName;
exports.findOneByFood = findOneByFood;
exports.findPersonById = findPersonById;
exports.findEditThenSave = findEditThenSave;
exports.findAndUpdate = findAndUpdate;
exports.removeById = removeById;
exports.removeManyPeople = removeManyPeople;
exports.queryChain = queryChain;