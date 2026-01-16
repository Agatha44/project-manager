import { Avatar,AvatarImage,AvatarFallback } from "@/components/ui/avatar";

export const WorkspaceAvatar=({
    color,
    name,

}:{
    color:string;
    name:string;
})=>{
    return (
        <div className="w-6 h-6 rounded flex items-center justify-center"
            style={{
                backgroundColor:color,
            }}>
                <p className="text-xs font-medium text-white"></p>
        </div>
    )
}