import mongoose from "mongoose";
import Workspace from "../models/workspace.js";
import Project from "../models/project.js";

const createProject = async(req,res) => {
    try{
        const {workspaceId} = req.params;
        const {title, description, status, startDate, dueDate, tags, members}=req.body;
        const workspace = await Workspace.findById(workspaceId);
        if(!workspace){
            return res.status(404).json({
                message:"workspace not found"
            });
        }
        const isMember = workspace.members.some((member) => member.user.toString()===req.user._id.toString());
        if(!isMember){
            return res.status(403).json({
                message:"You are not a member of this workspace",
            });
        }
        const tagArray = tags ? tags.split(",").map(tag => tag.trim()).filter(tag => tag.length > 0) : [];
        const membersArray = members && Array.isArray(members) ? members.map(member => {
            const role = member.role || "contributor";
            // Ensure role is valid
            const validRoles = ["manager", "contributor", "viewer"];
            const finalRole = validRoles.includes(role) ? role :"contributor";
            return {
                user: new mongoose.Types.ObjectId(member.user),
                role: finalRole
            };
        }) : [];
        
        // Validate and convert dates
        const startDateObj = startDate ? (isNaN(new Date(startDate).getTime()) ? undefined : new Date(startDate)) : undefined;
        const dueDateObj = dueDate ? (isNaN(new Date(dueDate).getTime()) ? undefined : new Date(dueDate)) : undefined;
        
        const newProject = await Project.create({
            title,
            description,
            status,
            startDate: startDateObj,
            dueDate: dueDateObj,
            tags: tagArray,
            workspace:workspaceId,
            members,
            createdBy:req.user._id,
        });
         workspace.projects.push(newProject._id);
        try {
            await workspace.save();
        } catch (saveError) {
            console.error("Error saving workspace:", saveError);
            // If workspace save fails, we still return the project since it was created successfully
            // The project reference can be added later if needed
        }
        return res.status(201).json(newProject);
    }catch(error){
        console.error("Error in createProject:", error);
        console.error("Error details:", {
            name: error.name,
            message: error.message,
            stack: error.stack,
            errors: error.errors
        });
        return res.status(500).json({
            message:"Internal server error",
            error: error.message,
            details: process.env.NODE_ENV === 'development' ? error.stack : undefined
        });
    }
};
export {createProject};