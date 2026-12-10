import {NextResponse} from "next/server";
import {resetCodes,users} from "@/lib/store";
import {randomInt} from "crypto";
export async function POST(req:Request){
 const {email}=await req.json(); const key=String(email||"").trim().toLowerCase();
 // Avoid revealing whether an account exists.
 if(users.has(key) || (key===(process.env.ADMIN_EMAIL||"").toLowerCase() && process.env.ADMIN_PASSWORD_HASH)){
  const code=String(randomInt(100000,999999)); resetCodes.set(key,{code,expires:Date.now()+10*60*1000});
  // Development fallback. Configure an SMTP provider for real delivery.
  console.info(`[PASSWORD RESET] ${key}: ${code} (expires in 10 minutes)`);
 }
 return NextResponse.json({ok:true,message:"If the account exists, a verification code has been issued. Check your registered email."});
}
