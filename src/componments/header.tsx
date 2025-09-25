"use client"
import React from "react";
import Link from "next/link"; 
import { usePathname } from "next/navigation";
const linkData = [
    {name:"Performance",href:"/performance"},
    {name:"Reliability",href:"/reliability"},
    {name:"Scale",href:"/scale"}
]

const assessName = ['/','/performance','/reliability','/scale']
export default function Header() {


    const path = usePathname()
    console.log(path)
    // if(!assessName.includes(path)){
    //     return null
    // }
    return (
        <div className="absolute w-full z-10">
            <div className="flex text-white mx-auto container p-8 justify-between item-center" >
                <Link className="text-3xl font-bold" href="/">Home</Link>
                <div className="space-x-4 font-bold" >
                    {
                       linkData.map((link) => (
                        <Link
                            key={link.name}
                            className = {path === link.href ? 'text-purple-500':''}
                            href = {link.href}
                        >
                            {link.name}
                        </Link>
                       )) 
                    }
                </div>
            </div>
        </div>
    );
}