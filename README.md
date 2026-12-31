# MemoChristus

**[Abrir o MemoChristus](https://bielxyz.github.io/MemoChristus/)**

Quiz bíblico e cartões de memorização em português para celular e computador, com referências à Almeida Revista e Atualizada.

[![QR Code do MemoChristus](docs/MemoChristus-QR.png)](https://bielxyz.github.io/MemoChristus/)

## Estudar sem internet

1. Acesse o site com internet no navegador em que pretende estudar.
2. Aguarde a mensagem **Pronto para usar offline** no rodapé.
3. Guarde o link nos favoritos ou adicione o app à tela de início. Se abrir pelo ícone, faça o primeiro acesso com internet e confira o aviso também ali.
4. Abra o mesmo endereço mesmo sem rede. O quiz, os cartões, as imagens, os salvos e o progresso estão disponíveis localmente. Os links para os capítulos completos no site da SBB precisam de conexão.

Cada navegador armazena o próprio progresso. O site público, o arquivo independente e o antigo servidor da rede local usam armazenamentos separados. Limpar os dados do site remove o progresso e a cópia offline. Uma nova versão pode ser baixada quando você estiver online e entra em uso depois que todas as abas antigas do aplicativo forem fechadas.

## Praticar

- **Quiz bíblico** tem 48 perguntas. Escolha uma rodada de 5 ou 10, de toda a Bíblia ou de um dos quatro temas. Cada resposta mostra a explicação e o link para o capítulo. Você pode refazer apenas as perguntas que errou.
- **Memorização** tem 51 cartões distribuídos em seis coleções. Em Cartões, tente responder antes de revelar a resposta. Marque o que precisa rever e pratique esses itens no final. Em Completar, digite a palavra ou expressão que falta. Letras maiúsculas e acentos são opcionais.
- **Progresso** reúne resultados dos quizzes, cartões memorizados e dias de prática. A primeira resposta do dia ou avaliação de um cartão conta para a sequência. O versículo do dia alterna entre onze passagens, começando pelo Salmo 23.
- **Meus salvos** fica no menu de perfil. Use o marcador no versículo do dia ou em um cartão para guardá-lo.

## Conteúdo e fontes

As referências remetem à [Almeida Revista e Atualizada](https://www.sbb.org.br/almeida-revista-e-atualizada) © 1993 Sociedade Bíblica do Brasil. No aplicativo, os cartões diferenciam versículo, trecho da ARA, palavra-chave e resumo. As perguntas, os resumos e as explicações foram escritos para o estudo. A numeração dos Dez Mandamentos segue a leitura de [Êxodo 20](https://www.sbb.org.br/biblia/ARA/EXO.20) que trata separadamente as proibições de outros deuses e do culto a imagens, agrupando a cobiça em um só mandamento. A divisão varia conforme a tradição.

O código utiliza React, Vite, TypeScript e ícones Lucide. As fontes DM Sans e Lora são locais. Os arquivos de arte e os prompts usados na ferramenta integrada estão em [Ilustrações](ILUSTRACOES.md).

## Desenvolvimento e publicação

Use Node.js 24 ou 26 e npm. Para iniciar localmente, execute `npm ci` e `npm run dev`. Para validar a versão de produção, execute os comandos abaixo.

```sh
npm test
npm run build
npx playwright install chromium --only-shell
npm run test:offline
```

O teste offline serve a compilação local em um subdiretório como o do GitHub Pages. Para testar o site publicado, use `npm run test:offline -- https://bielxyz.github.io/MemoChristus/`.

O [fluxo de publicação](.github/workflows/pages.yml) testa e compila o projeto a cada envio para `main` e publica a pasta `dist/` pelo GitHub Actions. A compilação também gera o arquivo independente `MemoChristus.html`, que pode ser aberto diretamente sem um servidor. No macOS, `Iniciar-na-rede.command` serve a compilação em rede local para testes. O modo offline do site requer HTTPS ou localhost.

Edite os cartões em `src/collections.ts` e as perguntas em `src/questions.ts`. Cada cartão usa um par de asteriscos para marcar a lacuna. A primeira opção de uma pergunta é a resposta correta e o app embaralha a ordem antes de exibi-la.
