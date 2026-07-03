const { pool } = require("../src/db");
const { requiredAddTaskBody } = require("../types/types");
async function AddTask(req, res) {
    const parsedDataWithSuccess = requiredAddTaskBody.safeParse(req.body)
    if (!parsedDataWithSuccess.success) {
        return res.json({
            message: "Message incorrect format",
            error: parsedDataWithSuccess.error.issues.map(e => e.message)
        })
    }
    let workspaceId = req.headers.workspaceid
    let completed = 'false'
    const query1 = `INSERT INTO tasks (title, description,completed,workspace_id)
    VALUES ('${parsedDataWithSuccess.data.title}', '${parsedDataWithSuccess.data.description}', '${completed}','${workspaceId}')`
    const response = await pool.query(query1)
    res.status(200).json({
        success: true,
        data: "Task added successfully!"
    })



}
async function GetTasks(req, res) {
    const parsedDataWithSuccess = requiredAddTaskBody.safeParse(req.body)
    if (!parsedDataWithSuccess.success) {
        return res.json({
            message: "Message incorrect format",
            error: parsedDataWithSuccess.error.issues.map(e => e.message)
        })
    }
    let workspaceId = req.headers.workspaceid
    let completed = 'false'
    const query1 = `INSERT INTO tasks (title, description,completed,workspace_id)
    VALUES ('${parsedDataWithSuccess.data.title}', '${parsedDataWithSuccess.data.description}', '${completed}','${workspaceId}')`
    const response = await pool.query(query1)
    res.status(200).json({
        success: true,
        data: "Task added successfully!"
    })



}
async function GetTasks(req, res) {
    let workspaceId = req.headers.workspaceid

    const query1 = `SELECT * FROM tasks where workspace_id='${workspaceId}'`
    const response = await pool.query(query1)
    res.status(200).json({
        success: true,
        data: response.rows
    })



}
async function ChangeTaskStatus(req, res) {
    let userId = req.userId
    let taskId = req.params.taskId
    let workspaceId=req.headers.workspaceid
    const query1 = `SELECT completed from tasks where id='${taskId}' AND workspace_id='${workspaceId}'`
    const response1 = await pool.query(query1)
    let completed = response1.rows[0].completed ? false : true;
    const query2 = `UPDATE tasks SET completed='${completed}' where id='${taskId}' AND workspace_id='${workspaceId}'`
    const response2 = await pool.query(query2)
    if (response2.rowCount === 0) {
        return res.status(404).json({
            success: false,
            message: "You are no authorized to update this task"
        });
    }

    res.json({
        success: true,
        message: "Task updated successfully"
    });



}
async function DeleteTask(req, res) {
    let userId = req.userId
    let taskId = req.params.taskId
    let workspaceId=req.headers.workspaceid
    const query2 = `DELETE FROM tasks where id='${taskId}' AND workspace_id='${workspaceId}'`
    const response2 = await pool.query(query2)
    if (response2.rowCount === 0) {
        return res.status(404).json({
            success: false,
            message: "You are no authorized to update this task"
        });
    }

    res.json({
        success: true,
        message: "Task Deleted successfully"
    });



}
module.exports = {
    AddTask,
    GetTasks,
    ChangeTaskStatus,
    DeleteTask
}