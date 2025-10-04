const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const serverless = require('serverless-http');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

//server health
app.get('/api/health', (req, res) => {
    res.status(200).json({msg: 'api is healthy'});
});

//connect to mongoDB

mongoose.set('strictQuery', true);
mongoose.connect(process.env.MONGODB_URI,{
    useNewUrlParser : true,
    useUnifiedTopology : true,
}).then(() => {
    console.log("Connected to MongoDB");
}).catch((err) => {
    console.log("Error connecting to MongoDB", err)
})

//SERVER FOR VERCEL
module.exports = serverless(app);

if(require.main === module) {
    const PORT = process.env.port || 4590;
     app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}