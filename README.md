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

- ID do meu projeto Firebase:

## Questao 4 - Problemas escondidos

| Arquivo | Problema | Risco | Como corrigi |
|---|---|---|---|
| | | | |
