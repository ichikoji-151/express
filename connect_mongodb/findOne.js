const { MongoClient } = require("mongodb");

const uri = "mongodb+srv://2401100061cs_db_user:m07wlC5OiXRCjs1q@cluster0.2e0c89b.mongodb.net/?retryWrites=true&w=majority";

const client = new MongoClient(uri);

async function run() {
  const database = client.db('notes');
  const notes = database.collection('notes');

  const query = { id: 1 };
  const note = await notes.findOne(query);

  console.log(note);

  await client.close();
}
run();