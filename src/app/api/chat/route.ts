import { NextResponse } from 'next/server';


export async function POST(req: Request){
 try { 
      const response = await fetch(process.env.GEMINI_API_KEY||"",req);
      const data = await response.json();

      if (!response.ok) throw new Error(data.error?.message || "Something went wrong");

      const apiResponse = data.candidates[0].content.parts[0].text.trim();
    //   updataResponse(apiResponse);
      return NextResponse.json({message:apiResponse})
    } catch (error) {
      console.error(error);
      console.log("Error")
      return NextResponse.json({ error: 'Error fetching from GEMINI' }, { status: 500 });
    }

    
}