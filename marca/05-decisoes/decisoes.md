# Registro de decisões

Apenas decisões fechadas. Mais recente primeiro. Versão consolidada em `../diretrizes-finais.md`. Para registrar uma nova, use a skill `hattie-registrar-decisao`.

## 29/11/2026 · Vídeo de demonstração com o Hattie
- **A demonstração do produto é um vídeo em peças independentes** (abertura, criar a marca, aprovar e chamar um parceiro, dia a dia, pontes e encerramento), em 16:9, com a Bia e a Raiz Natural como exemplo.
- **O Hattie narra tudo e aparece na câmera só na abertura e nas pontes.** A Bia age pelo cursor.
- **Voz do Hattie nos vídeos:** ElevenLabs v4 no fal.ai, voz `NOpBlnGInO9m6vDvFkFC`.
- **Hattie em vídeo segue a ficha fotográfica** (`video/demo/referencias/character-sheet.webp`): mago realista, óculos redondos claros, chapéu violeta, terno violeta e tênis amarelo. O lip sync usa o `bytedance/omnihuman/v2`.
- **O som vale para os vídeos de apresentação e de demonstração.** Plataforma e demais peças seguem sem áudio.
- **A demonstração tem linguagem de motion**: janela do navegador em 3D sobre o lilás, câmera suave com zoom nos cliques, elementos que entram um a um e transições na cor do botão. Versão final aprovada em `video/demo/hattie-demo-completo.mp4`, com as peças em `video/demo/partes/`.

## 29/11/2026 · Vídeo de apresentação da marca com som
- **O vídeo de apresentação da marca tem trilha instrumental e efeitos sonoros**, para dar ritmo e reforçar os momentos de revelação (o tcharam no logo e o plimm no botão).
- **Os áudios são gerados por IA no fal.ai**: efeitos no ElevenLabs Sound Effects V3 e trilhas no ElevenLabs Music v2.5.
- **A exceção vale só para este vídeo.** Plataforma e demais peças seguem sem áudio até uma nova decisão. Uma versão do vídeo sem som fica guardada.
- A trilha escolhida é a 1, de groove nu-disco leve, que entra com força junto da revelação do logo.

## 24/11/2026 · Estratégia antes do visual nas primeiras escolhas (branch `marketing`)
- Depois da conversa, as escolhas passam a ter seis passos: diferenciais, personalidade, nome, cores, tipografia e logo.
- Diferenciais (de 3 a 4) e personalidade (de 3 a 5 palavras, entre dez) vêm com as sugestões do Hattie marcadas como sugestão e nada pré-marcado. Os dois têm campo livre para a pessoa escrever o que faltou.
- O nome é escolhido antes do visual, para o logo já aparecer com ele.
- A escolha de cores mostra só a paleta, sem o logo.
- No cérebro, Diferenciais, Personalidade e Nome mostram o que foi escolhido.

## 22/11/2026 · Escolhas visuais antes do "olha como ficou" (branch `marketing`)
- Ao terminar a conversa com o Hattie, a pessoa escolhe entre três paletas, três combinações de fontes e três logos, nessa ordem, antes de ver a marca inteira.
- A aposta do Hattie chega marcada em cada passo, e cada passo mostra as opções com o que já foi escolhido antes.
- O "olha como ficou" e o cérebro da marca mostram só o que foi escolhido. As seções Logo, Cores e Tipografia do cérebro deixam de ter a escolha entre opções; trocar passa a ser um pedido ao Hattie.

## 21/11/2026 · Área de Marketing (branch `marketing`)
- Marketing deixa de ser estado vazio e ganha quatro partes: Visão geral, Calendário, Concorrentes e Leads, numa coluna como a de parceiros.
- A visão geral abre com a leitura da semana do Hattie e o que fazer agora; os números vêm com a variação em seta e sinal, e as metas vêm dos objetivos da estratégia.
- O calendário é a peça central: o Hattie monta as ideias do período a partir de um pedido curto (período, objetivo, canais, ritmo e datas comemorativas) e a pessoa aprova, muda ou descarta. "Atualizar com o Hattie" sugere ajustes nos posts que ainda não saíram, cada um com o porquê, e a pessoa escolhe quais aplicar.
- Concorrentes mostram a própria marca na comparação, para dar escala, e cada novidade de um concorrente vira ideia no calendário com um clique.
- Leads ficam por etapa; o Hattie escreve a resposta na voz da marca e a pessoa edita antes de enviar.
- Nesta versão os números são de exemplo, e a coluna diz isso. Marcas sem redes conectadas veem o convite para conectar.

