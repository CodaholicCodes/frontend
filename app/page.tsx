"use client"

import { useContext, useRef,useState ,useEffect} from "react";
import Menu from "../components/Menu"
import { useMenu } from "@/context/MenuContext";
import { useRouter } from "next/navigation";
export default function Home() {
  const expressionRef = useRef<HTMLInputElement>(null);
  const {opType,subtype} = useMenu();
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push('/login');
      alert("Please login first !!");
    }
  }, []);


  const handleCalculate = async () => {
    const token = localStorage.getItem('token');
    let response = await fetch(`http://[::1]:3002/solve/${opType}`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        "equation": expressionRef.current?.value.toString(),
        "subtype" : subtype
      })
    });
    const data = await response.json();
    setResult(data.result);
 
  }
  return (
    <div className="mt-10 ml-10 p-2">
      <h1 className="text-2xl text-blue-600 font-semibold font-serif underline">Solve Algebraic Expressions Instantly</h1>
       <p className="text-xl/relaxed font-san italic mt-4  ">Enter any mathematical or algeabric expression and get the result instantly</p>
      <input type="text" name="expression" id="exp" className="block p-2.5 w-[500px] text-xl text-black bg-gray-50 rounded-lg border border-blue-600 focus:ring-blue-500 focus:border-blue-500" placeholder="Enter the expression..." ref={expressionRef}></input>
      
     <Menu />
     <button type="submit" onClick={handleCalculate}className="bg-blue-500 text-white px-4 py-2 rounded border-none font-semibold m-2 right-50">Calculate</button>
      <div className="font-semibold font-mono text-xl text-gray-700">
        
        {result && (
          <p> Result : { result}</p>
        )}
       </div>
    </div>
  );
}
