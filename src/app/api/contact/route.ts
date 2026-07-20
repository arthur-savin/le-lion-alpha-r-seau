import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  phone?: string;
  email?: string;
  needType?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const { name, phone, email, needType, message } = body;

    if (!name?.trim() || !phone?.trim() || !email?.trim() || !needType?.trim() || !message?.trim()) {
      return NextResponse.json(
        { error: "Tous les champs obligatoires doivent être remplis." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Adresse email invalide." },
        { status: 400 }
      );
    }

    // Prêt à brancher sur un service d'envoi (Resend, Nodemailer, etc.)
    // Variables d'environnement suggérées : CONTACT_EMAIL, RESEND_API_KEY
    console.log("[Contact LAR]", {
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      needType: needType.trim(),
      message: message.trim(),
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      message: "Demande reçue. Nous vous recontacterons rapidement.",
    });
  } catch {
    return NextResponse.json(
      { error: "Erreur serveur lors du traitement de la demande." },
      { status: 500 }
    );
  }
}
