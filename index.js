const express = require('express');
const app = express();
const cors = require('cors');
const port = process.env.PORT || 5000;
const { MongoClient, ServerApiVersion } = require('mongodb');

app.use(cors());
app.use(express.json());

const uri = `mongodb+srv://simple-crud-user:RphGCi7nV8cgtWLQ@cluster0.pwuxhtf.mongodb.net/?appName=Cluster0`;

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

const run = async () => {
    try {
        await client.connect();

        const db = client.db('simpleCrud');
        const usersCollection = db.collection('users');

        app.get('/users', async(req, res) =>{
            const cursor = usersCollection.find();
            const result = await cursor.toArray();
            res.send(result);
        })

        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    }
    finally {
        // await client.close();
    }
}

run().catch(console.dir)

app.get('/', (req, res) => {
    res.send('Simple CEUD server is serving')
})

app.listen(port, () => {
    console.log(`Server is running on ${port}`);
})



// simple-crud-user
// RphGCi7nV8cgtWLQ

// mongodb+srv://simple-crud-user:RphGCi7nV8cgtWLQ@cluster0.pwuxhtf.mongodb.net/?appName=Cluster0