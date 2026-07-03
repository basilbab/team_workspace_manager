const { pool } = require("../src/db");
const { requiredAddWorkspaceBody } = require("../types/types");


async function AddWorkspace(req,res)
{
    
   
    const parsedDataWithSuccess= requiredAddWorkspaceBody.safeParse(req.body)
    if(!parsedDataWithSuccess.success)
    {
        return res.json({
            message: "Message incorrect format",
            error: parsedDataWithSuccess.error.issues.map(e => e.message)
        })
    }
    const query1 = `INSERT INTO workspaces (name, user_id)
    VALUES ('${parsedDataWithSuccess.data.name}', '${ req.userId}')`
    const response = await pool.query(query1)
    res.status(200).json({
        success: true,
        data: "Workspace added successfully!"
    })

}

async function GetWorkspace(req,res)
{
    
    
    const query1 = `SELECT * FROM workspaces WHERE user_id='${req.userId}'`
    const response = await pool.query(query1)
    res.status(200).json({
        success: true,
        data: response.rows
    })

}
async function DeleteWorkSpace(req,res)
{
    const workspaceId=parseInt(req.params.workspaceId ) 
    
    const query1 = `DELETE FROM tasks WHERE workspace_id='${workspaceId}'`
    const response1 = await pool.query(query1)
    const query2 = `DELETE FROM workspaces WHERE id='${workspaceId}'`
    const response2 = await pool.query(query2)
     res.status(200).json({
        success: true,
        data: 'All tasks deleted'
    })
}

module.exports = {
    AddWorkspace,
    GetWorkspace,
    DeleteWorkSpace
};