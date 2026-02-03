import { CustomError } from "./custom-error";

export class RequestValidationError extends CustomError {
    statusCode = 400;

    constructor(public errors: any[]){
        super('invalid request');
    }
    generateErrors(){
        return this.errors.map(error=>{
            return { message: error.msg , field: error.param }
        })
    }
}