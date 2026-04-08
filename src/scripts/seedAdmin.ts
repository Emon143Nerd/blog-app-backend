import { prisma } from "../lib/prisma"
import { UserRole } from "../middlewares/auth"

async function seedAdmin(){
    try{
        console.log("---------seeding started------------")
        const adminData = {
            name: "Admin",
            email: "admin@admin.com",
            role: UserRole.ADMIN,
            password: "admin1234",
        }
        console.log("------checking admin existing or not ---------")
        //* if user already exist in db
        const existingUser = await prisma.user.findUnique({
            where:{
                email: adminData.email
            }
        })

        if(existingUser){
            throw new Error("User already exists")
        }

        const signUpAdmin = await fetch("http://localhost:3000/api/auth/sign-up/email",{
            method: "POST",
            headers:{
                "Content-Type" :"application/json",
                 "Origin": "http://localhost:4000"
            },
            body:JSON.stringify(adminData)
        })

        if(signUpAdmin.ok){
            console.log("-------admin created ------------")
            await prisma.user.update({
                where:{
                    email: adminData.email
                },
                data:{
                    emailVerified:true
                }
            })
                    console.log(" -----email verification status -------")
        }

        console.log("success")
    }catch(error){
        console.log(error)
    }
}

seedAdmin()