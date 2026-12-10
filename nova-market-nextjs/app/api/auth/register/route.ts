import {NextResponse} from "next/server";
import {users} from "@/lib/store";
import {hashPassword,createSession} from "@/lib/auth";
export async function POST(req:Request){
 const {email,password}=await req.json(); const key=String(email||"").trim().toLowerCase();
 if(!/^\S+@\S+\.\S+$/.test(key)||typeof password!=="string"||password.length<8) return NextResponse.json({error:"Enter a valid email and a password of at least 8 characters."},{status:400});
 if(users.has(key)) return NextResponse.json({error:"An account with this email already exists."},{status:409});
 users.set(key,{email:key,passwordHash:await hashPassword(password)}); await createSession(key);
 return NextResponse.json({ok:true});
}
