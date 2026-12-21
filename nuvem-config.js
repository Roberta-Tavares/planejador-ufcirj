/* Configuração da sincronização automática (opcional).
   Enquanto estiver "null", o app funciona normalmente, só com backup manual.
   Para ligar: crie um projeto no Firebase (veja NUVEM.md) e troque a linha abaixo por:
   window.NUVEM_CONFIG = { apiKey: "SUA_API_KEY", projectId: "SEU_PROJECT_ID" };
   Esses dois valores identificam o projeto e não são segredos: quem protege os dados são as regras do Firestore. */
window.NUVEM_CONFIG = null;
