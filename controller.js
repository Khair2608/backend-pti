const Task = require('./model');

const getAllTasks = async (req, res) => {
    let tasks;
    try {
        tasks = await Task.find();
    } catch (err) {
        console.error(err);
    }
    if (!tasks?.length) return res.status(204).json({ "message": "No tasks found." });
    res.json(tasks);
}
const createNewTask = async (req, res) => {
    const {id, date, truckNum, driverName} = req.body;
    if (
        !id || !date || !truckNum || !driverName
    ) return res.status(400).json({ "message": "There's no content to post." });
    try {
        const result = await Task.create({
            id,
            date,
            truckNum,
            driverName
        });
        res.status(201).json(result);
    } catch (err) {
        console.error(err);
    }
}
const updateTask = async (req, res) => {
    try {
        const id = req.body?.id;
        const { date, truckNum, driverName } = req.body?.task;
        if (!id) return res.status(400).json({ "message": "Invalid or missing ID parameter." });
        const task = await Task.findByIdAndUpdate(id,
            {
                date: date,
                truckNum: truckNum,
                driverName: driverName
            },
            {
                new:true,
                runValidators:true
            });
        if (!task) return res.status(404).json({ "message": `No task matches ID ${id}.` });
        res.json(task);
    } catch (err) {
        console.error(err);
        return res.sendStatus(500);
    }
}
const deleteTask = async (req, res) => {
    try{
        const id = req.body?.id;
        if(!id) return res.status(400).json({ "message": "Invalid or missing ID parameter." });
        const task = await Task.findByIdAndDelete(id, {
            new:true,
            runValidators:true
        });
        if(!task) return res.status(404).json({ "message": `No task matches ID ${id}.` });
        res.json(task);
    }catch(err){
        console.error(err);
        return res.sendStatus(500);
    }
}

const CRUD = [getAllTasks, createNewTask, updateTask, deleteTask];

module.exports = CRUD;