## 20/11/2026 · Área de Projetos (branch `simplificacao-ux`)
- Projetos deixa de ser estado vazio. A lista tem busca, situação, tipo, ordem e grade ou lista; os fixados vêm primeiro.
- Um projeto se organiza em páginas, que podem ficar dentro de pastas. Os itens (imagem, vídeo, texto, peça e forma) moram numa página.
- Cada página tem três vistas dos mesmos itens: Canvas (quadro livre), Grade (cards para organizar) e Thread (os pedidos e o que saiu de cada um, em ordem).
- No canvas, criar é sempre escolher na barra flutuante e clicar no lugar. Imagem, vídeo e peça abrem um pedido curto ao Hattie ali mesmo.
- A conversa com o Hattie abre ao lado do canvas e da grade. O que ele cria nasce na página aberta; num ajuste, a nova versão fica ao lado da original.
- Nomes das vistas: Canvas, Grade e Thread. "Thread" fica em confirmação, por ser termo em inglês.
- Seleção no canvas: contorno fino em lima-forte `#77A00F`, no lugar do preto de 2 px.
- Abrir um item (duplo clique no canvas, clique na grade ou na thread) mostra o visor por cima, sem trocar de vista: o item grande, o campo para pedir mudança e as abas Hattie, Ajustes e Detalhes.
- Imagem, vídeo e peça passam a nascer pela barra de geração, com referência, proporção, resolução (ou duração) e estilo. Os estilos de fotografia e de ilustração da marca vêm primeiro.
- Textos do projeto usam a tipografia da marca da cliente. O painel de texto traz os estilos da marca, fonte, tamanho, peso, alinhamento e cor.
- Botão direito no canvas abre o menu do item: abrir, gerar de novo, copiar o pedido, copiar e salvar a imagem.

## 18/11/2026 · Estratégia mais enxuta e editável (branch `simplificacao-ux`)
- Objetivos: dá para adicionar e apagar objetivos. Fica sempre pelo menos um.
- Mercado e concorrentes: referências e concorrentes saem pelo menu de três pontos e entram também pelo link do site ou perfil. À vista ficam as referências e os concorrentes diretos; os indiretos vão para opções avançadas, junto do painel da semana.
- Produtos e serviços: dá para apagar, adicionar fotos e ligar cada produto aos públicos já criados em Público e personas.
- Diferenciais: à vista, o que mais diferencia e os principais, um por frente, com a tag da frente. Todos os diferenciais, com descrição e prova, ficam em opções avançadas.
- Arquétipo: à vista, só a mistura, com a proporção e o lema de cada arquétipo. O que cada um é e como aparece na marca vão para opções avançadas.
- Apagar não pede confirmação: o item some e o aviso traz "Desfazer".
- Nome: na primeira apresentação, cada opção mostra só o território, o nome e a frase do que ele quer dizer. Por que funciona, como soa e a disponibilidade (domínio, Instagram, INPI) ficam no "Ver mais" de cada card.
- Mensagens-chave: dá para adicionar e apagar mensagens. Fica pelo menos uma.

## 18/11/2026 · Entrada, primeiro acesso e criação (branch `simplificacao-ux`)
- Criar conta e entrar cabem na altura da janela. O painel lilás ganha o símbolo principal grande e um campo interativo que segue a escala das faíscas da marca (ponto, mais, brilho, asterisco): manchas que fluem, luz no mouse que deixa rastro e onda no clique.
- Primeiro acesso: o Hattie feliz no lugar do avatar; a tela para de pular ao trocar entre criar e importar; Importar marca ganha uma área grande para soltar arquivos; os dois modos têm "Como preencher", com passo a passo e exemplo; embaixo, carrossel de vídeos de tutorial (marcadores até os vídeos chegarem).
- Tela de criação: chapéu animado (pula, amassa e estica, chacoalha), sem objetos saindo dele, e, no lugar do gradiente roxo parado, faixas de faíscas que sobem de baixo, uma de cada vez, sem pontos de base e sem degradê, só abaixo da lista de etapas. Degradê suave fica fora da marca.
- As colunas da direita (plano, editar com o Hattie) ganham o mesmo respiro da borda que a coluna da esquerda. A segunda coluna da esquerda pode ser recolhida em todas as áreas pelo botão antes do título.
- "Olha como ficou" ganha quatro mockups da marca logo abaixo do logo: um grande e três menores embaixo. As imagens vêm do Raphael; até lá, cada espaço mostra um bloco pontilhado nas cores da marca.

