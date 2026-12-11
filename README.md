# Estudo CLT

Página web de estudo da CLT com:

- **Treino comentado**: uma questão por vez; depois de responder, cada alternativa mostra por que está certa ou errada.
- **Simulado**: com cronômetro opcional; a correção comentada aparece só no final, com nota e temas a reforçar.
- **Caderno de erros**: toda questão errada fica guardada até você acertá-la.
- **Glossário**: 99 termos com definição, artigo da lei e dica de prova, com busca e modo flashcard.
- **Fichas por tema**: 11 resumos explicados com pontos-chave e pegadinhas, incluindo uma ficha de **atualizações até dezembro de 2026**.

São 65 questões originais em 17 temas (relação de emprego, contratos, jornada, férias, remuneração, extinção, estabilidades, direito coletivo, processo, recursos, execução e outros).

## Como usar

Não precisa instalar nada.

1. Descompacte o `.zip`.
2. Abra o arquivo `index.html` no navegador (dois cliques).

Funciona sem internet. O progresso fica salvo no próprio navegador (localStorage). Se trocar de navegador ou computador, ele começa do zero.

### Publicar na internet (opcional, gratuito)

- **Netlify Drop**: arraste a pasta para https://app.netlify.com/drop
- **GitHub Pages**: suba a pasta num repositório e ative Pages em *Settings → Pages*.

## Estrutura

```
estudo-clt/
├── index.html          página principal
├── css/style.css       visual
├── js/app.js           lógica (JavaScript puro, sem dependências)
└── data/
    ├── questoes.js     banco de questões
    ├── glossario.js    glossário
    └── temas.js        fichas por tema
```

## Como adicionar questões

Abra `data/questoes.js` e copie um bloco no mesmo formato:

```js
{
  id: "q66",                       // único
  tema: "Férias",                  // um tema existente cria filtro automático
  artigos: "Art. 130",
  nivel: "básico",                 // básico | intermediário | avançado
  enunciado: "Texto da pergunta...",
  alternativas: [
    { t: "Texto da alternativa A", c: "Comentário: por que está certa/errada" },
    { t: "Texto da alternativa B", c: "..." },
    { t: "Texto da alternativa C", c: "..." },
    { t: "Texto da alternativa D", c: "..." }
  ],
  correta: 0,                      // índice da certa (0 = primeira)
  explicacao: "Resumo para fixar."
}
```

As alternativas são embaralhadas a cada tentativa, então a ordem em que você escreve não importa. Termos do glossário (`data/glossario.js`) e fichas (`data/temas.js`) seguem a mesma lógica.

## Sobre o conteúdo

- Questões, comentários, glossário e fichas são **textos originais**, escritos a partir do texto da CLT, da Constituição, de súmulas do TST e de decisões do STF. **Não reproduzem** o livro *CLT Comentada* (Mauro Schiavi) nem questões oficiais da OAB/FGV. Use-os junto com o livro, seguindo os mesmos artigos.
- A 3ª edição do livro trabalha com a legislação até 2022. O material inclui mudanças posteriores, como a **EC 141/2026** (fim da escala 6x1: 42h semanais a partir de 16/12/2026 e 40h a partir de 16/12/2027), a **Lei 15.371/2026** (licença-paternidade progressiva) e a **Lei 14.611/2023** (igualdade salarial).
- Conteúdo revisado até **dezembro de 2026**. A legislação muda: confira sempre o texto vigente no Planalto (planalto.gov.br) e o **edital** do seu exame, que informa até que data a legislação é cobrada.
- Material de estudo, não é aconselhamento jurídico.
