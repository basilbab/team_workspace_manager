const { z } = require('zod');

const requiredSigninBody = z.object({
    username: z.string()
        .min(1)
        .max(100),

    password: z.string()
        .min(1)
        .max(100)
});

const requiredAddWorkspaceBody = z.object({
    name: z.string()
        .min(1)
        .max(100),

   
});
const requiredAddTaskBody = z.object({
    title: z.string()
        .min(1)
        .max(100),
    description: z.string()
        .min(1)
        .max(100),

   
});

module.exports = {
    requiredSigninBody,
    requiredAddWorkspaceBody,
    requiredAddTaskBody
};