## 17/11/2026 · Simplificação da experiência (branch `simplificacao-ux`)
- O cérebro atende duas pessoas: o empreendedor que quer só uma marca que funcione e o designer ou consultor que usa o Hattie no trabalho. Cada seção mostra o essencial por padrão e guarda o técnico em "Opções avançadas", um clique abaixo. Quem quiser pode deixar sempre aberto. Não há escolha de "modo simples" no cadastro, para ninguém ficar preso a ela.
- Estratégia em nova ordem, do mais aberto ao mais fechado: Briefing, Objetivos, Mercado e concorrentes, Produtos e serviços (Negócio); Propósito, Posicionamento, Diferenciais, Público e personas (Marca); Personalidade, Arquétipo, Atributos (Personalidade). Diferenciais da marca ficam junto do posicionamento.
- Nova seção Produtos e serviços: o que é vendido, características e diferenciais de cada produto, separados do que é a marca. Dá para adicionar produtos e serviços.
- Personalidade sai do grupo próprio e entra em Estratégia, antes da Identidade Verbal e Visual, porque define o clima da marca. "Como a marca age" sai e dá lugar a Personalidade: palavras-chave (calma, acolhedora, simples…) com uma explicação curta cada.
- Personalidade e atributos se separam: personalidade são palavras sobre o jeito da marca; atributos são frases sobre as principais características e forças dela.
- Identidade Verbal enxuta: Nome, Tagline, Mensagens-chave e Tom de voz. Palavras-chave e Vocabulário saem. Os adjetivos das palavras-chave já estão em Personalidade; as palavras que a marca repete passam para cada mensagem-chave; o que a marca usa e o que evita fica no Tom de voz, à vista.
- Grafismos, Gradiente e Ícones viram uma categoria só: Grafismos e elementos gráficos. Ilustração continua separada.
- Os cards de escolha de tipografia, estilo fotográfico, ilustração e elementos gráficos mostram a opção aplicada em peças reais da marca (post, story, banner), para quem não é designer ver o resultado antes de decidir.
- Primeiro impacto antes da validação: quando o Hattie termina de criar a marca, a pessoa vê uma tela "olha como ficou" com nome, logo, tagline, propósito, personalidade, tipografia, cores e algumas aplicações. Só depois começa a validação ponto a ponto, por um botão.
- Contratar um parceiro ganha destaque: pílula rosa com rostos de parceiros da especialidade da seção, no lugar do link discreto.
- Todo container com conteúdo único da marca tem o menu de três pontos com "Editar com o Hattie" e "Contratar um parceiro" para aquele ponto específico. O pedido chega escrito em Parceiros.

