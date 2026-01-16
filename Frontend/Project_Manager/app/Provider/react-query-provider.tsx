import {QueryClient,QueryClientProvider } from "@tanstack/react-query";
import React from "react";
import {Toaster} from "sonner";
import { AuthProvider } from "./auth-context";
export const queryClient = new QueryClient();

const ReactQueryProvider = ({ children} : { children: React.ReactNode }) =>{
    return(
        <AuthProvider>
 <QueryClientProvider client={queryClient}>
            {children}
            <Toaster position="top-center" richColors/>
            </QueryClientProvider>
        </AuthProvider>
       
    );
};

export default ReactQueryProvider;