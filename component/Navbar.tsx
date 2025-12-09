"use client";
import {checkUser} from "@/lib/checkUser";



export default function Navbar({ user }: { user?: { name?: string } }) {
  
  return <div>Navbar - {user?.name}</div>
}