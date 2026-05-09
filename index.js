const express = require('express');
const app = express();
const cors = require('cors');
const port = process.env.PORT || 5000;
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');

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

        app.get('/users', async (req, res) => {
            const cursor = usersCollection.find();
            const result = await cursor.toArray();
            res.send(result);
        })

        app.get('/users/:id', async (req, res) => {
            const id = req.params.id;
            const query = {
                _id: new ObjectId(id)
            }
            const user = await usersCollection.findOne(query)
            // console.log('user id', id);
            res.send(user)
        })

        app.post('/users', async(req, res)=>{
            const newUser = req.body;
            const result = await usersCollection.insertOne(newUser);
            console.log('user to be inserted', newUser);
            res.send(result);
        })

        app.patch('/users/:id', async(req, res)=>{
            const id = req.params.id;
            const filter = {
                _id: new ObjectId(id)
            }

            const modifiedUser = req.body;

            const updatedDocument = {
                $set:{
                    name: modifiedUser.name,
                    email: modifiedUser.email,
                    role: modifiedUser.role
                }
            }

            const result = await usersCollection.updateOne(filter, updatedDocument);
            res.send(result);
        })

        app.delete('/users/:id', async (req, res) => {
            const id = req.params.id;
            const query = {
                _id: new ObjectId(id)
            }
            const result = await usersCollection.deleteOne(query);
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