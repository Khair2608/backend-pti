
const Task = require('./model');

// GET - Fetch all records
const getAllTasks = async (req, res) => {
    try {
        const tasks = await Task.find().sort({ date: -1 });

        return res.status(200).json(tasks);

    } catch (err) {
        console.error('Fetch error:', err);
        return res.status(500).json({
            message: 'Failed to fetch PTI records.'
        });
    }
};


// POST - Create new record
const createNewTask = async (req, res) => {
    try {
        const { date, truckNum, driverName } = req.body;

        if (!date || !truckNum?.trim() || !driverName?.trim()) {
            return res.status(400).json({
                message: 'All fields are required.'
            });
        }

        const result = await Task.create({
            date,
            truckNum: truckNum.trim(),
            driverName: driverName.trim()
        });

        return res.status(201).json(result);

    } catch (err) {
        console.error('Create error:', err);
        return res.status(500).json({
            message: 'Failed to create PTI record.'
        });
    }
};


// PUT - Update existing record
const updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const { date, truckNum, driverName } = req.body;

        if (!date || !truckNum?.trim() || !driverName?.trim()) {
            return res.status(400).json({
                message: 'All fields are required.'
            });
        }

        const task = await Task.findByIdAndUpdate(
            id,
            {
                date,
                truckNum: truckNum.trim(),
                driverName: driverName.trim()
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                message: 'PTI record not found.'
            });
        }

        return res.status(200).json(task);

    } catch (err) {
        console.error('Update error:', err);
        return res.status(500).json({
            message: 'Failed to update PTI record.'
        });
    }
};


// DELETE - Remove record
const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;

        const task = await Task.findByIdAndDelete(id);

        if (!task) {
            return res.status(404).json({
                message: 'PTI record not found.'
            });
        }

        return res.status(200).json(task);

    } catch (err) {
        console.error('Delete error:', err);
        return res.status(500).json({
            message: 'Failed to delete PTI record.'
        });
    }
};


module.exports = [
    getAllTasks,
    createNewTask,
    updateTask,
    deleteTask
];
