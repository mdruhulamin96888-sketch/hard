import {NextResponse} from "next/server";
import {resetCodes,users} from "@/lib/store";
import {hashPassword} from "@/lib/auth";
export async function POST(req:Request){
 const {email,code,password}=await req.json(); const key=String(email||"").trim().toLowerCase(); const entry=resetCodes.get(key);
 if(!entry||entry.expires<Date.now()||entry.code!==String(code)||typeof password!=="string"||password.length<8) return NextResponse.json({error:"Invalid or expired code, or password too short."},{status:400});
 const existing=users.get(key);
 if(existing) users.set(key,{...existing,passwordHash:await hashPassword(password)});
 else if(key===(process.env.ADMIN_EMAIL||"").toLowerCase()) users.set(key,{email:key,passwordHash:await hashPassword(password)});
 else return NextResponse.json({error:"Account not found."},{status:404});
 resetCodes.delete(key); return NextResponse.json({ok:true});
}