## 12/11/2026
- Biblioteca organizada em três níveis: coluna lateral para onde olhar (tudo, favoritos, tipos e projetos), uma barra só para buscar e filtrar (filtros num botão, o que está valendo em pílulas) e os arquivos agrupados por data. Um título só em Clash, com o lugar atual.
- Biblioteca vira o acervo da marca: tudo que foi criado com o Hattie, enviado pela pessoa ou entregue por parceiros. Busca por frase com o Hattie mostrando o que entendeu (tipo, quem aparece, cor, data, quem fez, projeto), tipos em pílulas, filtros por projeto, quem aparece (produtos, pessoas e personagens), data e quem fez, coleções de projetos e favoritos, grade agrupada por data ou lista, seleção em lote e painel de detalhe com a descrição de cada arquivo, cores, etiquetas e onde foi usado.
- Botões que mandam algo (enviar mensagem, pedido ou prompt) usam o plimm: lima `#E6F344` com texto preto, Clash Display, o ícone da ação e as faíscas no clique. O plimm sem ícone segue como botão de criar. O primário preto com texto lima fica para confirmar e seguir.
- Nenhum card, campo ou hover usa contorno: sai a borda lima dos cards que esperam o ok (a tag "Esperando seu ok" já avisa), sai o contorno de foco dos campos (o fundo muda) e sai o contorno preto no hover dos cards de marca. Contorno fica só nas tags e no anel de foco do teclado.
- Botão primário da plataforma passa a ser preto `#101010` com texto lima `#E6F344` (antes, texto branco). A outra combinação da marca, lima com texto preto, fica com o plimm e com o que está escolhido ou ativo.
- O conteúdo do app vai até a borda do palco e rola por baixo da margem branca e da coluna lateral, com sombra leve por cima. Sai a faixa cinza que cortava o conteúdo antes da margem.
- Contratar um parceiro liga o pedido a um projeto da marca e a uma tarefa desse projeto (ou cria um projeto novo). O pedido também diz o que o parceiro vai ver do cérebro da marca: as partes chegam marcadas pela especialidade do parceiro e dá para tirar ou mencionar outras. Sai a escolha "construir a marca ou cuidar do dia a dia" e sai o "compartilhar o cérebro inteiro".
- Cores em Parceiros: lima fica fora dos avatares (troca por cinza `#D3D3D3`) e do selo de destaque, que vira neutro; filtro aplicado em lima cheio; a nota do Hattie nas conversas vai para azul diluído, a cor de dica.
- Parceiros ganham coluna lateral própria com três áreas: Contratar, Mensagens e Quadro. Em Contratar, o Hattie apresenta a área e lê o pedido para indicar três parceiros; depois vêm busca, filtros (especialidade, preço, nota, lugar, ordem) e listas por recorte (destaque, o que falta na marca, perto de você, cabem no orçamento; outros países ficam no filtro). O card leva ao perfil e tem o botão Contratar.
- Perfil do parceiro como rede profissional: capa, foto, selos, título e local; preço (por hora, por projeto ou sob orçamento), especialidades, nota e tempo de resposta; sobre, trabalhos, serviços com prazo e preço, experiência e avaliações.
- Contratar abre uma janela com serviços do parceiro, mensagem, orçamento e prazo opcionais (projeto, tarefa e partes do cérebro entraram depois, na mesma data). O pedido vira conversa e card no quadro. Conversar é grátis; a pessoa paga ao aprovar a proposta, e o valor vai para o parceiro quando ela aprova a entrega.
- Estilo fotográfico segue o playbook de imagens de marca: registro emocional e seis camadas (cor, luz, câmera e composição, sujeitos, ambiente, acabamento), mais o que evitar. Cada estilo começa como briefing com prévia; aprovado, gera imagens de exemplo com nota de 1 a 5 por camada. Dá para criar outros estilos e editar cada camada.
- Novo estilo (de foto ou de ilustração) pede descrição do estilo e imagens de referência (o ideal é de 15 a 30). As duas aparecem no briefing e podem mudar depois.
- Ilustração usa a mesma estrutura da fotografia, com camadas próprias: cor, traço e linha, forma e construção, textura e acabamento, figuras e pessoas, composição e espaço.
- Motion da marca com números fechados: conceito, quatro princípios, curvas em cubic-bezier (com os valores para After Effects), cinco durações, distâncias, cadência entre letras, palavras, linhas e itens, coreografia de uma peça, exemplos ao vivo (palavras, frases, imagens, logo e peças), faça e evite, regras para reduzir movimento e tokens para copiar.
- Aplicações juntam todas as diretrizes: mockups, regras de diagramação, peças por formato (post quadrado, post retrato, story, banner, e-mail, cartaz A3 e cartão) com medida, margem, colunas, zona segura e vários exemplos, e explorações gráficas. As peças usam o logo, a paleta, a tipografia escolhida, os grafismos e os estilos de foto e ilustração, e mudam quando uma diretriz muda.

