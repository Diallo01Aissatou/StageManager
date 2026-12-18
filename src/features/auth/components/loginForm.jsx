import { useForm } from "react-hook-form"
import {zodResolver} from '@hookform/resolvers/zod'
import { loginSchema } from "../schemas/loginSchemas"
import { Button, Input } from "../../../design-system"
import { FiMail, FiLock, FiEyeOff, FiEye } from "react-icons/fi";
import { Login_Default_Values } from "../constants/auth.constants"
import { useLogin } from "../hooks/useLogin"
// import { toast } from "react-toastify"
import { useState } from "react";

export default function LoginForm() {

    const [password, setPassword]=useState(false)
    const {
        register,
        handleSubmit,
        formState: {errors}  
    }
    =useForm({
        resolver:zodResolver(loginSchema),
        defaultValues: Login_Default_Values
    })
    const loginMutation= useLogin()
    // console.log("Etat du chargement:", loginMutation.isPending);
    
    const datas=(data)=>{
        // toast.success("tesr de notification réussi !")
         loginMutation.mutate(data);
    }
    
  return (
    <form onSubmit={handleSubmit(datas)} noValidate className="space-y-4">
        <Input 
        label="*Adresse email"
        type="email"
        icon={FiMail}
        placeholder="Entrer votre adresse email"
        error={errors.email?.message}
        {...register("email")}
        />

        <Input 
        label="*Mot de passe"
        type={password  ? "text": "password"}
         icon={FiLock}
        placeholder="Entrer votre mot de passe"
        rightIcon={password ? <FiEye size={16}/> :<FiEyeOff size={16}/> }
       onRightIconClick={()=> setPassword(!password)}
        error={errors.password?.message}
        {...register("password")}
        />

        <Button  type="submit" className="font-serif flex justify-center items-center w-full"
        isloading={loginMutation.isPending}
        disabled={loginMutation.isPending}
        > Se connecter</Button>
    </form>
  )
}
