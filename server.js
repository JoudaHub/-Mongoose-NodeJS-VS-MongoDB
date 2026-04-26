

/* i write all functions */


// createMany();
// findPeople();
// findOnePerson();
// findUpdate();
// deleteMany();
// chainQuery();

const mongoose = require("mongoose");
require("dotenv").config();

const Person = require("./models/Person");

/* cnx to bd*/ 
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("DB Connected"))
  .catch(err => console.log(err));

/* create only one */
async function createOne() {
  try {
    const person = new Person({
      name: "Ali",
      age: 25,
      favoriteFoods: ["pizza", "burger"],
    });

    const data = await person.save();
    console.log("Created One:", data);
  } catch (err) {
    console.log(err);
  }
}

/* create many at once*/
async function createMany() {
  try {
    const data = await Person.create([
      { name: "Sara", age: 22, favoriteFoods: ["pasta"] },
      { name: "Ahmed", age: 30, favoriteFoods: ["tacos"] },
      { name: "Mary", age: 28, favoriteFoods: ["burritos"] },
    ]);

    console.log("Created Many:", data);
  } catch (err) {
    console.log(err);
  }
}

/* find by name */
async function findPeople() {
  try {
    const data = await Person.find({ name: "Sara" });
    console.log("Find:", data);
  } catch (err) {
    console.log(err);
  }
}

/* find from condition  */
async function findOnePerson() {
  try {
    const data = await Person.findOne({ favoriteFoods: "pizza" });
    console.log("FindOne:", data);
  } catch (err) {
    console.log(err);
  }
}

/* update find id*/
async function updatePerson(id) {
  try {
    const person = await Person.findById(id);

    person.favoriteFoods.push("hamburger");

    const updated = await person.save();
    console.log("Updated:", updated);
  } catch (err) {
    console.log(err);
  }
}

/* find et update */
async function findUpdate() {
  try {
    const data = await Person.findOneAndUpdate(
      { name: "Ali" },
      { age: 20 },
      { new: true }
    );

    console.log("FindOneAndUpdate:", data);
  } catch (err) {
    console.log(err);
  }
}

/* delete one person men id */
async function deletePerson(id) {
  try {
    const data = await Person.findByIdAndRemove(id);
    console.log("Deleted:", data);
  } catch (err) {
    console.log(err);
  }
}

/* delete many */
async function deleteMany() {
  try {
    const data = await Person.deleteMany({ name: "Mary" });
    console.log("Deleted Many:", data);
  } catch (err) {
    console.log(err);
  }
}

/* */
async function chainQuery() {
  try {
    const data = await Person.find({ favoriteFoods: "burritos" })
      .sort({ name: 1 })
      .limit(2)
      .select("-age");

    console.log("Chain:", data);
  } catch (err) {
    console.log(err);
  }
}


 */
createOne();