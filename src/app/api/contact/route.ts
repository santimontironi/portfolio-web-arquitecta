import { NextResponse } from "next/server";
import transporter from "@/config/nodemailer.config";
import type { ContactFormData } from "@/types";

export async function POST(req: Request) {
  try {
    const { name, lastName, email, phone, message } = (await req.json()) as ContactFormData;

    if (!name || !lastName || !email || !phone || !message) {
      return NextResponse.json(
        { error: "Faltan campos obligatorios." },
        { status: 400 }
      );
    }

    await transporter.sendMail({
      from: `"${name} ${lastName}" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject: `Nuevo mensaje de contacto de ${name} ${lastName}`,
      text: `Nombre: ${name} ${lastName}\nEmail: ${email}\nTeléfono: ${phone}\n\nConsulta:\n${message}`,
      html: `
        <h2>Nuevo mensaje desde el portfolio</h2>
        <p><strong>Nombre:</strong> ${name} ${lastName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Teléfono:</strong> ${phone}</p>
        <p><strong>Consulta:</strong></p>
        <p>${message}</p>
      `,
    });

    return NextResponse.json(
      { message: "Mensaje enviado correctamente." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error al enviar el correo:", error);
    return NextResponse.json(
      { error: "No se pudo enviar el mensaje." },
      { status: 500 }
    );
  }
}
