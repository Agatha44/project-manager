import { useAuth } from "@/Provider/auth-context";
import { Button } from "@/components/ui/button";
import { Loader } from "@/components/loader";
import { Outlet, Navigate } from "react-router";
import { Header } from "@/components/Layout/Header";
import { useState, useEffect } from "react";
import type { Workspace } from "@/types";
import { SidebarComponent } from "@/components/Layout/sidebar-component";
import { CreateWorkspace } from "@/components/Workspace/create-workspace";
import { fetchData } from "@/lib/fetch-utilis";
export const clientLoader = async () =>{
    try{
        const [workspaces] = await Promise.all([fetchData("/workspaces")]);
        return{workspaces};
    }catch(error){
        console.log(error);
    }
    
}
const DashboardLayout = () => {
    const { isAuthenticated,isLoading}= useAuth();
    
    const [isCreatingWorkspace,setIsCreatingWorkspace] = useState(false);
    const [currentWorkspace,setcurrentWorkspace] = useState<Workspace | null>(null);
    
  
    
 if(isLoading){
    return <Loader />;
 }
 if(!isAuthenticated){
    return <Navigate to ="/sign-in" />;
 }
 const handleWorkspaceSelected = (workspace: Workspace) => {
    setcurrentWorkspace(workspace);
 }
 return (<div 
 className="flex h-screen w-full">
    {/*Sidebar Component */}
    <SidebarComponent currentWorkspace={currentWorkspace}/>
    <div className="flex flex-1 flex-col h-full">
        {/*Header */}
        <Header
        onWorkspaceSelected={handleWorkspaceSelected}
        selectedWorkspace={currentWorkspace}
        onCreateWorkspace={()=>setIsCreatingWorkspace(true)}
        />
        <main className="flex flex-1 h-full w-full">
            <div className="mx-auto container px-2 sm:px-6 lg:px-8 py-0 md:py-8 w-full h-full">
            <Outlet/>
            </div>
            
        </main>
    </div>
    <CreateWorkspace
    isCreatingWorkspace={isCreatingWorkspace}
    setIsCreatingWorkspace={setIsCreatingWorkspace}
    />
 </div>
 )
};

export default DashboardLayout;