## 11/11/2026
- Tipografia: na primeira visita, combinações de display, texto e sistema com exemplos da marca; a escolha gera o sistema completo (fontes, escala de headline a interface para tela e celular, espaçamento e guias, aplicações) e um espaço de teste no estilo de um site de fontes, ligado ao Google Fonts.
- Logo: na primeira visita, briefing do logo e três ideias para escolher; a escolha gera o sistema. Gerado, o logo traz versões composta, símbolo e tipográfica em todas as cores da paleta, cada uma com baixar, ajustar com o Hattie e pedir a um parceiro, mais regras de uso, área de proteção e tamanho mínimo.
- Arquétipo com a mistura (proporção entre primário e secundário) e um card por arquétipo: essência, motivação, desejo, medo, como a marca age dentro dele e o risco do exagero.
- Atributos com um card por atributo: nome, frase-título, o que significa, como aparece na marca e onde se vê.
- Cores de estado da plataforma, fora da paleta da marca: sucesso em verde `#1F9D55`, atenção em amarelo dourado `#F2B705` e erro em vermelho `#E0352B`, cada uma com versão de texto e versão suave. Lima segue só como ação. Entram em avisos, alertas, tags, campos, faça e evite, disponibilidade e botão de perigo.
- Abas da plataforma num componente próprio (`Abas`): trilha em pílula, aba ativa em lima sem sombra, quantidade opcional. Substitui as abas genéricas na Home e no Tom de voz.
- Tom de voz: introdução, traços e espectro de tom; exemplos navegáveis por tipo (falas, posts, legendas, chamadas, e-mails) em cards que imitam o canal; faça e evite com exemplos; glossário e palavras que a marca evita, com a troca e o motivo.
- Nome: na primeira visita, a pessoa escolhe entre opções, cada uma com significado, por que funciona, como soa, ponto de atenção e disponibilidade. Escolhido, o nome aparece com o porquê organizado e as outras opções. O processo (funil, o que o Hattie ouviu, territórios e critérios) aparece nos dois momentos. Escolher um nome troca o nome da marca no app.
- Mercado e concorrentes: referências de marca (citadas no briefing ou sugeridas pelo Hattie), concorrentes diretos e indiretos com a leitura do Hattie por grupo, e um painel de mercado atualizado toda segunda com indicadores e insights.
- Diferenciais separados em cinco frentes (funcionais, emocionais, sociais, ambientais e econômicos). Só entram as frentes que fazem sentido para a marca; as outras aparecem com o motivo. A seção passa a se chamar Diferenciais.
- Regras de hierarquia da plataforma: uma camada de caixa (card branco sobre o palco, sem caixa cinza dentro), títulos de bloco fora do card, três níveis de texto, listas de atributos em texto, títulos em Clash sempre em minúsculas (menos nome de marca e de conversa). Toda mudança de UI passa por revisão de hierarquia antes de ser entregue.
- Público e personas em três camadas: público macro, públicos com demografia e psicografia e personas detalhadas (frase, história, objetivos, dores, motivações, objeções, gatilhos, canais, referências, como a marca ajuda e mensagem). Dá para adicionar públicos e personas; os novos entram como rascunho para o Hattie completar.
- Casca do app em palco cinza com três abas brancas que saem da margem (topo, navegação e conta), com cantos côncavos. Fechada, a aba do topo mostra só o símbolo do Hattie; aberta, mostra a logomarca e o seletor de marca. Colunas laterais viram painéis brancos sobre o palco.
- O rail fica colado na margem da página: aberto, a margem branca estica por cima do canvas com cantos côncavos e sombra levíssima. Itens em repouso em cinza-médio `#6B6B6B`, ativo em pílula lima com ícone cheio. O Hattie passa a ser o segundo item, logo abaixo do Início.
- O canvas ganha uma sombra interna muito fina, como se o branco estivesse um degrau acima do cinza.
- Na página de uma proposta, o conteúdo fica em destaque num container branco e o porquê do Hattie fica discreto: ícone de informação no canto do container, que abre um diálogo com a explicação e a opção "Perguntar mais".

