// const Task = require('../models/Task');
// const { AppError } = require('../middleware/error.middleware');
// const { encrypt, decrypt } = require('../utils/encryption');

// const createTask = async (req, res, next) => {
//   try {
//     const { title, description, status } = req.body;

//     const task = await Task.create({
//       title,
//       description,
//       status,
//       user: req.userId
//     });

//     res.status(201).json({
//       status: 'success',
//       data: { task }
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// const getTasks = async (req, res, next) => {
//   try {
//     const { page = 1, limit = 10, status, search, sortBy = 'createdAt', sortOrder = 'desc' } = req.query;

//     const query = { user: req.userId };

//     if (status && ['pending', 'in-progress', 'completed'].includes(status)) {
//       query.status = status;
//     }

//     if (search) {
//       query.$or = [
//         { title: { $regex: search, $options: 'i' } },
//         { description: { $regex: search, $options: 'i' } }
//       ];
//     }

//     const sortOptions = {};
//     sortOptions[sortBy] = sortOrder === 'asc' ? 1 : -1;

//     const skip = (parseInt(page) - 1) * parseInt(limit);

//     const [tasks, total] = await Promise.all([
//       Task.find(query)
//         .sort(sortOptions)
//         .skip(skip)
//         .limit(parseInt(limit)),
//       Task.countDocuments(query)
//     ]);

//     const encryptedTasks = tasks.map(task => ({
//       ...task.toObject(),
//       title: encrypt(task.title),
//       description: encrypt(task.description)
//     }));

//     res.status(200).json({
//       status: 'success',
//       data: {
//         tasks: encryptedTasks,
//         pagination: {
//           total,
//           page: parseInt(page),
//           limit: parseInt(limit),
//           pages: Math.ceil(total / parseInt(limit))
//         }
//       }
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// const getTask = async (req, res, next) => {
//   try {
//     const task = await Task.findOne({ _id: req.params.id, user: req.userId });

//     if (!task) {
//       return res.status(404).json({
//         status: 'error',
//         message: 'Task not found'
//       });
//     }

//     const encryptedTask = {
//       ...task.toObject(),
//       title: encrypt(task.title),
//       description: encrypt(task.description)
//     };

//     res.status(200).json({
//       status: 'success',
//       data: { task: encryptedTask }
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// const updateTask = async (req, res, next) => {
//   try {
//     const { title, description, status } = req.body;

//     const task = await Task.findOneAndUpdate(
//       { _id: req.params.id, user: req.userId },
//       { title, description, status },
//       { new: true, runValidators: true }
//     );

//     if (!task) {
//       return res.status(404).json({
//         status: 'error',
//         message: 'Task not found'
//       });
//     }

//     res.status(200).json({
//       status: 'success',
//       data: { task }
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// const deleteTask = async (req, res, next) => {
//   try {
//     const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.userId });

//     if (!task) {
//       return res.status(404).json({
//         status: 'error',
//         message: 'Task not found'
//       });
//     }

//     res.status(200).json({
//       status: 'success',
//       message: 'Task deleted successfully'
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// module.exports = { createTask, getTasks, getTask, updateTask, deleteTask };




const Task = require('../models/Task');
const { AppError } = require('../middleware/error.middleware');

// Create Task
const createTask = async (req, res, next) => {
  try {
    const { title, description, status } = req.body;

    const task = await Task.create({
      title,
      description,
      status,
      user: req.userId
    });

    res.status(201).json({
      status: 'success',
      data: { task }
    });
  } catch (error) {
    next(error);
  }
};

// Get Tasks (with pagination, filter, search)
const getTasks = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, status, search, sortBy = 'createdAt', sortOrder = 'desc' } = req.query;

    const query = { user: req.userId };

    if (status && ['pending', 'in-progress', 'completed'].includes(status)) {
      query.status = status;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'asc' ? 1 : -1;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [tasks, total] = await Promise.all([
      Task.find(query)
        .sort(sortOptions)
        .skip(skip)
        .limit(parseInt(limit)),
      Task.countDocuments(query)
    ]);

    // ✅ Plain text response (no encryption)
    res.status(200).json({
      status: 'success',
      data: {
        tasks,
        pagination: {
          total,
          page: parseInt(page),
          limit: parseInt(limit),
          pages: Math.ceil(total / parseInt(limit))
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

// Get Single Task
const getTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.userId });

    if (!task) {
      return res.status(404).json({
        status: 'error',
        message: 'Task not found'
      });
    }

    // ✅ Plain text response (no encryption)
    res.status(200).json({
      status: 'success',
      data: { task }
    });
  } catch (error) {
    next(error);
  }
};

// Update Task
const updateTask = async (req, res, next) => {
  try {
    const { title, description, status } = req.body;

    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      { title, description, status },
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({
        status: 'error',
        message: 'Task not found'
      });
    }

    res.status(200).json({
      status: 'success',
      data: { task }
    });
  } catch (error) {
    next(error);
  }
};

// Delete Task
const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.userId });

    if (!task) {
      return res.status(404).json({
        status: 'error',
        message: 'Task not found'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Task deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { createTask, getTasks, getTask, updateTask, deleteTask };