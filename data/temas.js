/*
 * Fichas de contexto — resumos explicados por tema.
 * Campos: id, titulo, artigos, resumo, pontos (lista), pegadinhas (lista)
 */
window.TEMAS = [
  {
    id: "relacao", titulo: "Relação de emprego", artigos: "Arts. 2º, 3º, 9º, 10, 10-A, 442-B, 448, 448-A",
    resumo: "Tudo começa aqui: saber quando existe um empregado. A CLT não olha para o nome do contrato, e sim para como o trabalho acontece de fato.",
    pontos: [
      "Requisitos do empregado (art. 3º): pessoa física, pessoalidade, não eventualidade, onerosidade e subordinação. Sigla: SHOPP.",
      "Empregador assume os riscos da atividade (alteridade), admite, paga e dirige o trabalho (art. 2º).",
      "Grupo econômico (art. 2º, §§ 2º e 3º): exige interesse integrado, comunhão de interesses e atuação conjunta. Responsabilidade solidária.",
      "Sucessão (arts. 10, 448, 448-A): contratos continuam; responde o sucessor; sucedida só em caso de fraude.",
      "Sócio retirante (art. 10-A): subsidiário, depois da empresa e dos sócios atuais, só em ações ajuizadas até 2 anos após sair.",
      "Autônomo (art. 442-B): válido se for autonomia real; havendo subordinação, prevalece a realidade (art. 9º)."
    ],
    pegadinhas: [
      "Exclusividade NÃO é requisito do vínculo.",
      "Mesmos sócios, sozinhos, não formam grupo econômico.",
      "‘Mais de 2 dias por semana’ é critério do doméstico (LC 150), não do empregado comum."
    ]
  },
  {
    id: "contratos", titulo: "Contratos de trabalho", artigos: "Arts. 442 a 456-A; 58-A; 452-A; 471 a 476-A",
    resumo: "O contrato pode ser tácito ou expresso, verbal ou escrito, por prazo determinado ou indeterminado. A regra é o prazo indeterminado (princípio da continuidade).",
    pontos: [
      "Prazo determinado: máximo 2 anos (art. 445), uma prorrogação (art. 451), intervalo de 6 meses para novo contrato a prazo (art. 452).",
      "Experiência: máximo 90 dias, uma prorrogação dentro desse total.",
      "Intermitente (art. 452-A): convocação com 3 dias corridos; resposta em 1 dia útil; silêncio = recusa.",
      "Tempo parcial (art. 58-A): até 30h semanais sem extras, ou até 26h com até 6 extras.",
      "Hipersuficiente (art. 444, p.u.): diploma superior + salário ≥ 2× teto do RGPS.",
      "Interrupção: não trabalha, recebe. Suspensão: não trabalha, não recebe. Suspensão disciplinar > 30 dias = rescisão injusta (art. 474)."
    ],
    pegadinhas: [
      "Respeitar os 90 dias da experiência não basta: duas prorrogações tornam o contrato indeterminado.",
      "A regra de tempo parcial com 25h é anterior a 2017.",
      "Primeiros 15 dias de doença = interrupção, não suspensão."
    ]
  },
  {
    id: "jornada", titulo: "Jornada, horas extras e intervalos", artigos: "Arts. 4º, 58 a 75; EC 141/2026",
    resumo: "Duração do trabalho é um dos temas mais cobrados. A Reforma de 2017 mudou muita coisa (horas in itinere, intervalo suprimido, banco de horas) e a EC 141/2026 mudou o limite semanal.",
    pontos: [
      "Limite diário: 8h. Limite semanal: 44h até 15/12/2026; 42h a partir de 16/12/2026; 40h a partir de 16/12/2027 (EC 141/2026).",
      "Horas extras: até 2 por dia, adicional mínimo de 50% (art. 59).",
      "Banco de horas: mesmo mês (acordo tácito), até 6 meses (individual escrito), até 1 ano (norma coletiva).",
      "12x36 (art. 59-A): acordo individual escrito ou norma coletiva; DSR e feriados compensados.",
      "Noturno urbano: 22h–5h, +20%, hora de 52’30”. Prorrogação após jornada noturna integral mantém o adicional (Súmula 60, II).",
      "Intrajornada: >6h = 1h a 2h; >4h até 6h = 15 min. Supressão: só o tempo suprimido, +50%, indenizatório (art. 71, § 4º).",
      "Interjornada: 11h (art. 66).",
      "Excluídos do controle (art. 62): externos incompatíveis com controle, gerentes com +40%, teletrabalho por produção/tarefa."
    ],
    pegadinhas: [
      "Horas in itinere não existem mais (art. 58, § 2º).",
      "Intervalo pode ser reduzido por norma coletiva até 30 min (611-A, III); intervalo NÃO é ‘norma de saúde’ para o 611-B.",
      "Teletrabalho por jornada tem controle e horas extras."
    ]
  },
  {
    id: "ferias", titulo: "Férias", artigos: "Arts. 129 a 153",
    resumo: "Após 12 meses (período aquisitivo), o empregado tem direito a férias, que o empregador concede nos 12 meses seguintes (período concessivo), com o terço constitucional.",
    pontos: [
      "Faltas injustificadas (art. 130): até 5 → 30 dias; 6–14 → 24; 15–23 → 18; 24–32 → 12; mais de 32 → perde.",
      "Fracionamento (art. 134, § 1º): até 3 períodos, com concordância; um ≥ 14 dias, os demais ≥ 5.",
      "Não podem começar nos 2 dias que antecedem feriado ou DSR (art. 134, § 3º).",
      "Abono pecuniário (art. 143): 1/3, pedido até 15 dias antes do fim do período aquisitivo.",
      "Pagamento: até 2 dias antes do início (art. 145).",
      "Concessão fora do período concessivo: dobro (art. 137)."
    ],
    pegadinhas: [
      "A Súmula 450 do TST (dobra por atraso no pagamento) foi declarada inconstitucional pelo STF (ADPF 501).",
      "Abono pecuniário ≠ terço constitucional.",
      "Perda (art. 133): benefício previdenciário por mais de 6 meses, mesmo descontínuos."
    ]
  },
  {
    id: "remuneracao", titulo: "Salário e remuneração", artigos: "Arts. 457 a 467; 192 e 193",
    resumo: "Remuneração = salário + gorjetas. A grande pergunta das provas é: a verba integra ou não integra? Isso define reflexos em férias, 13º, FGTS etc.",
    pontos: [
      "Integram o salário: importância fixa, gratificações legais e comissões (art. 457, § 1º).",
      "Não integram (art. 457, § 2º): ajuda de custo, auxílio-alimentação (não em dinheiro), diárias, prêmios e abonos.",
      "Salário-utilidade (art. 458): o que é fornecido PELO trabalho. Não são salário (§ 2º): vestuário de trabalho, educação, transporte, saúde, seguros, previdência privada, vale-cultura.",
      "Equiparação (art. 461): mesma função, igual valor, mesmo estabelecimento, diferença ≤ 4 anos na empresa e ≤ 2 na função.",
      "Descontos (art. 462): dano doloso sempre; culposo só com acordo.",
      "Periculosidade 30% do salário-base; insalubridade 40/20/10%; não cumulam."
    ],
    pegadinhas: [
      "Gorjeta integra a remuneração, mas não é salário.",
      "Gratificação de função não incorpora, qualquer que seja o tempo (art. 468, § 2º).",
      "Multa por discriminação salarial: 10× o novo salário, em dobro na reincidência (art. 461, § 7º, Lei 14.611/2023)."
    ]
  },
  {
    id: "alteracao", titulo: "Alteração do contrato e teletrabalho", artigos: "Arts. 468 a 470; 75-A a 75-F",
    resumo: "Alterações só valem com mútuo consentimento e sem prejuízo ao empregado (art. 468). O teletrabalho tem regras próprias de alteração de regime.",
    pontos: [
      "Reversão ao cargo efetivo não é alteração unilateral (art. 468, § 1º).",
      "Transferência = mudança de domicílio. Provisória: adicional ≥ 25%. Despesas: empregador.",
      "Teletrabalho: prestação preponderantemente ou não fora da empresa; ir à empresa, mesmo com habitualidade, não descaracteriza.",
      "Presencial → teletrabalho: mútuo acordo. Teletrabalho → presencial: o empregador pode determinar, com transição mínima de 15 dias.",
      "Equipamentos do teletrabalho: contrato escrito; não são salário."
    ],
    pegadinhas: [
      "Adicional de 25% é só para transferência PROVISÓRIA.",
      "Nem todo teletrabalhador está fora do controle de jornada: só o por produção ou tarefa."
    ]
  },
  {
    id: "extincao", titulo: "Extinção do contrato", artigos: "Arts. 477 a 491",
    resumo: "Cada forma de extinção gera verbas diferentes. Monte uma tabela mental: sem justa causa, pedido de demissão, justa causa, rescisão indireta, culpa recíproca e distrato.",
    pontos: [
      "Prazo das rescisórias: 10 dias do término; atraso = multa de um salário (art. 477, §§ 6º e 8º).",
      "Justa causa (art. 482): tipicidade, gravidade, imediatidade, nexo causal, proporcionalidade, sem dupla punição.",
      "Rescisão indireta (art. 483): nas alíneas ‘d’ e ‘g’ pode continuar trabalhando.",
      "Culpa recíproca: metade do aviso, 13º e férias proporcionais; FGTS 20%.",
      "Distrato (art. 484-A): metade do aviso indenizado e da multa (20%); saque de 80%; sem seguro-desemprego.",
      "Aviso prévio: 30 dias + 3 por ano completo, até 90 (Lei 12.506/2011)."
    ],
    pegadinhas: [
      "Indisciplina (ordem geral) ≠ insubordinação (ordem pessoal).",
      "Abandono de emprego: presunção após 30 dias (Súmula 32).",
      "Dispensa em massa: a CLT dispensa autorização sindical, mas o STF exige diálogo prévio com o sindicato (Tema 638)."
    ]
  },
  {
    id: "estabilidades", titulo: "Estabilidades e garantias de emprego", artigos: "ADCT, art. 10; arts. 391-A, 543, 853; Lei 8.213, art. 118",
    resumo: "Garantias provisórias impedem a dispensa sem justa causa durante certo período. Decore o início e o fim de cada uma.",
    pontos: [
      "Gestante: da confirmação da gravidez até 5 meses após o parto; vale no aviso prévio (391-A).",
      "Dirigente sindical: do registro da candidatura até 1 ano após o mandato; dispensa só com inquérito.",
      "Cipeiro (empregado eleito): do registro da candidatura até 1 ano após o mandato (ADCT, art. 10, II, ‘a’).",
      "Acidentário: 12 meses após a cessação do auxílio-doença acidentário (art. 118 da Lei 8.213).",
      "Inquérito para apuração de falta grave: 30 dias da suspensão do empregado (art. 853)."
    ],
    pegadinhas: [
      "Desconhecimento da gravidez pelo empregador não afasta a garantia.",
      "Estabilidade acidentária vale também no contrato por prazo determinado (Súmula 378, III)."
    ]
  },
  {
    id: "coletivo", titulo: "Direito coletivo", artigos: "Arts. 510-A, 578, 579, 611 a 625",
    resumo: "Após 2017, a negociação coletiva ganhou força para prevalecer sobre a lei, dentro de limites. O STF validou esse modelo (Tema 1046).",
    pontos: [
      "Convenção: sindicato × sindicato. Acordo: sindicato × empresa(s). O acordo prevalece (art. 620).",
      "Vigência máxima de 2 anos; ultratividade vedada (art. 614, § 3º).",
      "611-A (pode): jornada, banco de horas anual, intervalo ≥ 30 min, enquadramento de insalubridade, teletrabalho, plano de cargos…",
      "611-B (não pode): FGTS, 13º, salário mínimo, férias e terço, normas de saúde e segurança, licença-maternidade…",
      "Contribuição sindical: facultativa. Contribuição assistencial: pode alcançar não filiados, com direito de oposição (Tema 935).",
      "Comissão de representantes: empresas com mais de 200 empregados."
    ],
    pegadinhas: [
      "Regras sobre duração do trabalho e intervalos não são normas de saúde e segurança para o 611-B (parágrafo único).",
      "A antiga lógica de ‘norma mais favorável’ entre acordo e convenção foi substituída pelo art. 620."
    ]
  },
  {
    id: "processo", titulo: "Processo do trabalho", artigos: "Arts. 651 a 899",
    resumo: "Na prova, processo do trabalho cai muito em prazos, audiência, honorários, gratuidade e recursos. Diferencie sempre a regra da CLT da regra do CPC.",
    pontos: [
      "Competência territorial: local da prestação de serviços (art. 651). Exceção de incompetência: 5 dias da notificação (art. 800).",
      "Inicial: pedido certo, determinado e com valor (art. 840, § 1º).",
      "Ausência do reclamante: arquivamento e custas (mesmo gratuito, salvo justificativa em 15 dias). Ausência do reclamado: revelia.",
      "Preposto não precisa ser empregado (art. 843, § 3º).",
      "Honorários: 5% a 15% (art. 791-A). Gratuidade: até 40% do teto do RGPS (art. 790, § 3º).",
      "Testemunhas: ordinário 3; sumaríssimo 2; inquérito 6.",
      "Prazos em dias úteis (art. 775). Recursos: 8 dias. Embargos de declaração: 5 dias.",
      "Depósito recursal: metade para ME/EPP/MEI/doméstico/sem fins lucrativos; isento para gratuidade/filantrópicas/recuperação judicial.",
      "Execução de ofício só sem advogado (art. 878). Embargos à execução: 5 dias após a garantia (art. 884)."
    ],
    pegadinhas: [
      "Jus postulandi não alcança TST, rescisória, cautelar e mandado de segurança (Súmula 425).",
      "Prescrição quinquenal conta do ajuizamento, não da dispensa.",
      "ADI 5766: o STF derrubou o uso dos créditos do processo para pagar honorários do beneficiário da gratuidade, mas manteve as custas no arquivamento."
    ]
  },
  {
    id: "atualizacoes", titulo: "Atualizações posteriores ao livro (até dez/2026)", artigos: "EC 141/2026; Lei 15.371/2026; Lei 14.611/2023; decisões do STF",
    resumo: "A 3ª edição do livro trabalha com as leis até 2022. Estas mudanças vieram depois e podem aparecer em provas recentes. Sempre confira o edital: ele diz até que data a legislação será cobrada.",
    pontos: [
      "EC 141/2026 (promulgada em 16/10/2026): fim da escala 6x1 como regra; dois dias de repouso semanal e limite de 42h a partir de 16/12/2026; 40h a partir de 16/12/2027; 8h diárias mantidas; sem redução salarial.",
      "EC 141/2026 criou o ‘ultrassuficiente’ (diploma superior + remuneração ≥ 2,5× o teto do RGPS), excluído das regras de duração e controle de jornada.",
      "Lei 15.371/2026: licença-paternidade de 10 dias a partir de 1º/1/2027, 15 em 2028 e 20 a partir de 2029, com salário-paternidade pago pela Previdência.",
      "Lei 14.611/2023: igualdade salarial entre mulheres e homens; multa de 10× o novo salário por discriminação (art. 461, § 7º).",
      "STF: Tema 1046 (negociado sobre legislado), ADI 5766 (gratuidade e honorários), ADPF 501 (Súmula 450 inconstitucional), ADIs 6050/6069/6082 (dano extrapatrimonial orientativo), Tema 935 (contribuição assistencial), Tema 638 (dispensa em massa)."
    ],
    pegadinhas: [
      "Questões antigas de bancos de questões podem trazer o limite de 44h semanais como resposta: confira a data da prova e do edital.",
      "Hipersuficiente (CLT, 2×) ≠ ultrassuficiente (EC 141/2026, 2,5×)."
    ]
  }
];
