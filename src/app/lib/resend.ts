"use server";
import { Resend } from "resend";
const resend = new Resend(process.env.RESEND_API_KEY);
export const sendEmail = async (name: string, email: string, message: string) => {
    try {
        const data = await resend.emails.send({
            to: "mahadusman2008@gmail.com",  // Your emai
            from: "onboarding@resend.dev",   // Must be a verified domain with Resend
            replyTo: email,                 // This will make replies go to the user
            subject: `New message from ${name}`,
            html: `
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Message:</strong> ${message}</p>
            `
        });
        console.log(data)
        return { success: true };
        
    } catch (error) {
        console.error("Error sending email:", error);
        return { success: false, error: "Failed to send message" };
    }
}