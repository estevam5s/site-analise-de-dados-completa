/** Documentos legais. Mudou o que é guardado ou quem hospeda: mudar aqui e subir a data. */
export type Documento = { titulo: string; resumo: string; em: string; html: string };
export const LEGAL: Record<string, Documento> = {
 "termos": {
  "titulo": "Termos de Uso",
  "resumo": "O que você pode fazer e o que esperar das contas.",
  "em": "30 de dezembro de 2026",
  "html": "<h2>1. O que é</h2><p>O DataScience Pro é um projeto de estudantes e professores do Laboratório de Transformação Digital (LTD) da Estácio, em Florianópolis. O site é mantido por Estevam Souza, desenvolvedor, pessoa física, no Brasil. Fale pelo <a href=\"/contato\">contato</a>.</p><h2>2. Uso</h2><p>É gratuito e não pede cadastro. Pode ser usado para estudo, trabalho e pesquisa.</p><ul><li>Abra só arquivos que você tem o direito de usar.</li><li>Não tente derrubar o site nem usá-lo para atacar outros serviços.</li></ul><h2>3. Resultados</h2><p>As contas seguem métodos publicados, listados em <a href=\"/metodos\">Métodos</a>, e têm testes automáticos. Mesmo assim podem ter erro, e a escolha do método é sua. Não use o resultado sozinho para decidir sobre saúde, crédito, emprego ou qualquer assunto que afete alguém.</p><h2>4. Seus arquivos</h2><p>Continuam seus. Ficam no seu navegador, e guardar uma cópia é responsabilidade sua: limpar os dados do navegador apaga as bases.</p><h2>5. Mudanças e lei</h2><p>O projeto pode mudar ou sair do ar. Mudança nestes termos aparece aqui com data nova. Vale a lei brasileira.</p>"
 },
 "privacidade": {
  "titulo": "Política de Privacidade",
  "resumo": "Quais dados são tratados, para quê e com quem.",
  "em": "30 de dezembro de 2026",
  "html": "<h2>1. Quem é responsável</h2><p>O DataScience Pro é um projeto de estudantes e professores do Laboratório de Transformação Digital (LTD) da Estácio, em Florianópolis. O site é mantido por Estevam Souza, desenvolvedor, pessoa física, no Brasil. Fale pelo <a href=\"/contato\">contato</a>.</p><h2>2. Os arquivos que você abre</h2><p>Não são enviados. O navegador lê o arquivo, faz as contas e guarda a base no armazenamento local (IndexedDB) do seu aparelho. Nós não vemos, não copiamos e não conseguimos recuperar.</p><p>Se o arquivo tiver dados de outras pessoas, quem decide sobre eles é você.</p><h2>3. O que passa por servidor</h2><ul><li><b>Visita:</b> a Vercel, que hospeda o site, registra o IP e a página pedida para entregar e proteger o serviço.</li><li><b>Dados abertos:</b> ao abrir essa tela, o nosso servidor consulta o IBGE e o Banco Central. Eles recebem o pedido do servidor, não o seu IP.</li><li><b>Chat e botão de voltar ao topo:</b> vêm de sistemas.estevamsouza.com.br, em um servidor da Contabo. Ele recebe o IP e a página, para contar visitas por região. Se você escrever, guarda a conversa, o nome e o contato que informar.</li></ul><h2>4. Para onde vão</h2><p>Vercel e Contabo podem guardar dados fora do Brasil. Não vendemos dados nem mostramos anúncio.</p><h2>5. Seus direitos</h2><p>Você pode pedir acesso, correção ou exclusão da conversa do chat. Fale pelo <a href=\"/contato\">contato</a>. Para as bases, use Ajustes, Apagar tudo. Se não resolvermos, procure a ANPD.</p>"
 },
 "cookies": {
  "titulo": "Política de Cookies",
  "resumo": "O que fica guardado no seu navegador.",
  "em": "30 de dezembro de 2026",
  "html": "<h2>1. O que gravamos</h2><ul><li><b>ds_tema e ds_menu:</b> cookies com a cor e o menu do painel. Duram um ano e só existem se você mudar a preferência.</li><li><b>datascience-pro (IndexedDB):</b> as bases que você abriu, até você apagar.</li><li><b>ds_ativa (localStorage):</b> qual base está em uso.</li><li><b>Abertura:</b> uma anotação de que a animação de entrada já tocou.</li><li><b>Chat:</b> se você mandar mensagem, um código que mantém a conversa ligada a este navegador.</li></ul><h2>2. O que não há</h2><p>Nenhum cookie de anúncio nem de medição de outra empresa. Por isso não há aviso de aceite.</p><h2>3. Como apagar</h2><p>Em Ajustes, no painel, ou nas configurações do navegador, em dados deste site.</p>"
 },
 "lgpd": {
  "titulo": "LGPD: como cumprimos",
  "resumo": "Como a Lei Geral de Proteção de Dados é seguida na prática.",
  "em": "30 de dezembro de 2026",
  "html": "<h2>1. A escolha principal</h2><p>O dado que não chega até nós não vaza por nós. O painel foi feito para trabalhar no navegador, o que atende à ideia de necessidade do artigo 6º da Lei 13.709/2018.</p><h2>2. Bases legais</h2><ul><li>Registro de visita e segurança: legítimo interesse (artigo 7º, IX).</li><li>Conversa no chat: atender ao pedido que você fez (artigo 7º, V e IX).</li></ul><h2>3. Se você abre dados de pessoas</h2><p>Você é o controlador deles. Tire o que não precisa, como nome e CPF, antes de abrir, e apague a base ao terminar.</p><h2>4. Pedidos</h2><p>Respondemos em até 15 dias. Fale pelo <a href=\"/contato\">contato</a>.</p>"
 },
 "licenca": {
  "titulo": "Licença de Uso",
  "resumo": "De quem é o código, as aulas e as bases de treino.",
  "em": "30 de dezembro de 2026",
  "html": "<h2>1. Código e textos</h2><p>O projeto nasceu com Vagner Cordeiro e Estevam Souza, no LTD da Estácio. O código, os textos e os desenhos têm direitos reservados aos autores (Leis 9.609/1998 e 9.610/1998). As aulas podem ser usadas em sala com a indicação da fonte.</p><h2>2. Bases de treino</h2><p>As medidas das flores de íris foram publicadas por Ronald Fisher em 1936. As bases Loja de lanches e Turma foram inventadas para o projeto e podem ser usadas livremente.</p><h2>3. Dados abertos</h2><p>Pertencem ao IBGE e ao Banco Central. Ao publicar um resultado, cite a fonte que a tela mostra.</p><h2>4. Peças de terceiros</h2><p>Next.js, React, fflate e GSAP, e as fontes Fraunces, Figtree e Geist, cada um com a própria licença.</p><h2>5. Seus resultados</h2><p>Gráficos, tabelas e relatórios que você gera são seus.</p>"
 },
 "dados": {
  "titulo": "Acordo de Tratamento de Dados",
  "resumo": "Para quem usa o painel em nome de uma organização.",
  "em": "30 de dezembro de 2026",
  "html": "<h2>1. Papel de cada um</h2><p>A organização é a controladora dos arquivos que abre. Como eles não chegam ao nosso servidor, não atuamos como operadores desses arquivos.</p><h2>2. Onde atuamos</h2><p>Tratamos só o registro de visitas e as conversas do chat, com Vercel e Contabo como suboperadores.</p><h2>3. O que a organização deve fazer</h2><ul><li>Usar aparelhos com senha e disco protegido, pois a base fica neles.</li><li>Não abrir dados de pessoas em computador compartilhado.</li><li>Apagar as bases ao fim do trabalho.</li></ul><h2>4. Incidente</h2><p>Se algo afetar as conversas do chat, avisamos as pessoas e a ANPD conforme a lei.</p>"
 },
 "retencao": {
  "titulo": "Retenção e Descarte",
  "resumo": "Por quanto tempo cada dado fica e como é apagado.",
  "em": "30 de dezembro de 2026",
  "html": "<h2>1. Prazos</h2><ul><li>Bases abertas: até você apagar, ou até o navegador limpar os dados do site.</li><li>Cores e menu: um ano.</li><li>Conversas do chat: enquanto forem úteis para o atendimento, ou até você pedir a exclusão.</li><li>Registro de acesso da Vercel: pelo prazo da própria empresa.</li></ul><h2>2. Como apagar</h2><p>No painel, Ajustes, Apagar tudo. A exclusão é imediata e não tem volta. Para o chat: fale pelo <a href=\"/contato\">contato</a>.</p>"
 },
 "sla": {
  "titulo": "Nível de Serviço (SLA)",
  "resumo": "A meta de disponibilidade e o atendimento.",
  "em": "30 de dezembro de 2026",
  "html": "<h2>1. Meta</h2><p>Ficar no ar 99,5% do tempo. É um projeto acadêmico gratuito: a meta orienta o trabalho e não gera multa nem crédito.</p><h2>2. Medição</h2><p>Uma checagem externa abre o endereço de tempos em tempos. O número aparece em <a href=\"https://sistemas.estevamsouza.com.br/sla\">sistemas.estevamsouza.com.br/sla</a>.</p><h2>3. O que não conta</h2><p>Queda da Vercel, do IBGE, do Banco Central ou da sua internet. Com a página aberta, as contas seguem funcionando mesmo sem conexão.</p><h2>4. Atendimento</h2><p>Pelo chat, sem prazo garantido. Costumamos responder em dias úteis.</p>"
 },
 "seguranca-informacao": {
  "titulo": "Segurança da Informação",
  "resumo": "Como o site e os dados são protegidos.",
  "em": "30 de dezembro de 2026",
  "html": "<h2>1. Medidas em vigor</h2><ul><li>Os arquivos ficam no seu navegador e não há banco de dados com eles.</li><li>Toda a navegação usa HTTPS.</li><li>A política de conteúdo da página só deixa o navegador falar com este site e com o servidor do chat.</li><li>O site não pode ser aberto dentro de outro site.</li><li>As consultas ao IBGE e ao Banco Central têm endereço fixo.</li><li>O CSV baixado é tratado para que um texto não vire fórmula na planilha.</li></ul><h2>2. O que depende de você</h2><p>Quem usa o mesmo navegador vê as mesmas bases. Em computador de laboratório, apague tudo ao sair.</p><h2>3. Achou uma falha?</h2><p>Conte antes de publicar, para dar tempo de corrigir. Fale pelo <a href=\"/contato\">contato</a>.</p>"
 }
};
