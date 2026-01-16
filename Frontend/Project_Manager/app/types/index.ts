export interface User {
    _id:string;
    email: string;
    name: string;
    createdAt: Date;
    isEmailVerified: boolean;
    updatedAt: Date;
    profilePicture?: string;
}
export interface Workspace{
    _id: string;
    name: string;
    description?:string;
    owner: User | string;
    color:string;
    members:{
        user: User;
        role:  "manager"| "contributor" | "viewer";
        joinedAt: Date;
    }[];
    createdAt: Date;
    updatedAt: Date;
}
export enum ProjectStatus {
    PLANNING = "Planning",
    IN_PROGRESS = "In Progress",
    COMPLETED = "Completed",
    ON_HOLD = "On Hold",
    CANCELLED = "Cancelled",
}
export interface Project{
    _id: string;
    title: string;
    description?:string;
    status: ProjectStatus;
    workspace:Workspace;
    startDate: Date;
    dueDate:Date;
    progress:number;
    tasks:Task[];
    members:{
        user: User;
        role:"manager"|"contributor" |"viewer";
    }[];
    createdAt: Date;
    updatedAt: Date;
    isArchieved:boolean;
}
export type TaskStatus = "To Do" | "In Progress" | "Done";
export type TaskPriority = "Low" | "Medium" | "High";
export interface SubTask{
    _id: string;
    title: string;
    description?:string;
    status: TaskStatus;
    task: Task;
    createdAt: Date;
    updatedAt: Date;
}
export interface Attachment{
    _id: string;
    filename: string;
    fileUrl: string;
    fileType: string;
    fileSize: number;
    createdAt: Date;
    uploadedAt: Date;
    uploadedBy: string;
}
export interface Task{
    _id: string;
    title: string;
    description?:string;
    status: TaskStatus;
    project: Project;
    createdAt: Date;
    updatedAt: Date;
    isArchieved:boolean;
    dueDate:Date;
    priority:TaskPriority;
    assignee:User | string;
    createdBy:User | string;
    assignees:User[];
    subTasks?:SubTask[];
    watchers?:User[];
    attachments?:Attachment[];
}
export interface MembersProps{
    _id:string;
    user:User;
    role:"manager"|"contributor"|"viewer";
    joinedAt:Date;

}