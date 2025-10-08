
import { NextResponse } from 'next/server';
import { headers } from 'next/headers';

/**
 * @file Rota de API para notificar uma alteração de senha.
 * @summary Recebe os dados, captura o IP do usuário e simula o envio de um e-mail de notificação.
 */

export async function POST(request: Request) {
  try {
    const { userName } = await request.json();
    const headersList = headers();
    
    // Captura o IP do usuário. 'x-forwarded-for' é comum em ambientes de produção com proxies.
    const ip = headersList.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'IP não encontrado';
    
    const now = new Date();
    const date = now.toLocaleDateString('pt-BR');
    const time = now.toLocaleTimeString('pt-BR');

    const emailSubject = `Notificação: Senha Redefinida para ${userName}`;
    const emailBody = `
      A senha do usuário "${userName}" foi redefinida com sucesso.
      
      Data: ${date}
      Hora: ${time}
      Endereço IP: ${ip}
    `;

    // ===================================================================================
    // LÓGICA DE ENVIO DE E-MAIL IRIA AQUI
    // ===================================================================================
    //
    // Utilize um serviço de e-mail transacional como Resend, SendGrid ou Amazon SES.
    // Exemplo com uma função hipotética 'sendEmail':
    //
    // await sendEmail({
    //   from: 'noreply@sua-agenda.com',
    //   to: 'ti.aziel@unimedpinda.com.br',
    //   subject: emailSubject,
    //   text: emailBody,
    // });
    //
    // ===================================================================================
    
    console.log("--- SIMULAÇÃO DE ENVIO DE E-MAIL ---");
    console.log("Para: ti.aziel@unimedpinda.com.br");
    console.log("Assunto:", emailSubject);
    console.log("Corpo:", emailBody);
    console.log("-------------------------------------");

    return NextResponse.json({ message: 'Notificação enviada com sucesso' }, { status: 200 });

  } catch (error) {
    console.error('Erro na API de notificação:', error);
    return NextResponse.json({ message: 'Ocorreu um erro no servidor ao tentar notificar' }, { status: 500 });
  }
}
