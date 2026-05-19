# Test-SMTP

Este é um projeto simples em Node.js para testar a conexão e o envio de e-mails via SMTP utilizando a biblioteca `nodemailer`.

## Pré-requisitos

- [Node.js](https://nodejs.org/) instalado em sua máquina.

## Instalação

1. Clone o repositório (ou baixe os arquivos):
   ```bash
   git clone https://github.com/armandocastrodesousajunior/Test-SMTP.git
   ```
2. Acesse a pasta do projeto:
   ```bash
   cd Test-SMTP
   ```
3. Instale as dependências:
   ```bash
   npm install
   ```

## Configuração

1. Crie um arquivo chamado `.env` na raiz do projeto. Você pode usar o `.env.example` como base:
   ```bash
   cp .env.example .env
   ```
   *(No Windows, basta copiar o arquivo `.env.example` e renomear a cópia para `.env`)*

2. Abra o arquivo `.env` e preencha com as configurações reais do seu servidor SMTP:

   ```env
   # Endereço do servidor SMTP (ex: smtp.gmail.com, smtpi.kinghost.net)
   SMTP_HOST=smtp.exemplo.com
   
   # Porta do servidor SMTP (geralmente 587 ou 465)
   SMTP_PORT=587
   
   # Seu e-mail de autenticação
   SMTP_USER=usuario@exemplo.com
   
   # Sua senha do e-mail
   SMTP_PASS=sua_senha_aqui
   
   # Nome e e-mail do remetente (como vai aparecer para quem receber)
   SMTP_SENDER="Nome <usuario@exemplo.com>"
   
   # O e-mail de destino para o qual o teste será enviado
   SMTP_DESTINATION=destino@exemplo.com
   ```

## Como Usar

Com as dependências instaladas e o `.env` configurado, basta executar o script no terminal:

```bash
node test-smtp.js
```

O script irá:
1. Tentar conectar ao servidor SMTP e validar suas credenciais.
2. Tentar enviar um e-mail de teste para o endereço configurado na variável `SMTP_DESTINATION`.

Os logs no terminal mostrarão passo a passo se a conexão foi bem-sucedida ou se houve algum erro.
