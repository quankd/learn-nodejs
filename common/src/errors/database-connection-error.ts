import{ CustomError } from './custom-error'

export class databaseConnectionError extends CustomError {
    statusCode = 500;

    constructor(){
        super('Error connecting to database')
    }

    generateErrors() {
        return [{message: 'db connection error'}]
    }
}