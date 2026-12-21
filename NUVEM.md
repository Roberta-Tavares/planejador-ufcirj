# Sincronização automática (opcional) — passo a passo

Sem isto o app funciona normalmente, com backup manual (código, link ou arquivo). Com isto, cada pessoa cria uma conta (e-mail e senha) dentro do app e a grade acompanha em todos os aparelhos. É gratuito no plano Spark do Firebase (não troque para o plano pago).

## 1. Criar o projeto
1. Acesse https://console.firebase.google.com e entre com a sua conta Google.
2. "Adicionar projeto" → nome `planejador-ufcirj` → desative o Google Analytics → "Criar projeto".

## 2. Ativar o login por e-mail e senha
1. Menu "Criação" → **Authentication** → "Vamos começar".
2. Aba "Método de login" → **E-mail/senha** → ative a primeira opção (não precisa ativar "Link no e-mail") → Salvar.

## 3. Criar o banco e colar as regras de segurança
1. Menu "Criação" → **Firestore Database** → "Criar banco de dados".
2. Local: `southamerica-east1` (São Paulo). Modo: **produção**.
3. Aba **Regras**, apague tudo, cole o texto abaixo e clique em **Publicar**:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /usuarios/{uid} {
      allow read, delete: if request.auth != null && request.auth.uid == uid;
      allow create, update: if request.auth != null && request.auth.uid == uid
        && request.resource.data.keys().hasOnly(['dados', 'atualizado'])
        && request.resource.data.dados is string
        && request.resource.data.dados.size() < 900000;
    }
  }
}
```

Essas regras fazem cada pessoa ler e gravar somente o próprio documento. Nada mais é permitido.

## 4. Pegar os dois valores de identificação
1. Engrenagem ao lado de "Visão geral do projeto" → **Configurações do projeto**.
2. Em "Seus aplicativos", clique no ícone `</>` (Web), dê o nome `Planejador`, não marque Hosting e clique em Registrar.
3. Copie `apiKey` e `projectId` do bloco `firebaseConfig`. Não são segredos: quem protege os dados são as regras acima.

## 5. Ligar no app
No repositório público, edite `nuvem-config.js` e troque `window.NUVEM_CONFIG = null;` por:

```
window.NUVEM_CONFIG = { apiKey: "COLE_AQUI", projectId: "COLE_AQUI" };
```

Pronto: em "Salvar e sincronizar" aparece o campo de e-mail e senha.

## 6. Recomendado: restringir a chave
No Google Cloud Console (https://console.cloud.google.com, mesmo projeto) → APIs e serviços → Credenciais → a chave "Browser key" → "Restrições de aplicativos": Sites → adicione `https://roberta-tavares.github.io/*`. Em "Restrições de API", marque apenas Identity Toolkit API, Token Service API e Cloud Firestore API.

## Privacidade (importante)
Quem criar conta terá o e-mail, o nome (se digitar), as matérias, os status e o CR guardados no seu projeto Firebase. Você passa a ser responsável por esses dados (LGPD): use só para este fim, não compartilhe, e mantenha as regras acima. O app já tem o botão "Excluir conta e dados da nuvem". No console, em Authentication, você também pode remover usuários.

## Como o app sincroniza
- Ao salvar uma mudança, envia para a nuvem em alguns segundos. Ao abrir o app ou voltar a ele, busca as novidades.
- Se este aparelho e a conta tiverem versões diferentes ao mesmo tempo, o app pergunta qual manter.
- O que vem da nuvem passa pela mesma validação do código de backup antes de entrar.
