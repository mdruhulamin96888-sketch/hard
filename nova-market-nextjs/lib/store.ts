// Demo in-memory store. Replace with PostgreSQL/Prisma or another persistent database before deployment.
export type User = {email:string; passwordHash:string};
export const users = new Map<string,User>();
export const resetCodes = new Map<string,{code:string; expires:number}>();
