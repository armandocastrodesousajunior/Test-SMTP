require('dotenv').config();
const nodemailer = require('nodemailer');

async function testSmtp() {
  console.log('Iniciando teste de conexão SMTP...');

  // Configuração do transportador usando os dados do .env
  let transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT),
    secure: false, // true para porta 465, false para outras portas.
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  try {
    // 1. Verifica a configuração de conexão
    console.log('Verificando a conexão com o servidor...');
    let verify = await transporter.verify();
    console.log('✅ Sucesso! O servidor está pronto para enviar mensagens.');

    // 2. Tentar enviar um email de teste
    console.log('\nTentando enviar um email de teste...');
    let info = await transporter.sendMail({
      from: process.env.SMTP_SENDER, 
      to: process.env.SMTP_DESTINATION, // Destinatário do email de teste
      subject: "Teste de SMTP via Node.js ✔",
      text: "Se você recebeu este email, a configuração do SMTP está funcionando perfeitamente!",
      html: "<b>Se você recebeu este email, a configuração do SMTP está funcionando perfeitamente!</b>",
    });

    console.log("✅ Mensagem enviada com sucesso! ID da mensagem: %s", info.messageId);
  } catch (error) {
    console.error('❌ Erro ao conectar ou enviar email:');
    console.error(error);
  }
}

testSmtp();