## 10/11/2026
- Poppins entra com a família completa (100 a 900, com itálico) em `assets/fontes/poppins/` e no app.
- Sistema tipográfico da plataforma com escala nomeada (display 48, título 32/24/20, destaque 18, corpo 15, 14, detalhe 13, 12 e micro 11) e pesos por função: 300 destaque, 400 corpo e tags, 500 botões e controles, 600 títulos de card, alerta e nota.
- Cores da plataforma organizadas por papel (fundo, canvas, superfície, preenchimento, bordas, texto em três níveis, ação, erro, informação), todas a partir dos hex do Design System.
- Botão e tag se separam: botão é pílula cheia em Poppins 500, sem contorno; tag tem canto de 6 px, Poppins 400 em 12 px e contorno de 1 px em preto `#101010` a 16%. Campos, botões e cards ficam sem contorno preto.
- Clique: todo botão afunda para 0,97 e volta com mola; o primário solta uma onda; o ✱ do plimm dá meia-volta e solta faíscas da marca para fora do botão (brilho, mais e ponto em lima-forte `#77A00F`, em degraus de pixel).
- Alerta da plataforma vira cartão preto `#101010` com círculo lima `#E6F344` à esquerda, sem lilás e sem contorno. A nota "por que eu propus isso" vira card branco com a assinatura do Hattie em lima, sem lilás.
- Detalhes em `plataforma/design/diretrizes-ui.md` e na vitrine `/dev/tokens`.

## 09/11/2026
- A plataforma segue a estrutura desenhada pelo Raphael no Figma: entrada em duas colunas, primeiro acesso com "criar marca" ou "importar marca", conversa de criação com plano lateral, cérebro da marca com sumário e cards, Home com rail lateral que expande no hover. Detalhes em `plataforma/produto/fluxos.md` e `plataforma/design/diretrizes-ui.md`.
- Na plataforma, o botão plimm é pílula lima `#E6F344` com ✱ e texto preto `#101010`. Ele envia pedidos ao Hattie e cria.
- Ícones de interface vêm do Lucide. Os desenhos da marca ficam para o Hattie (personagem de chapéu), o ✱, os selos de som e os momentos de marca.
- Superfícies da plataforma: fundo branco `#F5F5F5`, canvas cinza (`#D3D3D3` a 62%) com cards brancos.
- Interface mais compacta, com mais respiro: margem de 8 px em volta da página, topo de 56 px, rail de 48 px (208 px aberto) rente à borda, colunas de 256 px, plimm de 36 px e texto de controles em 14 px. Medidas em `plataforma/design/diretrizes-ui.md`.

## 03/11/2026
- Logo em sete cores: preto, branco, lima `#E6F344`, azul claro `#8AD3FA`, lilás `#B19DFC`, rosa forte `#F53890` e violeta `#7F3AEF`. Lilás, rosa e violeta incluem avatar, feliz, bravo e entediado (`assets/logos/cores/`).
- Catorze combinações de fundo e logo aprovadas, em composição completa (símbolo, avatar, expressões, logomarca e logotipo) ou básica (logotipo, logomarca e símbolo), documentadas em `04-visual/design-system/10-logo.md` e em `assets/logos/composicoes/`.
- Cinco exemplos de ilustração e oito de fotografia entram no Design System como referência de estilo (`assets/ilustracao/exemplos/`, `assets/fotografia/exemplos/`).
- Design System em PDF com logo, gradientes em pontos, faíscas, exemplos de ilustração e fotografia e peças de aplicação (`assets/pecas/aplicacoes/`).
- Teoria da marca (estratégia, personalidade e identidade verbal) em PDF próprio: `marca/hattie-teoria-da-marca.pdf`.
- Sem áudio por enquanto. Os sons existem como selos e formas visuais.
- Sem laranja na marca. Rosto e mãos do Hattie usam um tom da escala de pele (referência `#F2C6A8`).
- Tons de pele da ilustração: `#F2C6A8`, `#D9A07C`, `#A9694A`, `#6B3F2B`, `#3B2418`.
- Um único estilo fotográfico: studio infinito.
- Puff é uma nuvenzinha de círculos sobrepostos; a mão saiu do repertório.
- O ✱ é grafismo da marca, fora do logo.
- Character sheet fica para depois. Repertório atual: avatar, feliz, bravo e entediado.
- Logos em branco (logotipo, logomarca, símbolo) integram o repertório.
- Estrutura do projeto Hattie criada (marca, assets, plataforma, wiki, tcc, skills).
- Objetivos de produto, negócio e marca definidos em `plataforma/produto/visao-do-produto.md`; a monografia fica fora do escopo da plataforma.

