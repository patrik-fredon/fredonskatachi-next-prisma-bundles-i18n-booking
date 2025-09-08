import { NextResponse } from "next/server";
import { CompanyQuoteFormData } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const data: CompanyQuoteFormData = await request.json();
    
    // Validate required fields
    const requiredFields: (keyof CompanyQuoteFormData)[] = [
      "companyName",
      "contactPerson",
      "email",
      "phone",
      "propertyType",
      "squareFootage"
    ];
    
    for (const field of requiredFields) {
      if (!data[field]) {
        return NextResponse.json({ 
          success: false, 
          message: `Missing required field: ${field}` 
        }, { status: 400 });
      }
    }
    
    // In a real application, you would:
    // 1. Save to your database via Prisma
    // 2. Send an email notification
    // 3. Integrate with your CRM system
    
    console.log("Company quote request received:", data);
    
    // Simulate API processing delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return NextResponse.json({ 
      success: true, 
      message: "Thank you for your request! A cleaning specialist will contact you within 24 hours with your personalized quote." 
    });
  } catch (error) {
    console.error("Error processing company quote request:", error);
    return NextResponse.json({ 
      success: false, 
      message: "There was an error processing your request. Please try again." 
    }, { status: 500 });
  }
}