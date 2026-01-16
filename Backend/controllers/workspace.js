import Workspace from "../models/workspace.js";
import Project from "../models/project.js";
const createWorkspace = async(req,res)=>{
    try{
 const {name,description,color} =req.body;
 const userId = req.user._id;
 const workspace =await Workspace.create({
    name,
    description,
    color,
    owner:req.user._id,
    members:[{user:req.user._id,role:"contributor",joinedAt: new Date(),}],
});
    res.status(201).json(workspace);
    }catch(error){
        console.log(error);
        res.status(500).json({
            message:"Internal server Error",
        })
    }
};
const getWorkspaces = async (req,res)=>{
    try{
   const workspaces = await Workspace.find({
    "members.user": req.user._id,
   }).sort({createdAt: -1}).lean();
   res.status(200).json(workspaces);
    }catch(error){
      console.error("Error in getWorkspaces:", error);
      res.status(500).json({
        message:"Internal server error",
        error: error.message
      })
    }
}
const getWorkspaceDetails = async (req,res) =>{
    try{
const {workspaceId} = req.params;
const workspace = await Workspace.findOne({_id:workspaceId,"members.user":req.user._id}).populate(
    "members.user","name email profilePicture"
);
if(!workspace){
    return res.status(400).json({
        message:"workspace not found",
    })
}
res.status(200).json(workspace);
    }catch(error){
        console.error("Error in getWorkspaceDetails:", error);
        res.status(500).json({
            message:"Internal server error",
            error: error.message
        })
    }
};
const getWorkspaceProjects = async (req,res) =>{
    try{
        const {workspaceId} = req.params;
        const workspace = await Workspace.findOne({_id:workspaceId,"members.user":req.user._id}).populate(
            "members.user","name email profilePicture"
        );
        if(!workspace){
            return res.status(400).json({
                message:"workspace not found",
            })
        }
        const projects = await Project.find({
            workspace:workspaceId,
            isArchieved:false,
           // "members.user": req.user._id,
        })
        .sort({createdAt:-1})
        .lean();
      res.status(200).json({projects,workspace});
        

    }catch(error){
        console.error("Error in getWorkspaceProjects:", error);
        res.status(500).json({
            message:"Internal server error",
            error: error.message
        })
    }
}
export {createWorkspace, getWorkspaces,getWorkspaceDetails,getWorkspaceProjects};