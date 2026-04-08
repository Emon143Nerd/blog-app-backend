import { NextFunction, Request, Response } from "express"
import { Prisma } from "../../generated/prisma/client";
import { error } from "node:console";

function errorHandler (
    err:any, 
    req:Request, 
    res:Response, 
    next:NextFunction
) {
    let statusCode = 500;
    let errorMessage =  "Internal server error, lol";
    let errorDetails = err;

    //* PrismaClientValidationError
    if(err instanceof Prisma.PrismaClientValidationError){
        statusCode = 400;
        errorMessage = "Missing field or incorrect field type";
    }

    //* PrismaClientKnownRequestError
    else if(err instanceof Prisma.PrismaClientKnownRequestError){
        if(err.code === "P2025"){
            statusCode = 400;
            errorMessage = "Operation failed because this query depends on fields that doesn't exist in db"
        }
        else if(err.code === "P2002"){
            statusCode=400;
            errorMessage ="Duplicate key error"
        }
        else if(err.code === "P2003"){
            statusCode= 400
            errorMessage = "Operation failed because this violates foreign key constraints"
        }
    }

    //*PrismaClientUnknownRequestError
    else if(err instanceof Prisma.PrismaClientUnknownRequestError){
        statusCode = 500,
        errorMessage = "Error occurred during query execution, unknown client request error"
    }

    //*PrismaClient initialization error
    else if(err instanceof Prisma.PrismaClientInitializationError){

        if(err.errorCode==="P1000"){
            statusCode= 401
            errorMessage=  "Authentication failed, check your credentials, check again"
        }
        else if(err.errorCode === "P001"){
            statusCode = 400
            errorMessage = "Cannot reach db server"
        }
    }


    res.status(statusCode)
    res.json(
    {
        message: errorMessage,
        error: errorDetails
    }
  )
}

export default errorHandler;
