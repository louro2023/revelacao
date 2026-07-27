# Menino ou Menina?

Aplicação para familiares e amigos registrarem seus palpites para o chá revelação.
Os votos são compartilhados e sincronizados em tempo real pelo Firebase Realtime
Database.

## Executar localmente

Pré-requisito: Node.js.

```bash
npm install
npm run dev
```

A aplicação estará disponível em `http://localhost:3000`.

## Banco de dados

Os votos são armazenados no caminho `/votes` do projeto Firebase
`charevelacao-b996b`.

As regras do Realtime Database devem permitir as operações necessárias da
aplicação. Antes de publicar definitivamente, configure autenticação e regras
permanentes para evitar acesso público irrestrito.
