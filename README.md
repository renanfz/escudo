# ESCUDO — Protótipo de segurança digital

## Como executar
1. Extraia o arquivo ZIP.
2. Abra `index.html` em um navegador atualizado (Chrome, Edge, Firefox ou Safari).
3. Não é necessário instalar dependências nem iniciar servidor.

## O que funciona nesta versão
- Navegação entre as cinco áreas do protótipo.
- Verificador demonstrativo por regras locais de palavras-chave.
- Checklist pós-golpe com progresso.
- Modo família com contatos e notificação simulados.
- Conteúdo educativo sobre golpes comuns.
- Layout responsivo para computador e celular.

## Limitações importantes
Este é um protótipo front-end, não um serviço real de cibersegurança. O verificador não consulta APIs, bases de reputação, bancos ou inteligência artificial. Ele pode gerar falsos positivos e falsos negativos e nunca deve ser usado para decidir sozinho se um link, mensagem, telefone ou chave Pix é seguro.

O modo família não envia notificações reais e não há cadastro, autenticação ou banco de dados. Nenhuma informação é transmitida para um servidor. Para produção, será necessário implementar backend, controles de privacidade e segurança, consentimento, integração confiável de verificação e testes de acessibilidade.

## Estrutura
- `index.html` — estrutura das telas
- `style.css` — identidade visual e responsividade
- `app.js` — navegação e interações demonstrativas
