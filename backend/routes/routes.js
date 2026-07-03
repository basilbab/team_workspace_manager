const express=require('express');
const { UserSignin, UserSignup } = require('../controller/user_controller');
const { authMiddleware } = require('../middleware/auth_middleware');
const { AddWorkspace, GetWorkspace, DeleteWorkSpace } = require('../controller/workspace_controller');
const { AddTask, GetTasks, ChangeTaskStatus, DeleteTask } = require('../controller/task_controller');
const workRouter=express.Router()
workRouter.post('/signup', UserSignup )
workRouter.post('/signin',UserSignin)
workRouter.post('/workspace',authMiddleware,AddWorkspace)
workRouter.get('/workspace',authMiddleware,GetWorkspace)
workRouter.post('/task',authMiddleware,AddTask)
workRouter.delete('/workspace/:workspaceId',authMiddleware, DeleteWorkSpace)
workRouter.get('/task',authMiddleware,GetTasks)
workRouter.patch('/task/:taskId',authMiddleware,ChangeTaskStatus)
workRouter.delete('/task/:taskId',authMiddleware,DeleteTask)
module.exports = workRouter;