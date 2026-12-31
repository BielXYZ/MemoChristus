# MemoChristus

**[Abrir o MemoChristus](https://bielxyz.github.io/MemoChristus/)**

Quiz bíblico e cartões de memorização em português para celular e computador, com referências à Almeida Revista e Atualizada.

[![QR Code do MemoChristus](docs/MemoChristus-QR.png)](https://bielxyz.github.io/MemoChristus/)

## Estudar sem internet

1. Acesse o site com internet no navegador em que pretende estudar.
2. Aguarde a mensagem **Pronto para usar offline** no rodapé.
3. Guarde o link nos favoritos ou adicione o app à tela de início. Se abrir pelo ícone, faça o primeiro acesso com internet e confira o aviso também ali.
4. Quando estiver sem rede, abra o mesmo endereço. O quiz, os cartões, as imagens, os salvos e o progresso estão disponíveis localmente. Os links para os capítulos completos no site da SBB precisam de conexão.

Cada navegador guarda o progresso por endereço. O site público, o arquivo independente e o servidor local têm históricos separados. Limpar os dados do site remove o progresso e a cópia offline. Uma nova versão pode ser baixada quando você estiver online e entra em uso depois que todas as abas antigas do aplicativo forem fechadas.

## Praticar

- **Quiz bíblico** tem 48 perguntas. Escolha uma rodada de 5 ou 10, de toda a Bíblia ou de um dos quatro temas. Cada resposta mostra a explicação e o link para o capítulo. Você pode refazer apenas as perguntas que errou.
- **Memorização** tem 51 cartões distribuídos em seis coleções. Em Cartões, tente responder antes de revelar a resposta. Marque o que precisa rever e pratique esses itens no final. Em Completar, digite a palavra ou expressão que falta. Letras maiúsculas e acentos são opcionais.
- **Progresso** reúne resultados dos quizzes, cartões memorizados e dias de prática. A primeira resposta do dia ou avaliação de um cartão conta para a sequência. O versículo do dia alterna entre onze passagens, começando pelo Salmo 23.
- **Meus salvos** fica no menu de perfil. Use o marcador no versículo do dia ou em um cartão para guardá-lo.

## Conteúdo e fontes

As referências remetem à [Almeida Revista e Atualizada](https://www.sbb.org.br/almeida-revista-e-atualizada) © 1993 Sociedade Bíblica do Brasil. No aplicativo, os cartões diferenciam versículo, trecho da ARA, palavra-chave e resumo. As perguntas, os resumos e as explicações foram escritos para o estudo. A numeração dos Dez Mandamentos segue a leitura de [Êxodo 20](https://www.sbb.org.br/biblia/ARA/EXO.20) que trata separadamente as proibições de outros deuses e do culto a imagens, agrupando a cobiça em um só mandamento. A divisão varia conforme a tradição.

O aplicativo usa React, TypeScript, Vite e ícones Lucide. As fontes DM Sans e Lora estão incluídas na versão offline. Veja também os [créditos e detalhes das ilustrações](docs/ILUSTRACOES.md).

## Organização do projeto

| Pasta | Conteúdo |
| --- | --- |
| [src/data](src/data) | Perguntas, passagens e cartões |
| [src/pages](src/pages) | Telas do aplicativo |
| [src/components](src/components) | Cabeçalho, cartões de coleção e controles compartilhados |
| [src/state](src/state) | Sessão, regras de estudo e cálculo do progresso |
| [src/offline](src/offline) | Service worker e indicador de disponibilidade offline |
| [public](public) | Ilustrações, ícones e manifesto de instalação |
| [scripts](scripts) | Preparação das versões offline e acesso em rede local |
| [tests](tests) | Testes de lógica e de uso sem rede |
| [docs](docs) | QR Code do site e documentação das ilustrações |

O ponto de entrada é [src/main.tsx](src/main.tsx). Os estilos e as adaptações para celular estão em [src/styles.css](src/styles.css).

### Editar o conteúdo

- Em [collections.ts](src/data/collections.ts), coloque um par de asteriscos ao redor da palavra ou expressão que será ocultada no modo Completar.
- Em [questions.ts](src/data/questions.ts), escreva a resposta correta primeiro. O app embaralha as alternativas antes da exibição.
- Para preservar o progresso salvo, mantenha os identificadores das coleções e acrescente novos cartões e perguntas ao fim das listas existentes.

## Desenvolvimento

Use Node.js 24 ou 26 e npm. Execute `npm ci` para instalar as dependências e `npm run dev` para iniciar o servidor de desenvolvimento.

| Comando | Resultado |
| --- | --- |
| `npm test` | Testa as regras de prática e valida os dados |
| `npm run build` | Gera o site em `dist/` e o arquivo independente `MemoChristus.html` |
| `npm run preview` | Abre um servidor com a última compilação |
| `npm run test:offline` | Testa a compilação local em telas de celular e computador com a rede bloqueada |

Antes do primeiro teste offline, execute `npx playwright install chromium --only-shell`. Para testar o site publicado, use `npm run test:offline -- https://bielxyz.github.io/MemoChristus/`.

No macOS, [Iniciar-na-rede.command](scripts/Iniciar-na-rede.command) serve a compilação na rede local. O modo offline do site requer HTTPS ou localhost. O arquivo `MemoChristus.html` funciona diretamente no navegador, sem servidor.

## Publicação

O [fluxo do GitHub Actions](.github/workflows/pages.yml) executa os testes de lógica, compila o projeto e publica `dist/` no GitHub Pages a cada envio para `main`. Os arquivos gerados e as dependências instaladas ficam fora do controle de versão.
