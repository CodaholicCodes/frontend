
"use client"

import Link from 'next/link';
import { FaMaxcdn } from "react-icons/fa";
import { FaHome } from "react-icons/fa";
import { TiDocumentText } from "react-icons/ti";
import { RxInfoCircled } from "react-icons/rx";
import { GrLogin } from "react-icons/gr";
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
const NavBar = () => {
  const [token, setToken] = useState<string | null>("");
  const pathname = usePathname();
  useEffect(() => {
    setToken(localStorage.getItem("token"));
  }, [pathname]);
  const router = useRouter();
  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push('/login');
    setToken(null);
  }
  return (
    <div className='bg-white shadow-2xs font-sans font-bold text-gray-700 px-2 py-4 '>
      <nav className='flex items-center justify-between'>
        <div className='flex items-center justify-center gap-5 '>
             <Link href="/" className='inline text-2xl'><FaMaxcdn/></Link> 
             <Link href="/" className=''><FaHome className='inline m-1' />Home</Link> 
             <Link href=""><TiDocumentText className='inline m-1' />Docs</Link> 
          <Link href="/about"><RxInfoCircled className='inline m-1' />About</Link> 
        </div>
        <div>
          {!token && (
            <Link href="/login" className='float-right'><GrLogin className='inline m-1' />Login</Link>
          )
          }
           {token && (
            <button className='float-right' onClick={handleLogout}><GrLogin className='inline m-1'  />Logout</button>
          )
          }
    </div>
        
      </nav>
           
    </div>
  )
}

export default NavBar
