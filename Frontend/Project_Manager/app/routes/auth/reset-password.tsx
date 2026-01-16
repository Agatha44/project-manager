import React from "react";
import { resetPasswordSchema } from "@/lib/schema";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams } from "react-router";
import { useState } from "react";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import { FormField } from "@/components/ui/form";
import { FormItem } from "@/components/ui/form";
import { FormLabel } from "@/components/ui/form";
import { FormControl } from "@/components/ui/form";
import { FormMessage } from "@/components/ui/form";
import { Form } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { CheckCircle } from "lucide-react";
import { useResetPasswordMutation } from "@/hooks/use-auth";
import { toast } from "sonner";
type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>
const ResetPassword = () => {
    const [searchParams] = useSearchParams();
    const token = searchParams.get("token");
    const [isSuccess,setIsSuccess]= useState(false);
    const {mutate: resetPassword,isPending} = useResetPasswordMutation();
    const form = useForm<ResetPasswordFormData>({
        resolver: zodResolver(resetPasswordSchema),
        defaultValues:{
            newPassword:"",
            confirmPassword:"",
        },
    });
    const onSubmit = (values: ResetPasswordFormData) => {
        if(!token){
            toast.error("Invalid token");
            return;
        }
        resetPassword({...values, token: token as string}, {
            onSuccess: ()=>{
                setIsSuccess(true);
            },
            onError: (error:any) => {
                const errorMessage = error.response?.data?.message;
                toast.error(errorMessage);
                console.log(error);
            },
    });
};
    return <div className="flex flex-col items-center justify-center h-screen">
        <div className="w-full max-w-md space-y-6">
            <div className= "flex flex-col items-center justify-center space-y-6">
            <h1 className="text-2xl font-bold">
            ResetPassword</h1>
            <p className="text-muted-foreground">Enter your password below</p>
            </div>
            <Card>
                <CardHeader>
                   <Link to="/sign-in" className="flex items-center gap-2">
                   <ArrowLeft className="w-4 h-4"/>
                   <span>Back to sign in</span>
                   </Link>
                   
                </CardHeader>
                <CardContent>
              {
                isSuccess ? (
                    <div className="flex flex-col items-center justify-center space-y-6">
                    <CheckCircle className="w-10 h-10 text-green-500"/>
                    <h1 className="text-2xl font-bold">
                    Password reset successful</h1>
                    <p className="text-muted-foreground">Your password has been reset successfully</p>
                    </div>
                ):(
                    <Form {...form}>
                       <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                       <FormField
               name="newPassword" 
               control={form.control}
               render={({field}) => ( 
                <FormItem>
                    <FormLabel>New Password</FormLabel>
                    <FormControl>
                       <Input {...field} placeholder="Enter your email address to reset your password"/>
                    </FormControl>
                    <FormMessage />
                </FormItem>
                 )}
               />
                       <FormField
               name="confirmPassword" 
               control={form.control}
               render={({field}) => ( 
                <FormItem>
                    <FormLabel>New Password</FormLabel>
                    <FormControl>
                       <Input {...field} placeholder="Enter your email address to reset your password"/>
                    </FormControl>
                    <FormMessage />
                </FormItem>
                 )}
               />
               <Button type="submit" className="w-full" disabled={isPending}>
                {isPending ?(
                    <Loader2 className="w-4 h-4 animate-spin"/>
                ):(
                    "Reset Password"
                )

                }
               </Button>
                       </form>
                    </Form>
              )}
                </CardContent>
            </Card>
     
        </div>
      </div>
};

export default ResetPassword;