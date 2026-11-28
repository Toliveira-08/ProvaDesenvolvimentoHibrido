# Catalogo - Prova A2 de Desenvolvimento Hibrido

App Expo herdado de outra equipe. Ele lista produtos da API https://dummyjson.com/products,
mostra o detalhe de cada produto com avaliacoes salvas no Firebase (Firestore) e permite favoritar.
A equipe saiu e o app nao roda mais.

## Aluno

- Nome: Thiago Oliveira Gonçalves Soares
- Matricula: 1250120429

## Como rodar

```bash
npm install
npx expo start
```

Depois abra no navegador (tecla `w`), no emulador Android (tecla `a`) ou no Expo Go pelo QR Code.

## Questao 1 - Defeitos que impediam o app de funcionar

| Arquivo | O que estava errado | Como corrigi |
|---|---|---|
| `App.js` | Importava `./src/screens/ProdutoScreen`, arquivo que nao existe (a tela se chama `DetalheScreen.js`). O bundle falhava com "Unable to resolve" e o app nao abria. | Corrigi o import e o `component` da rota "Detalhe" para `DetalheScreen`. |
| `App.js` | O `FavoritosProvider` nao envolvia o app, entao `useFavoritos()` retornava `null` e a `ListaScreen` quebrava ("Cannot destructure property 'favoritos'"). Os favoritos tambem nao eram salvos/carregados. | Envolvi o `NavigationContainer` com `<FavoritosProvider>`. Agora os favoritos sao salvos no AsyncStorage e continuam depois de fechar e abrir. |
| `ListaScreen.js` / `DetalheScreen.js` | A lista enviava o parametro `{ id }`, mas o detalhe lia `route.params.produtoId`, que vinha `undefined`, e o produto nao carregava. | Padronizei o nome: a lista envia `{ produtoId: item.id }` e o detalhe le `route.params \|\| {}` para nao quebrar sem parametros. |

## Questao 2 - Avaliacoes no Firebase

- ID do meu projeto Firebase: `prova-dh-thiago-oliveira`
- Colecao `avaliacoes` no Cloud Firestore com os campos `produtoId` (numero), `nota` (1 a 5) e `comentario` (texto).
- Regras: leitura liberada apenas na colecao `avaliacoes`; escrita bloqueada pelo app (as avaliacoes foram cadastradas pelo console).

## Questao 4 - Problemas escondidos

| Arquivo | Problema | Risco | Como corrigi |
|---|---|---|---|
| `src/screens/DetalheScreen.js` | O `setInterval` era criado no `useEffect` sem funcao de limpeza. Cada vez que a tela abria, um timer novo era criado e nunca parado (no print, varias requisicoes para `/products/1` se acumulando). | Robustez: vazamento de memoria, requisicoes infinitas e cada vez mais frequentes (consumo de bateria, dados e limite da API) e `setState` em tela ja desmontada. | Guardei o id do timer e retornei `() => clearInterval(intervalo)` no `useEffect`. |
| `src/services/sessao.js` | O token de sessao (que inclui o e-mail do usuario) era salvo no `AsyncStorage`, que nao e criptografado (na web aparece em texto puro no Local Storage). | Seguranca: qualquer script na pagina (ex.: XSS) ou pessoa com acesso ao dispositivo pode ler e roubar o token e o e-mail, sequestrando a sessao. | No celular passei a usar o `expo-secure-store` (armazenamento criptografado, ja estava no `package.json`); na web, onde o SecureStore nao existe, o token fica so em memoria e nao e gravado no Local Storage. |