## 02/11/2026
- Papéis dos ícones: castelo é a home, vassoura (avião) é enviar, caderno é a biblioteca.
- Porta (toc toc) e olho em estrela (psiu) são desenhos do Raphael e entram no repertório.
- Ícones novos no mesmo estilo: varinha com brilho, pena com tinteiro, pergaminho de dois rolos, chave de arco redondo, vela como dica, coração de ponta arredondada.
- Grafismos propostos antes (rastro, constelação, raios, órbitas) saíram do repertório.
- Cada som tem uma forma que o acompanha (tabela em `04-visual/design-system/9-grafismos-e-icones.md`).
- Ilustração: formas chapadas com sombras recortadas em preto. Grafismo: "magia feita de pixels", com gradiente em pontos e faíscas.

## 28 e 29/10/2026
- Paleta de quatro famílias com clara e forte, mais neutros (substitui a paleta de 25/10).
- Uso da cor por contexto: plataforma 90/8/2; apresentações 45/30/20/5; landing 50/25/15/10; posts com todas as cores e uma dominante.
- Lima é o acento da marca; lima, violeta e lilás formam o trio principal.
- Tipografia: Clash Display e Poppins. Clash Display 700 reservado ao logotipo.
- Fotografia studio infinito, com hex do fundo sempre citado.
- O plimm é o botão de criar, um por tela.

## 25/10/2026
- Parte visual retomada, com paleta e fontes novas (Clash Display e Poppins); logotipo, logomarca, personagem mago e símbolo existentes.

## 24/10/2026 · Revisão do conceito da marca
Nasceu de um ponto do orientador: definir o peso do "divertido" para a estratégia seguir como ponto mais forte. Referências de equilíbrio: Notion e Clay.

| Elemento | Antes | Agora |
|---|---|---|
| Arquétipo | Criador (primário) e Mágico (secundário) | Sábio (primário) e Criador (secundário), com um toque de Mágico |
| Palavras-chave | Oito atributos, com "lúdico" | Sábio, criativo, amigável |
| Peso do divertido | Lúdico como traço central | Humor sutil na voz; o lúdico vive no visual |
| Frase-síntese | "Mágica e criativa de forma racional…" | "O Hattie ajuda empreendedores a criar marcas com estratégia e designers a entregar mais, com a sabedoria de quem entende, a criatividade de quem faz e o jeito de um amigo" |
| Pilares e valores | Quatro pilares e quatro valores | Cinco pilares unificados |
| Propósito | "Democratizar e potencializar o acesso ao branding de qualidade, de forma lúdica, descomplicada e criativa" | "Democratizar o acesso ao branding e potencializar marcas com estratégia e criatividade" |
| Personagem | A Hattie | O Hattie, masculino, um mago |
| Como chama o cliente | "Mestre" | Pelo nome |
| Tagline | "Brand out of the Hattie" e "Mágica de criar marca" | Abandonadas; em aberto |
| Comunicação | Vocabulário de mágica genérico | Efeitos sonoros e vocabulário de mago |
| Posicionamento | Seu designer pessoal | Seu mago pessoal de marca (proposta) |

Também decidido nesse dia: "grimório" fora do vocabulário; Gandalf como referência interna e Merlin como referência pública; nenhum material usa "não é X, é Y" nem "é X, não é Y"; efeitos sonoros plimm (criar), puff (excluir) e os demais.

## 15 a 25/09/2026 · Fases 1 a 5 (histórico)
- Origem, modelo de negócio, clientes e território (fase 1).
- Mapa do mercado: espaço vazio em gestão contínua com profundidade estratégica (fase 2).
- Personalidade, propósito, pilares e personas (fase 3; revisados em 24/10).
- Nome **Hattie**, mantido mesmo com a concorrente "Hattie's Design Co." (fase 4).
- Primeira direção visual, coral e DM Sans (fase 5; arquivada).
