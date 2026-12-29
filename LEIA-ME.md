# Catarina rumo ao Arizona

Use Node.js 24 em C:\Projetos\CatarinaArizona. Ao extrair o ZIP em outra máquina, instale primeiro com npm.cmd ci.

- Execute npm.cmd run admin no terminal privado do servidor para gerar a senha única. Guarde a senha exibida. O banco guarda apenas o hash. Sem essa etapa ninguém consegue entrar na administração.
- Execute npm.cmd start e mantenha o processo rodando. Acesse http://127.0.0.1:3000 e http://127.0.0.1:3000/#admin.
- Para trocar a senha e encerrar sessões, use npm.cmd run admin -- --reset no servidor. Restrinja o acesso ao computador, terminal, banco e backups.
- Para atualizar a interface depois de editar app.jsx ou Hero.jsx, execute npm.cmd run build e recarregue o navegador.

## Campanha

O painel registra Pix recebidos, confirma pedidos e permite excluir erros. Confira o extrato bancário e evite confirmar o mesmo Pix duas vezes. Não há integração bancária. Cada reserva dura 24 horas. Confirme pedidos vencidos apenas se os números continuarem livres. Para corrigir um registro, exclua e cadastre de novo. Marque a autorização de divulgação apenas se a pessoa concordar. O e-mail da chave também recebe comprovantes.

## Hospedagem independente

Use um serviço Node com uma única instância, volume persistente e HTTPS. Configure HOST=0.0.0.0, PORT conforme o provedor, DATA_DIR apontando para o volume privado fora de public e PUBLIC_URL com a origem HTTPS exata, sem barra final. Configure TRUST_PROXY=1 somente atrás de um único proxy confiável que substitua X-Forwarded-For e bloqueie acesso direto ao processo. Instale com npm ci, gere a senha em terminal privado na mesma instância e inicie com npm start. Nunca inclua a senha em logs de implantação. Compartilhe somente a URL pública. O endereço local só funciona neste computador.

O arquivo dados/campanha.sqlite contém dados privados. Mantenha cópias seguras com o servidor parado. Para migrar registros locais, transfira o arquivo de forma privada para o volume e troque a senha. O ZIP não inclui dados nem credenciais.
