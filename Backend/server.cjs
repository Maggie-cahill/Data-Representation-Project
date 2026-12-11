const express = require('express');
const app = express();
const port = 4000;

const cors = require('cors');
app.use(cors());
app.use(function( req, res, next) {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    next();
})

const bodyParser = require('body-parser');
app.use(bodyParser.urlencoded({ extended: true}));
app.use(bodyParser.json());

const mongoose = require('mongoose');
mongoose.connect('mongodb+srv://admin:admin@cluster0.g5uxkal.mongodb.net/check_list')
    .then(() => console.log('connected to MongoDB'))
    .catch((error) => console.log(error.message))

const taskSchema = new mongoose.Schema({
        title: String,
        category: String,
        deadline: Date,
        priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
        status: { type: String, enum: ['incomplete', 'complete'], default: 'incomplete' }
    },
    { 
        timestamps: true
    }
    );

const Task = mongoose.model('Task', taskSchema);


app.get('/api/taskList', async (req, res) => {
    const tasks = await Task.find({});
    res.json({tasks});
})

app.get('/api/taskList/:id', async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({message: 'Task not found'});
        }
        res.json({task})
    } catch (error) {
        res.status(400).json({message:error.mmessage});
    }
})

app.post('/api/taskList', async (req, res) => {
    console.log(req.body);

    try {
    const {title, category, deadline, priority, status} = req.body;

    const newTask = new Task ({title, category, deadline, priority, status});
    await newTask.save();

    res.status(201).json({message: 'Task created successfully', task: newTask});
    } catch (error){
        res.status(400).json({message: error.message})
    }
})

app.delete('/api/taskList/:id', async (req, res) => {
    try {
        await Task.findByIdAndDelete(req.params.id);
        res.sendStatus(204);
    } catch (error) {
        res.status(400).json({message: error.message});
    }
})

app.put('/api/taskList/:id', async (req, res) => {
    try {
        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { returnDocument: 'after', runValidators: true }
        );

        if (!updatedTask) {
            return res.status(404).json({message: 'Task not found'});
        }

        res.json({task: updatedTask});
    } catch (error) {
        res.status(400).json({message: error.message});
    }
});


app.use(express.static('public'));

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send("Something went wrong from the server end")
})

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
})