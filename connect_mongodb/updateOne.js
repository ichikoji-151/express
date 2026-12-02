const { MongoClient } = require("mongodb");

const uri = "mongodb+srv://2401100061cs_db_user:m07wlC5OiXRCjs1q@cluster0.2e0c89b.mongodb.net/?retryWrites=true&w=majority";

const client = new MongoClient(uri);

async function run() {
  const database = client.db('notes');
  const movies = database.collection('notes');

  const movie = await movies.replaceOne(
    {
      id: 1,
      title: 'ノート１のタイトルです',
      subTitle: 'ノート１のサブタイトルです',
      bodyText: 'ノート１の本文です'
    },
    {
      id: 1,
      title: 'ノート１のタイトル更新しました',
      subTitle: 'ノート１のサブタイトルです',
      bodyText: 'ノート１の本文です'
    }
  );

  console.log(movie);

  await client.close();
}
run();