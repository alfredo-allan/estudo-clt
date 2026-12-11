/*
 * Banco de questões — Estudo CLT
 * Questões ORIGINAIS, elaboradas a partir do texto da CLT, da CF/88,
 * de súmulas do TST e de decisões do STF. Não reproduzem o livro de
 * Mauro Schiavi nem questões oficiais da FGV/OAB.
 *
 * Formato de cada questão:
 *  id, tema, artigos, nivel ('básico' | 'intermediário' | 'avançado'),
 *  enunciado, alternativas: [{ t: texto, c: comentário do porquê }],
 *  correta: índice (0..3) da alternativa certa, explicacao: resumo final.
 *  As alternativas são embaralhadas pelo app a cada tentativa.
 */
window.QUESTOES = [
  /* ============ RELAÇÃO DE EMPREGO ============ */
  {
    id: "q01", tema: "Relação de emprego", artigos: "Arts. 2º e 3º", nivel: "básico",
    enunciado: "Carlos dirige o carro de uma empresária três vezes por semana há dois anos, sempre ele mesmo, recebendo por dia trabalhado e cumprindo os horários e rotas que ela define. Não há contrato escrito. À luz da CLT, é correto afirmar que:",
    alternativas: [
      { t: "Há relação de emprego, pois estão presentes pessoalidade, não eventualidade, onerosidade e subordinação.", c: "Correta. Os requisitos do art. 3º estão todos presentes: é pessoa física, trabalha pessoalmente, de forma habitual, mediante pagamento e sob ordens. A falta de contrato escrito não importa — o contrato pode ser tácito (art. 442)." },
      { t: "Não há vínculo, porque Carlos não trabalha com exclusividade para a empresária.", c: "Errada. Exclusividade NÃO é requisito da relação de emprego. Uma pessoa pode ter mais de um emprego." },
      { t: "Não há vínculo, porque o pagamento por dia descaracteriza a onerosidade.", c: "Errada. Onerosidade é a contraprestação econômica; a forma de cálculo (dia, hora, tarefa) é irrelevante." },
      { t: "Só haveria vínculo se o contrato fosse escrito e anotado em CTPS.", c: "Errada. O contrato de trabalho pode ser tácito ou verbal (art. 442 e 443). A CTPS é obrigação do empregador, não requisito de existência do vínculo." }
    ],
    correta: 0,
    explicacao: "Memorize os requisitos do art. 3º com a sigla SHOPP: Subordinação, Habitualidade (não eventualidade), Onerosidade, Pessoalidade e Pessoa física. Exclusividade e contrato escrito não são requisitos."
  },
  {
    id: "q02", tema: "Relação de emprego", artigos: "Art. 442-B", nivel: "intermediário",
    enunciado: "Uma empresa contratou um designer como autônomo, com todas as formalidades legais e cláusula de exclusividade. Na prática, ele cumpre horário fixo, recebe ordens diárias do gerente e sofre advertências. Sobre o caso:",
    alternativas: [
      { t: "A contratação como autônomo afasta o vínculo de qualquer forma, por força do art. 442-B.", c: "Errada. O art. 442-B protege a contratação autônoma VERDADEIRA. Se há subordinação na prática, prevalece a realidade." },
      { t: "A cláusula de exclusividade, por si só, gera o vínculo de emprego.", c: "Errada. O art. 442-B admite autônomo com ou sem exclusividade. O que gera vínculo é a subordinação jurídica." },
      { t: "Pode ser reconhecido vínculo de emprego, pois a subordinação efetiva atrai o princípio da primazia da realidade.", c: "Correta. Horário fixo, ordens diárias e poder disciplinar (advertências) revelam subordinação. O rótulo do contrato não vence os fatos (art. 9º: atos que visem fraudar a CLT são nulos)." },
      { t: "O vínculo só pode ser reconhecido se o designer trabalhar mais de cinco dias por semana.", c: "Errada. Não existe número mínimo de dias na CLT para caracterizar o emprego comum (essa ideia de ‘mais de 2 dias’ é do doméstico, LC 150/2015)." }
    ],
    correta: 2,
    explicacao: "Primazia da realidade + art. 9º da CLT: o que vale é como o trabalho acontece. O art. 442-B não ‘blinda’ contratos que escondem subordinação."
  },
  {
    id: "q03", tema: "Relação de emprego", artigos: "Art. 2º, §§ 2º e 3º", nivel: "intermediário",
    enunciado: "As empresas Alfa e Beta têm os mesmos sócios, mas atuam em ramos distintos, com gestão e clientes independentes. Um empregado de Alfa pretende responsabilizar Beta por suas verbas, alegando grupo econômico. Segundo a CLT:",
    alternativas: [
      { t: "A mera identidade de sócios basta para caracterizar o grupo econômico.", c: "Errada. O § 3º do art. 2º diz expressamente o contrário: a mera identidade de sócios NÃO caracteriza grupo econômico." },
      { t: "É preciso demonstrar interesse integrado, efetiva comunhão de interesses e atuação conjunta das empresas.", c: "Correta. É o que exige o § 3º do art. 2º (incluído pela Reforma de 2017). Presentes esses elementos, as empresas respondem solidariamente (§ 2º)." },
      { t: "Grupo econômico só existe quando há uma empresa controladora formal (holding).", c: "Errada. Desde 2017 a CLT admite também o grupo por coordenação: empresas que guardam autonomia, mas atuam integradas (§ 2º)." },
      { t: "Configurado o grupo, a responsabilidade de Beta seria subsidiária.", c: "Errada. A responsabilidade no grupo econômico é SOLIDÁRIA (art. 2º, § 2º)." }
    ],
    correta: 1,
    explicacao: "Grupo econômico = interesse integrado + comunhão de interesses + atuação conjunta. Consequência: responsabilidade solidária. Sócios iguais, sozinhos, não bastam."
  },
  {
    id: "q04", tema: "Relação de emprego", artigos: "Arts. 10, 448 e 448-A", nivel: "intermediário",
    enunciado: "A padaria Pão Bom foi vendida para outro grupo, que manteve o ponto, os equipamentos e os empregados. Um ex-empregado ajuizou ação cobrando horas extras do período anterior à venda. Não há prova de fraude. Quem responde?",
    alternativas: [
      { t: "Somente a empresa sucedida (antiga dona), pois as horas extras são anteriores à venda.", c: "Errada. Na sucessão, as obrigações trabalhistas, inclusive as antigas, passam ao sucessor (art. 448-A)." },
      { t: "O sucessor e a sucedida, sempre de forma solidária.", c: "Errada. A sucedida só responde solidariamente se ficar comprovada FRAUDE na transferência (art. 448-A, parágrafo único)." },
      { t: "O sucessor (novo dono), já que a mudança na propriedade não afeta os contratos de trabalho.", c: "Correta. Arts. 10 e 448: a alteração na propriedade ou estrutura jurídica não afeta direitos adquiridos nem contratos. O art. 448-A atribui a responsabilidade ao sucessor." },
      { t: "Ninguém, pois a venda extingue os contratos e as dívidas anteriores.", c: "Errada. A sucessão não extingue os contratos — esse é justamente o ponto central dos arts. 10 e 448 (princípio da continuidade)." }
    ],
    correta: 2,
    explicacao: "Sucessão trabalhista: responde o SUCESSOR. A SUCEDIDA só entra (solidariamente) se houver fraude comprovada."
  },
  {
    id: "q05", tema: "Relação de emprego", artigos: "Art. 10-A", nivel: "avançado",
    enunciado: "Mariana deixou a sociedade de uma empresa e a alteração foi averbada em janeiro de 2023. Em março de 2026, um ex-empregado ajuizou ação relativa a período em que ela ainda era sócia. Sobre a responsabilidade de Mariana:",
    alternativas: [
      { t: "Responde solidariamente com a empresa, em qualquer hipótese.", c: "Errada. Em regra, a responsabilidade do sócio retirante é SUBSIDIÁRIA; só é solidária se houver fraude na alteração societária (art. 10-A, parágrafo único)." },
      { t: "Responde subsidiariamente, antes dos sócios atuais.", c: "Errada. A ordem de preferência é: 1º empresa devedora; 2º sócios atuais; 3º sócios retirantes." },
      { t: "Responde subsidiariamente, mas apenas em ações ajuizadas até 5 anos após a averbação.", c: "Errada. O prazo é de 2 anos, não 5." },
      { t: "Não responde, pois a ação foi ajuizada mais de 2 anos depois de averbada a sua saída.", c: "Correta. O art. 10-A limita a responsabilidade do sócio retirante às ações ajuizadas até dois anos depois de averbada a modificação do contrato social. Janeiro/2023 → limite em janeiro/2025." }
    ],
    correta: 3,
    explicacao: "Sócio retirante: subsidiário, último da fila (empresa → sócios atuais → retirantes), e só em ações ajuizadas até 2 anos após a averbação da saída. Fraude = solidário."
  },
  {
    id: "q06", tema: "Relação de emprego", artigos: "Art. 7º, ‘a’; LC 150/2015", nivel: "básico",
    enunciado: "Joana trabalha como cuidadora na residência de uma família, quatro dias por semana, sem finalidade lucrativa para os empregadores. Qual o regime jurídico aplicável?",
    alternativas: [
      { t: "CLT integralmente, como qualquer empregado urbano.", c: "Errada. O art. 7º, ‘a’, da CLT exclui os domésticos da sua aplicação direta. A CLT só se aplica de forma subsidiária (art. 19 da LC 150)." },
      { t: "Lei Complementar 150/2015 (empregado doméstico), aplicando-se a CLT apenas subsidiariamente.", c: "Correta. Trabalho pessoal, oneroso, subordinado, para pessoa ou família, no âmbito residencial, sem fins lucrativos e por MAIS de 2 dias por semana = doméstico (art. 1º da LC 150)." },
      { t: "Trabalho autônomo, pois não há empresa envolvida.", c: "Errada. O empregador doméstico é pessoa física ou família, não precisa ser empresa." },
      { t: "Diarista sem vínculo, porque o trabalho não é diário.", c: "Errada. Diarista é quem trabalha até 2 dias por semana. Com 4 dias, há vínculo doméstico." }
    ],
    correta: 1,
    explicacao: "Doméstico: mais de 2 dias por semana, âmbito residencial, sem finalidade lucrativa. Regido pela LC 150/2015; a CLT entra só subsidiariamente."
  },

  /* ============ CONTRATOS ============ */
  {
    id: "q07", tema: "Contratos de trabalho", artigos: "Arts. 445 e 451", nivel: "básico",
    enunciado: "Uma loja contratou Pedro por experiência de 30 dias, prorrogou por mais 30 e, em seguida, por outros 30 dias. Qual a consequência?",
    alternativas: [
      { t: "Nenhuma: o total de 90 dias respeita o limite legal.", c: "Errada. Respeitar o total de 90 dias não basta; a lei também limita o número de prorrogações." },
      { t: "O contrato passa a vigorar por prazo indeterminado, pois só se admite uma prorrogação.", c: "Correta. O art. 451 diz que o contrato por prazo determinado prorrogado mais de uma vez passa a vigorar sem determinação de prazo." },
      { t: "O contrato é nulo e Pedro não tem direito a verbas.", c: "Errada. Não há nulidade: a sanção é a conversão em contrato por prazo indeterminado, que favorece o trabalhador." },
      { t: "A loja deve pagar multa de um salário, mantendo o contrato por experiência.", c: "Errada. Não há essa multa; a consequência legal é a indeterminação do prazo." }
    ],
    correta: 1,
    explicacao: "Experiência: máximo 90 dias (art. 445, parágrafo único) e UMA prorrogação (art. 451). Ex.: 45+45 pode; 30+30+30 vira prazo indeterminado."
  },
  {
    id: "q08", tema: "Contratos de trabalho", artigos: "Arts. 443, § 3º, e 452-A", nivel: "intermediário",
    enunciado: "Sobre o contrato de trabalho intermitente, assinale a alternativa correta:",
    alternativas: [
      { t: "O empregador deve convocar o empregado com, no mínimo, 3 dias corridos de antecedência, e o silêncio do empregado por 1 dia útil presume recusa.", c: "Correta. É a regra do art. 452-A, §§ 1º e 2º." },
      { t: "A recusa da convocação descaracteriza a subordinação e extingue o contrato.", c: "Errada. O § 3º do art. 452-A diz que a recusa da oferta NÃO descaracteriza a subordinação." },
      { t: "O intermitente pode receber valor-hora inferior ao do salário mínimo, por ser eventual.", c: "Errada. O valor-hora não pode ser inferior ao valor-hora do salário mínimo nem ao dos demais empregados na mesma função (art. 452-A, caput)." },
      { t: "O trabalho intermitente foi declarado inconstitucional pelo STF.", c: "Errada. O STF, ao julgar as ADIs sobre o tema (como a ADI 5826), considerou o contrato intermitente constitucional." }
    ],
    correta: 0,
    explicacao: "Intermitente: convocação com 3 dias CORRIDOS; resposta em 1 dia ÚTIL; silêncio = recusa; recusa não quebra a subordinação."
  },
  {
    id: "q09", tema: "Contratos de trabalho", artigos: "Art. 58-A", nivel: "intermediário",
    enunciado: "Considera-se trabalho em regime de tempo parcial, segundo a CLT:",
    alternativas: [
      { t: "Aquele que não exceda 25 horas semanais, vedadas horas extras.", c: "Errada. Era a regra ANTES da Reforma de 2017. Cuidado com materiais desatualizados." },
      { t: "Aquele de até 30 horas semanais sem horas suplementares, ou de até 26 horas semanais com até 6 horas suplementares.", c: "Correta. Redação atual do art. 58-A. As horas extras são pagas com acréscimo de 50% (§ 3º)." },
      { t: "Aquele de até 36 horas semanais, com até 2 horas extras diárias.", c: "Errada. Não há essa modalidade na CLT." },
      { t: "Qualquer jornada inferior a 8 horas diárias.", c: "Errada. O critério legal é semanal (30 ou 26 horas), não diário." }
    ],
    correta: 1,
    explicacao: "Tempo parcial: 30h sem extras OU 26h + até 6 extras (com 50%). A regra de 25h é antiga."
  },
  {
    id: "q10", tema: "Contratos de trabalho", artigos: "Art. 444, parágrafo único", nivel: "intermediário",
    enunciado: "Para que um empregado seja considerado ‘hipersuficiente’, com livre estipulação das matérias do art. 611-A com a mesma eficácia de norma coletiva, a CLT exige:",
    alternativas: [
      { t: "Apenas salário igual ou superior a duas vezes o teto do RGPS.", c: "Errada. O salário sozinho não basta; é requisito cumulativo." },
      { t: "Diploma de nível superior e salário mensal igual ou superior a duas vezes o limite máximo dos benefícios do RGPS.", c: "Correta. Os dois requisitos são cumulativos (art. 444, parágrafo único)." },
      { t: "Ocupar cargo de gestão com gratificação de 40%.", c: "Errada. Isso é o critério do art. 62, II (exclusão do controle de jornada), não da hipersuficiência." },
      { t: "Diploma de nível superior e mais de 5 anos de empresa.", c: "Errada. Tempo de casa não é requisito." }
    ],
    correta: 1,
    explicacao: "Hipersuficiente = diploma superior + salário ≥ 2× teto do RGPS. Não confunda com o ‘ultrassuficiente’ da EC 141/2026 (2,5× o teto), que trata de jornada."
  },
  {
    id: "q11", tema: "Contratos de trabalho", artigos: "Art. 452", nivel: "avançado",
    enunciado: "Uma empresa encerrou um contrato por prazo determinado e, dois meses depois, recontratou o mesmo trabalhador por novo prazo determinado, para atividade comum. Qual a consequência?",
    alternativas: [
      { t: "Nenhuma, pois cada contrato é autônomo.", c: "Errada. A lei impõe um intervalo mínimo entre contratos a prazo." },
      { t: "O novo contrato é considerado por prazo indeterminado, pois sucedeu o anterior em menos de 6 meses.", c: "Correta. Art. 452: considera-se por prazo indeterminado o contrato que suceder outro por prazo determinado dentro de 6 meses, salvo se a expiração dependeu de serviços especializados ou de certos acontecimentos." },
      { t: "O segundo contrato é nulo.", c: "Errada. A sanção é a indeterminação do prazo, não a nulidade." },
      { t: "Só haveria problema se o intervalo fosse inferior a 30 dias.", c: "Errada. O intervalo legal é de 6 meses." }
    ],
    correta: 1,
    explicacao: "Entre dois contratos a prazo com o mesmo empregado: esperar 6 meses (art. 452), salvo as exceções legais."
  },

  /* ============ JORNADA ============ */
  {
    id: "q12", tema: "Jornada de trabalho", artigos: "Art. 58, § 2º", nivel: "básico",
    enunciado: "Uma usina fica em local de difícil acesso e fornece ônibus aos empregados, que gastam 1 hora em cada trecho. Pela redação atual da CLT, esse tempo:",
    alternativas: [
      { t: "É computado na jornada como horas in itinere, por ser local de difícil acesso.", c: "Errada. Era a regra antiga (e da Súmula 90 do TST). A Reforma de 2017 alterou o art. 58, § 2º." },
      { t: "Não é computado na jornada, por não ser tempo à disposição do empregador, mesmo com transporte fornecido.", c: "Correta. O art. 58, § 2º, diz que o tempo de deslocamento até o posto de trabalho, inclusive em condução do empregador, não integra a jornada." },
      { t: "É computado pela metade.", c: "Errada. Não existe cômputo parcial." },
      { t: "Só não é computado se o transporte for cobrado do empregado.", c: "Errada. Mesmo gratuito, o deslocamento não é computado." }
    ],
    correta: 1,
    explicacao: "Horas in itinere acabaram com a Reforma (art. 58, § 2º). Súmula 90 e materiais antigos estão superados nesse ponto."
  },
  {
    id: "q13", tema: "Jornada de trabalho", artigos: "Art. 4º, § 2º", nivel: "intermediário",
    enunciado: "Qual das situações abaixo, em regra, é computada como tempo à disposição do empregador?",
    alternativas: [
      { t: "Empregado que permanece na empresa após o expediente, por escolha própria, para fugir de chuva forte.", c: "Errada. Art. 4º, § 2º: buscar proteção pessoal em caso de insegurança nas vias públicas ou más condições climáticas não conta." },
      { t: "Troca de uniforme quando não há obrigação de fazê-la na empresa.", c: "Errada. Só conta quando a troca na empresa é OBRIGATÓRIA (art. 4º, § 2º, VIII)." },
      { t: "Empregado que aguarda, no posto, ordens do supervisor para iniciar o serviço.", c: "Correta. Aguardar ordens é tempo à disposição (art. 4º, caput)." },
      { t: "Tempo usado para estudo pessoal nas dependências da empresa.", c: "Errada. Estudo, lazer, alimentação, higiene pessoal e relacionamento social, por escolha própria, não contam (art. 4º, § 2º)." }
    ],
    correta: 2,
    explicacao: "Regra: aguardando ou executando ordens = jornada (art. 4º). Atividades particulares por escolha própria = não contam (§ 2º)."
  },
  {
    id: "q14", tema: "Jornada de trabalho", artigos: "Art. 58, § 1º", nivel: "básico",
    enunciado: "Sobre as variações de horário no registro de ponto, é correto afirmar:",
    alternativas: [
      { t: "Não são descontadas nem computadas como extras as variações de até 5 minutos, observado o limite máximo de 10 minutos diários.", c: "Correta. Literalidade do art. 58, § 1º. Ultrapassado o limite, conta todo o tempo excedente (Súmula 366 do TST)." },
      { t: "Variações de até 15 minutos por marcação são toleradas.", c: "Errada. O limite é de 5 minutos por marcação." },
      { t: "Toda variação, por menor que seja, gera hora extra.", c: "Errada. A lei tolera pequenas variações." },
      { t: "O limite é de 10 minutos por marcação, até 20 por dia.", c: "Errada. São 5 por marcação e 10 por dia." }
    ],
    correta: 0,
    explicacao: "Ponto: 5 minutos por marcação, 10 por dia. Passou disso, conta o tempo todo."
  },
  {
    id: "q15", tema: "Jornada de trabalho", artigos: "Art. 59, §§ 2º, 5º e 6º", nivel: "intermediário",
    enunciado: "Sobre compensação de jornada e banco de horas, assinale a correta:",
    alternativas: [
      { t: "O banco de horas só pode ser instituído por convenção ou acordo coletivo, qualquer que seja o prazo de compensação.", c: "Errada. Desde 2017, o banco de horas com compensação em até 6 meses pode ser feito por acordo individual escrito (§ 5º)." },
      { t: "O banco de horas por acordo individual escrito admite compensação em até 6 meses; o de até 1 ano exige negociação coletiva.", c: "Correta. § 5º (individual escrito, 6 meses) combinado com § 2º (coletivo, até 1 ano)." },
      { t: "A compensação no mesmo mês exige sempre acordo escrito.", c: "Errada. O § 6º admite acordo individual tácito ou escrito para compensação no mesmo mês." },
      { t: "O banco de horas pode durar até 2 anos por acordo individual.", c: "Errada. Não existe prazo de 2 anos." }
    ],
    correta: 1,
    explicacao: "Escadinha: mesmo mês → acordo tácito ou escrito; até 6 meses → acordo individual escrito; até 1 ano → norma coletiva."
  },
  {
    id: "q16", tema: "Jornada de trabalho", artigos: "Art. 59-A", nivel: "intermediário",
    enunciado: "A respeito da jornada 12x36, segundo a CLT:",
    alternativas: [
      { t: "Só pode ser instituída por norma coletiva.", c: "Errada. O art. 59-A admite também acordo individual escrito." },
      { t: "Pode ser estabelecida por acordo individual escrito, convenção ou acordo coletivo, e a remuneração mensal abrange o DSR e os feriados.", c: "Correta. Art. 59-A, caput e parágrafo único." },
      { t: "Exige sempre o pagamento em dobro dos feriados trabalhados.", c: "Errada. O parágrafo único do art. 59-A considera os feriados já compensados (posição que contraria a antiga Súmula 444 do TST)." },
      { t: "É proibida em qualquer atividade insalubre.", c: "Errada. O art. 60, parágrafo único, dispensa a licença prévia da autoridade para a 12x36 em atividade insalubre." }
    ],
    correta: 1,
    explicacao: "12x36: acordo individual escrito OU norma coletiva; DSR e feriados já embutidos. Atenção: com a EC 141/2026, a média de 42h da 12x36 terá de ser revista quando o limite chegar a 40h."
  },
  {
    id: "q17", tema: "Jornada de trabalho", artigos: "Art. 62", nivel: "intermediário",
    enunciado: "Estão excluídos do controle de jornada do Capítulo II da CLT (art. 62):",
    alternativas: [
      { t: "Todos os empregados que recebem acima de 2 vezes o teto do RGPS.", c: "Errada. Esse critério é o da hipersuficiência (art. 444) e não exclui o controle de jornada." },
      { t: "Os gerentes com poder de gestão cujo salário do cargo de confiança, incluída a gratificação, seja ao menos 40% superior ao salário efetivo; e os teletrabalhadores por produção ou tarefa.", c: "Correta. Art. 62, II e parágrafo único (gerentes) e III (teletrabalho por produção ou tarefa, redação da Lei 14.442/2022)." },
      { t: "Todos os teletrabalhadores, sem exceção.", c: "Errada. Desde a Lei 14.442/2022, só o teletrabalho por produção ou tarefa fica excluído. O teletrabalhador por jornada tem direito a controle e horas extras." },
      { t: "Os trabalhadores externos, mesmo quando a jornada é controlada por GPS.", c: "Errada. O art. 62, I, exclui só a atividade externa INCOMPATÍVEL com a fixação de horário. Havendo controle possível, há direito a horas extras." }
    ],
    correta: 1,
    explicacao: "Art. 62: externos incompatíveis com controle; gerentes com +40%; teletrabalho por produção/tarefa. Teletrabalho por jornada tem controle."
  },
  {
    id: "q18", tema: "Jornada de trabalho", artigos: "Art. 73; Súmula 60, II, TST", nivel: "intermediário",
    enunciado: "Um empregado urbano trabalha das 22h às 5h e, frequentemente, permanece até as 7h. Sobre o trabalho noturno:",
    alternativas: [
      { t: "O adicional noturno urbano é de 25%, e a hora noturna tem 60 minutos.", c: "Errada. O adicional urbano é de 20% e a hora noturna é reduzida." },
      { t: "O adicional é de 20%, a hora noturna tem 52 minutos e 30 segundos, e o adicional também incide sobre as horas prorrogadas após as 5h.", c: "Correta. Art. 73, caput e § 1º, e Súmula 60, II, do TST: cumprida integralmente a jornada noturna e prorrogada, é devido o adicional sobre as horas prorrogadas." },
      { t: "O adicional só incide até as 5h, pois depois disso é horário diurno.", c: "Errada. Contraria a Súmula 60, II, do TST, para quem cumpriu toda a jornada noturna." },
      { t: "O horário noturno urbano vai das 21h às 5h.", c: "Errada. O urbano é das 22h às 5h. Para o rural (Lei 5.889/73): lavoura das 21h às 5h; pecuária das 20h às 4h." }
    ],
    correta: 1,
    explicacao: "Noturno urbano: 22h–5h, +20%, hora de 52’30”. Prorrogou após jornada noturna integral? O adicional continua."
  },
  {
    id: "q19", tema: "Jornada de trabalho", artigos: "Arts. 59 e 61", nivel: "básico",
    enunciado: "Sobre horas extras, assinale a correta:",
    alternativas: [
      { t: "A duração normal pode ser acrescida de até 2 horas extras diárias, com adicional mínimo de 50%.", c: "Correta. Art. 59, caput e § 1º, e art. 7º, XVI, da CF." },
      { t: "O adicional mínimo de horas extras é de 20%.", c: "Errada. 20% é o adicional noturno urbano. Hora extra: mínimo 50%." },
      { t: "Em caso de força maior, a prorrogação depende de prévia autorização sindical.", c: "Errada. O art. 61 permite exceder o limite por necessidade imperiosa (força maior, serviços inadiáveis) independentemente de acordo ou norma coletiva." },
      { t: "As horas extras habituais nunca refletem em outras verbas.", c: "Errada. Horas extras habituais refletem em DSR, férias, 13º, FGTS e aviso prévio." }
    ],
    correta: 0,
    explicacao: "Hora extra: até 2/dia, mínimo +50%. Força maior (art. 61) dispensa acordo."
  },
  {
    id: "q20", tema: "Atualizações 2026", artigos: "CF, art. 7º, XIII e XV (EC 141/2026)", nivel: "avançado",
    enunciado: "Com a promulgação da Emenda Constitucional 141/2026 (fim da escala 6x1), é correto afirmar que:",
    alternativas: [
      { t: "O limite diário foi reduzido para 7 horas e o semanal para 35 horas, com efeito imediato.", c: "Errada. O limite diário de 8 horas foi mantido; a redução é semanal e gradual." },
      { t: "A partir de 16/12/2026, valem dois dias de repouso semanal e o limite de 42 horas semanais; a partir de 16/12/2027, o limite passa a 40 horas.", c: "Correta. É o cronograma de transição da EC 141/2026, promulgada em 16/10/2026, mantido o limite diário de 8 horas." },
      { t: "A redução da jornada pode ser acompanhada de redução proporcional do salário.", c: "Errada. A emenda veda a redução salarial, nominal ou proporcional, em razão da diminuição da jornada ou do segundo dia de repouso." },
      { t: "A emenda só entra em vigor após lei regulamentadora.", c: "Errada. A EC produz efeitos sem necessidade de lei, com prazos de transição próprios." }
    ],
    correta: 1,
    explicacao: "EC 141/2026: 8h/dia mantidas; 44h até 15/12/2026 → 42h + dois repousos a partir de 16/12/2026 → 40h a partir de 16/12/2027; sem redução salarial. O livro (3ª ed.) é anterior a isso. Confira no edital do exame qual legislação será cobrada."
  },

  /* ============ INTERVALOS ============ */
  {
    id: "q21", tema: "Intervalos e descansos", artigos: "Art. 71, § 4º", nivel: "intermediário",
    enunciado: "Ana trabalha 8 horas por dia, mas o empregador só concede 40 minutos de intervalo para refeição. Segundo a CLT atual, Ana tem direito a:",
    alternativas: [
      { t: "1 hora inteira com adicional de 50%, de natureza salarial, com reflexos.", c: "Errada. Era o entendimento da antiga Súmula 437 do TST, superado pela Reforma de 2017 nesse ponto." },
      { t: "20 minutos com acréscimo de 50%, de natureza indenizatória.", c: "Correta. Art. 71, § 4º: paga-se apenas o período suprimido, com acréscimo de 50%, e a verba é indenizatória (sem reflexos)." },
      { t: "Nada, pois o intervalo mínimo para quem trabalha 8 horas é de 30 minutos.", c: "Errada. O mínimo legal para jornada acima de 6h é 1 hora (art. 71, caput). Só por norma coletiva pode cair até 30 minutos (art. 611-A, III)." },
      { t: "20 minutos simples, sem adicional.", c: "Errada. A lei manda pagar com acréscimo de 50% sobre a hora normal." }
    ],
    correta: 1,
    explicacao: "Intervalo: >6h = 1h a 2h; >4h até 6h = 15 min. Supressão: paga SÓ o tempo suprimido, +50%, natureza INDENIZATÓRIA."
  },
  {
    id: "q22", tema: "Intervalos e descansos", artigos: "Arts. 66 e 67", nivel: "básico",
    enunciado: "Entre duas jornadas de trabalho, a CLT assegura um intervalo mínimo de:",
    alternativas: [
      { t: "8 horas consecutivas.", c: "Errada. 8 horas é o limite diário de jornada, não o intervalo." },
      { t: "11 horas consecutivas.", c: "Correta. Intervalo interjornada do art. 66." },
      { t: "12 horas consecutivas.", c: "Errada. Não confunda com a escala 12x36." },
      { t: "24 horas consecutivas.", c: "Errada. 24 horas é o descanso semanal remunerado (art. 67)." }
    ],
    correta: 1,
    explicacao: "Interjornada: 11h (art. 66). DSR: 24h consecutivas (art. 67) — com a EC 141/2026, a CF passou a prever dois dias de repouso por semana."
  },
  {
    id: "q23", tema: "Intervalos e descansos", artigos: "Arts. 611-A, III, e 611-B, parágrafo único", nivel: "avançado",
    enunciado: "Uma convenção coletiva reduziu o intervalo intrajornada de empregados com jornada de 8 horas para 30 minutos. Essa cláusula é:",
    alternativas: [
      { t: "Nula, pois intervalo é norma de saúde e segurança, intocável pela negociação.", c: "Errada. O parágrafo único do art. 611-B diz que regras sobre duração do trabalho e intervalos NÃO são consideradas normas de saúde, higiene e segurança para esse fim." },
      { t: "Válida, pois o art. 611-A, III, admite negociar o intervalo, respeitado o mínimo de 30 minutos para jornadas superiores a 6 horas.", c: "Correta. Literalidade do art. 611-A, III." },
      { t: "Válida apenas se homologada pelo Ministério do Trabalho.", c: "Errada. Não há essa exigência para a cláusula." },
      { t: "Válida mesmo que reduzisse o intervalo para 15 minutos.", c: "Errada. O piso negociável é de 30 minutos para jornadas acima de 6 horas." }
    ],
    correta: 1,
    explicacao: "Intervalo pode ser reduzido por norma coletiva até 30 min (jornada > 6h). Intervalos/duração não são ‘saúde e segurança’ para o 611-B."
  },

  /* ============ FÉRIAS ============ */
  {
    id: "q24", tema: "Férias", artigos: "Art. 130", nivel: "básico",
    enunciado: "Durante o período aquisitivo, Lucas teve 10 faltas injustificadas. Quantos dias de férias ele terá?",
    alternativas: [
      { t: "30 dias.", c: "Errada. 30 dias é para quem teve até 5 faltas." },
      { t: "24 dias.", c: "Correta. De 6 a 14 faltas: 24 dias corridos (art. 130, II)." },
      { t: "18 dias.", c: "Errada. 18 dias é para 15 a 23 faltas." },
      { t: "20 dias, pois cada falta reduz um dia de férias.", c: "Errada. A redução é por faixas, não proporcional dia a dia." }
    ],
    correta: 1,
    explicacao: "Tabela do art. 130: até 5 → 30; 6–14 → 24; 15–23 → 18; 24–32 → 12; mais de 32 → perde. Dica: os dias caem de 6 em 6 (30, 24, 18, 12)."
  },
  {
    id: "q25", tema: "Férias", artigos: "Art. 134, §§ 1º e 3º", nivel: "intermediário",
    enunciado: "Sobre o fracionamento das férias, assinale a correta:",
    alternativas: [
      { t: "As férias podem ser divididas em até 3 períodos, com concordância do empregado, sendo um deles de no mínimo 14 dias corridos e os demais de no mínimo 5 dias corridos cada.", c: "Correta. Art. 134, § 1º." },
      { t: "O empregador pode fracionar unilateralmente em até 4 períodos.", c: "Errada. O limite é de 3 períodos e depende de concordância do empregado." },
      { t: "Nenhum período pode ser inferior a 10 dias.", c: "Errada. Era a regra antiga (2 períodos, um ≥ 10 dias). A atual é 14 + 5 + 5." },
      { t: "As férias podem começar na véspera de feriado.", c: "Errada. O § 3º veda o início das férias no período de 2 dias que antecede feriado ou dia de repouso semanal remunerado." }
    ],
    correta: 0,
    explicacao: "Fracionamento: até 3 períodos, com concordância; um ≥ 14 dias, os outros ≥ 5. Não pode começar nos 2 dias antes de feriado ou DSR."
  },
  {
    id: "q26", tema: "Férias", artigos: "Art. 143", nivel: "básico",
    enunciado: "Quanto ao abono pecuniário de férias (‘vender’ férias), é correto afirmar:",
    alternativas: [
      { t: "O empregado pode converter até metade das férias em dinheiro.", c: "Errada. O limite é 1/3." },
      { t: "É faculdade do empregado converter 1/3 do período de férias em abono, desde que requerido até 15 dias antes do término do período aquisitivo.", c: "Correta. Art. 143, caput e § 1º." },
      { t: "Depende sempre de concordância do empregador.", c: "Errada. Requerido no prazo, é direito potestativo do empregado." },
      { t: "O abono pecuniário é o mesmo que o terço constitucional de férias.", c: "Errada. São coisas diferentes: o terço constitucional (art. 7º, XVII, CF) é um acréscimo sobre as férias; o abono é a conversão de dias em dinheiro." }
    ],
    correta: 1,
    explicacao: "Abono pecuniário: 1/3 das férias, a pedido do empregado, até 15 dias antes do fim do período aquisitivo. Não confundir com o terço constitucional."
  },
  {
    id: "q27", tema: "Férias", artigos: "Arts. 137 e 145; ADPF 501", nivel: "avançado",
    enunciado: "Uma empresa concedeu as férias dentro do período concessivo, mas pagou a remuneração com 1 dia de atraso em relação ao prazo do art. 145. Considerando a decisão do STF na ADPF 501:",
    alternativas: [
      { t: "É devido o pagamento em dobro das férias, conforme a Súmula 450 do TST.", c: "Errada. O STF, na ADPF 501 (2022), declarou inconstitucional a Súmula 450 do TST, que estendia a dobra ao atraso no pagamento." },
      { t: "Não é devida a dobra, que a CLT reserva às férias concedidas após o período concessivo (art. 137).", c: "Correta. A dobra legal é para a concessão fora do prazo. O atraso no pagamento pode gerar outras consequências (como multa administrativa), mas não a dobra por analogia." },
      { t: "O empregado perde o direito às férias.", c: "Errada. Não há qualquer previsão nesse sentido." },
      { t: "É devida a dobra apenas do terço constitucional.", c: "Errada. Não existe essa solução intermediária." }
    ],
    correta: 1,
    explicacao: "Dobra de férias: só concessão fora do período concessivo (art. 137). Súmula 450 do TST foi derrubada pelo STF (ADPF 501). Pagamento: até 2 dias antes do início (art. 145)."
  },
  {
    id: "q28", tema: "Férias", artigos: "Art. 133", nivel: "intermediário",
    enunciado: "Perde o direito a férias, no curso do período aquisitivo, o empregado que:",
    alternativas: [
      { t: "Recebeu auxílio por incapacidade (auxílio-doença) por mais de 6 meses, ainda que descontínuos.", c: "Correta. Art. 133, IV." },
      { t: "Gozou licença remunerada por 20 dias.", c: "Errada. A perda ocorre com licença remunerada por MAIS de 30 dias (art. 133, II)." },
      { t: "Teve 20 faltas injustificadas.", c: "Errada. Com 20 faltas, terá 18 dias (art. 130, III). Perde só com mais de 32." },
      { t: "Pediu demissão e foi readmitido em 30 dias.", c: "Errada. Perde quem deixa o emprego e NÃO é readmitido em 60 dias (art. 133, I)." }
    ],
    correta: 0,
    explicacao: "Art. 133 (perda): sair e não voltar em 60 dias; licença remunerada > 30 dias; paralisação > 30 dias; benefício previdenciário > 6 meses."
  },

  /* ============ REMUNERAÇÃO ============ */
  {
    id: "q29", tema: "Salário e remuneração", artigos: "Art. 457, §§ 2º e 4º", nivel: "intermediário",
    enunciado: "De acordo com a CLT, ainda que habituais, NÃO integram a remuneração nem incorporam ao contrato:",
    alternativas: [
      { t: "Comissões e gratificações legais.", c: "Errada. Integram o salário (art. 457, § 1º)." },
      { t: "Ajuda de custo, auxílio-alimentação (vedado em dinheiro), diárias para viagem, prêmios e abonos.", c: "Correta. Art. 457, § 2º." },
      { t: "Gorjetas.", c: "Errada. As gorjetas integram a REMUNERAÇÃO (art. 457, caput e § 3º), embora não sejam salário." },
      { t: "Adicional de horas extras habituais.", c: "Errada. Integra a remuneração e gera reflexos." }
    ],
    correta: 1,
    explicacao: "Não integram (§ 2º): ajuda de custo, auxílio-alimentação não em dinheiro, diárias, prêmios e abonos. Prêmio = liberalidade por desempenho superior ao esperado (§ 4º)."
  },
  {
    id: "q30", tema: "Salário e remuneração", artigos: "Art. 458", nivel: "intermediário",
    enunciado: "Uma empresa fornece ao empregado, além do salário, plano de saúde, transporte e mensalidade de faculdade. Também cede um apartamento como parte da contraprestação pelo trabalho. Quais dessas utilidades têm natureza salarial?",
    alternativas: [
      { t: "Todas, por serem habituais.", c: "Errada. O art. 458, § 2º, exclui expressamente várias utilidades da natureza salarial." },
      { t: "Apenas o apartamento, fornecido como contraprestação pelo trabalho.", c: "Correta. Habitação fornecida PELO trabalho é salário-utilidade (art. 458, caput). Saúde, transporte e educação não são salário (§ 2º)." },
      { t: "Plano de saúde e mensalidade de faculdade.", c: "Errada. Ambos estão no rol de exclusão do § 2º (incisos II e IV)." },
      { t: "Nenhuma, pois salário só pode ser pago em dinheiro.", c: "Errada. O salário pode ser parcialmente pago em utilidades (art. 458), respeitado o mínimo em dinheiro (art. 82, parágrafo único: pelo menos 30% do salário mínimo)." }
    ],
    correta: 1,
    explicacao: "Teste-chave: é ‘PARA o trabalho’ (ferramenta, não salário) ou ‘PELO trabalho’ (contraprestação, salário)? E decore o rol do § 2º: vestuário, educação, transporte, saúde, seguros, previdência privada, vale-cultura."
  },
  {
    id: "q31", tema: "Salário e remuneração", artigos: "Art. 461", nivel: "intermediário",
    enunciado: "Bruno pede equiparação salarial com Rafael. Ambos têm a mesma função, no mesmo estabelecimento, com igual produtividade e perfeição técnica. Rafael tem 5 anos a mais de empresa que Bruno e 1 ano a mais na função. A equiparação:",
    alternativas: [
      { t: "É devida, pois o tempo na função é inferior a 2 anos.", c: "Errada. Os requisitos temporais são cumulativos; falhou o do tempo de empresa." },
      { t: "Não é devida, pois a diferença de tempo de serviço para o mesmo empregador supera 4 anos.", c: "Correta. O art. 461, § 1º, exige diferença de tempo de serviço para o mesmo empregador não superior a 4 anos E diferença na função não superior a 2 anos." },
      { t: "É devida, pois basta ter a mesma função.", c: "Errada. A lei exige ainda trabalho de igual valor e os limites temporais." },
      { t: "Não é devida, pois a equiparação exige mesmo município, e não mesmo estabelecimento.", c: "Errada. Desde 2017 o critério é ‘mesmo estabelecimento empresarial’ (art. 461, caput)." }
    ],
    correta: 1,
    explicacao: "Equiparação: mesma função + igual valor + mesmo estabelecimento + empresa ≤ 4 anos de diferença + função ≤ 2 anos. Discriminação por sexo/raça/etnia/origem/idade: multa de 10× o novo salário (§ 7º, Lei 14.611/2023)."
  },
  {
    id: "q32", tema: "Salário e remuneração", artigos: "Art. 462, § 1º", nivel: "básico",
    enunciado: "Um empregado quebrou, por descuido (culpa), um equipamento da empresa. Não há cláusula contratual sobre descontos. O empregador:",
    alternativas: [
      { t: "Pode descontar o valor do salário, pois houve dano.", c: "Errada. Para dano culposo, o desconto depende de acordo prévio." },
      { t: "Não pode descontar, pois o desconto por dano culposo depende de prévio acordo; só no dano doloso ele é sempre lícito.", c: "Correta. Art. 462, § 1º." },
      { t: "Pode descontar até 70% do salário.", c: "Errada. Não há essa autorização." },
      { t: "Nunca pode descontar danos do salário.", c: "Errada. Pode, em caso de dolo, ou de culpa havendo acordo." }
    ],
    correta: 1,
    explicacao: "Descontos por dano: DOLO → pode sempre; CULPA → só se houver acordo prévio (art. 462, § 1º)."
  },
  {
    id: "q33", tema: "Alteração do contrato", artigos: "Art. 468, §§ 1º e 2º", nivel: "intermediário",
    enunciado: "Fernanda exerceu cargo de confiança por 12 anos, recebendo gratificação de função. O empregador a reverteu ao cargo efetivo e suprimiu a gratificação. Pela CLT atual:",
    alternativas: [
      { t: "A gratificação deve ser mantida, pois foi recebida por mais de 10 anos (princípio da estabilidade financeira).", c: "Errada. Esse era o entendimento da Súmula 372, I, do TST, superado pelo art. 468, § 2º, incluído em 2017." },
      { t: "A reversão é lícita e a gratificação não se incorpora, independentemente do tempo de exercício da função.", c: "Correta. Art. 468, §§ 1º e 2º." },
      { t: "A reversão é alteração unilateral ilícita.", c: "Errada. O § 1º diz que a reversão ao cargo efetivo não é alteração unilateral." },
      { t: "Ela tem direito a metade da gratificação.", c: "Errada. Não há incorporação parcial." }
    ],
    correta: 1,
    explicacao: "Reversão ao cargo efetivo é lícita (§ 1º) e a gratificação não incorpora, seja qual for o tempo (§ 2º)."
  },
  {
    id: "q34", tema: "Salário e remuneração", artigos: "Arts. 192 e 193", nivel: "intermediário",
    enunciado: "Sobre adicionais de insalubridade e periculosidade, assinale a correta:",
    alternativas: [
      { t: "A periculosidade é de 30% sobre o salário sem os acréscimos de gratificações, prêmios ou participação nos lucros.", c: "Correta. Art. 193, § 1º." },
      { t: "Os dois adicionais podem ser recebidos cumulativamente.", c: "Errada. O art. 193, § 2º, permite ao empregado optar pelo adicional mais vantajoso. O TST firmou tese pela impossibilidade de cumulação." },
      { t: "A insalubridade é sempre de 40%.", c: "Errada. Varia conforme o grau: 40% (máximo), 20% (médio), 10% (mínimo) — art. 192." },
      { t: "Motociclistas não têm direito à periculosidade.", c: "Errada. O art. 193, § 4º, inclui as atividades de trabalhador em motocicleta." }
    ],
    correta: 0,
    explicacao: "Periculosidade: 30% do salário-base. Insalubridade: 40/20/10%. Não cumulam: o empregado escolhe."
  },
  {
    id: "q35", tema: "Alteração do contrato", artigos: "Art. 469", nivel: "intermediário",
    enunciado: "Sobre transferência de empregado, é correto afirmar:",
    alternativas: [
      { t: "Mudança de local de trabalho sem mudança de domicílio não é considerada transferência.", c: "Correta. Art. 469, caput, parte final." },
      { t: "Na transferência definitiva, é devido adicional de 25%.", c: "Errada. O adicional de no mínimo 25% é devido na transferência PROVISÓRIA (art. 469, § 3º; OJ 113 da SDI-1)." },
      { t: "O empregador pode transferir qualquer empregado livremente.", c: "Errada. Em regra, exige-se anuência; as exceções são cargos de confiança, contratos com cláusula de transferência (com real necessidade) e extinção do estabelecimento." },
      { t: "As despesas da transferência correm por conta do empregado.", c: "Errada. Correm por conta do empregador (art. 470)." }
    ],
    correta: 0,
    explicacao: "Transferência = muda o domicílio. Provisória → adicional ≥ 25%. Despesas: empregador. Sem real necessidade, presume-se abusiva (Súmula 43 do TST)."
  },

  /* ============ TELETRABALHO ============ */
  {
    id: "q36", tema: "Teletrabalho", artigos: "Arts. 75-B e 75-C", nivel: "intermediário",
    enunciado: "Sobre o teletrabalho, com a redação dada pela Lei 14.442/2022:",
    alternativas: [
      { t: "O comparecimento habitual às dependências do empregador para atividades específicas descaracteriza o teletrabalho.", c: "Errada. O art. 75-B, § 1º, diz que o comparecimento, ainda que habitual, NÃO descaracteriza o regime." },
      { t: "A alteração do teletrabalho para o presencial pode ser determinada pelo empregador, garantido prazo de transição mínimo de 15 dias, com registro em aditivo.", c: "Correta. Art. 75-C, § 2º. Já do presencial para o teletrabalho exige mútuo acordo (§ 1º)." },
      { t: "A passagem do presencial para o teletrabalho pode ser imposta unilateralmente.", c: "Errada. Exige mútuo acordo, registrado em aditivo contratual (art. 75-C, § 1º)." },
      { t: "Teletrabalho exige prestação de serviços exclusivamente fora da empresa.", c: "Errada. A Lei 14.442 passou a falar em prestação ‘preponderantemente ou não’ fora das dependências." }
    ],
    correta: 1,
    explicacao: "Presencial → tele: mútuo acordo. Tele → presencial: o empregador pode determinar, com transição mínima de 15 dias. Ir à empresa, mesmo com habitualidade, não descaracteriza."
  },
  {
    id: "q37", tema: "Teletrabalho", artigos: "Art. 75-D", nivel: "básico",
    enunciado: "Quanto aos equipamentos e à infraestrutura do teletrabalho:",
    alternativas: [
      { t: "São sempre de responsabilidade do empregado.", c: "Errada. A responsabilidade é definida em contrato escrito." },
      { t: "A responsabilidade pela aquisição, manutenção e fornecimento, e pelo reembolso de despesas, será prevista em contrato escrito, e essas utilidades não integram a remuneração.", c: "Correta. Art. 75-D, caput e parágrafo único." },
      { t: "Os valores pagos para custear internet integram o salário para todos os efeitos.", c: "Errada. O parágrafo único do art. 75-D diz que essas utilidades não integram a remuneração." },
      { t: "São obrigatoriamente fornecidos pelo empregador, por força de lei.", c: "Errada. A lei remete ao contrato escrito." }
    ],
    correta: 1,
    explicacao: "Equipamentos no teletrabalho: regra do contrato escrito; não é salário."
  },

  /* ============ EXTINÇÃO ============ */
  {
    id: "q38", tema: "Extinção do contrato", artigos: "Art. 484-A", nivel: "básico",
    enunciado: "Empregado e empregador decidem extinguir o contrato por comum acordo (art. 484-A). O empregado terá direito a:",
    alternativas: [
      { t: "Todas as verbas da dispensa sem justa causa, inclusive seguro-desemprego.", c: "Errada. O acordo não dá direito ao seguro-desemprego (art. 484-A, § 2º)." },
      { t: "Metade do aviso prévio (se indenizado) e metade da indenização do FGTS (20%), as demais verbas integralmente, e saque de até 80% do FGTS, sem seguro-desemprego.", c: "Correta. Art. 484-A, I, II, §§ 1º e 2º." },
      { t: "Apenas saldo de salário, sem saque do FGTS.", c: "Errada. É permitida a movimentação de até 80% do saldo." },
      { t: "Multa de 40% do FGTS e saque integral.", c: "Errada. A multa cai para 20% e o saque é limitado a 80%." }
    ],
    correta: 1,
    explicacao: "Distrato: ‘metade’ do aviso indenizado e da multa (20%); resto integral; saque de 80% do FGTS; SEM seguro-desemprego."
  },
  {
    id: "q39", tema: "Extinção do contrato", artigos: "Art. 477, §§ 6º e 8º", nivel: "básico",
    enunciado: "Qual o prazo para o pagamento das verbas rescisórias e a consequência do atraso?",
    alternativas: [
      { t: "10 dias contados do término do contrato; o atraso gera multa equivalente a um salário do empregado.", c: "Correta. Art. 477, § 6º (prazo único de 10 dias desde 2017) e § 8º (multa)." },
      { t: "1º dia útil após o término, se o aviso foi trabalhado; 10 dias, se indenizado.", c: "Errada. Era a regra antiga, revogada pela Reforma. Hoje o prazo é único." },
      { t: "30 dias, com multa de 40% do FGTS.", c: "Errada. A multa de 40% do FGTS é outra coisa (dispensa sem justa causa)." },
      { t: "5 dias úteis, sem multa.", c: "Errada. 5 dias úteis é o prazo para anotar a CTPS (art. 29)." }
    ],
    correta: 0,
    explicacao: "Rescisórias: 10 dias do término (§ 6º). Atraso: multa de um salário (§ 8º). Homologação sindical deixou de ser obrigatória em 2017."
  },
  {
    id: "q40", tema: "Extinção do contrato", artigos: "Art. 482, ‘h’", nivel: "intermediário",
    enunciado: "Um empregado recebe ordem direta e pessoal do seu supervisor para refazer um relatório e se recusa, sem justificativa. Em tese, essa conduta caracteriza:",
    alternativas: [
      { t: "Indisciplina.", c: "Errada. Indisciplina é descumprir ordens GERAIS (regulamento, normas da empresa)." },
      { t: "Insubordinação.", c: "Correta. Insubordinação é descumprir ordem DIRETA e PESSOAL do superior. Ambas estão no art. 482, ‘h’." },
      { t: "Desídia.", c: "Errada. Desídia (alínea ‘e’) é negligência, preguiça, desleixo reiterado no trabalho." },
      { t: "Mau procedimento.", c: "Errada. Mau procedimento (alínea ‘b’) é comportamento incompatível com as regras de convivência, tipo residual." }
    ],
    correta: 1,
    explicacao: "Indisciplina = ordem geral. Insubordinação = ordem pessoal. Na justa causa também se exigem imediatidade, proporcionalidade, nexo causal e vedação ao bis in idem."
  },
  {
    id: "q41", tema: "Extinção do contrato", artigos: "Art. 482, ‘i’; Súmula 32 TST", nivel: "básico",
    enunciado: "Segundo a Súmula 32 do TST, presume-se o abandono de emprego se o trabalhador não retornar ao serviço após a cessação do benefício previdenciário, nem justificar o motivo, no prazo de:",
    alternativas: [
      { t: "15 dias.", c: "Errada." },
      { t: "30 dias.", c: "Correta. Súmula 32 do TST." },
      { t: "60 dias.", c: "Errada. 60 dias aparece no art. 133, I (perda das férias)." },
      { t: "90 dias.", c: "Errada." }
    ],
    correta: 1,
    explicacao: "Abandono de emprego: ausência injustificada + intenção de não voltar (animus abandonandi). Presunção após 30 dias (Súmula 32)."
  },
  {
    id: "q42", tema: "Extinção do contrato", artigos: "Art. 483, § 3º", nivel: "intermediário",
    enunciado: "Em quais hipóteses de rescisão indireta o empregado pode permanecer no serviço até a decisão final do processo?",
    alternativas: [
      { t: "Em qualquer hipótese do art. 483.", c: "Errada. A lei limita a duas alíneas." },
      { t: "Quando o empregador não cumprir as obrigações do contrato (alínea ‘d’) ou reduzir o trabalho por peça/tarefa afetando o salário (alínea ‘g’).", c: "Correta. Art. 483, § 3º." },
      { t: "Apenas quando sofrer ofensa física (alínea ‘f’).", c: "Errada. Nesse caso, a permanência não é a faculdade prevista no § 3º." },
      { t: "Em nenhuma hipótese; deve sempre se afastar.", c: "Errada. O § 3º prevê a faculdade de permanecer." }
    ],
    correta: 1,
    explicacao: "Rescisão indireta = ‘justa causa do empregador’. Pode continuar trabalhando nas alíneas ‘d’ e ‘g’ (§ 3º)."
  },
  {
    id: "q43", tema: "Extinção do contrato", artigos: "Art. 487; Lei 12.506/2011", nivel: "intermediário",
    enunciado: "Joaquim foi dispensado sem justa causa após 5 anos completos de serviço na mesma empresa. Qual a duração do seu aviso prévio?",
    alternativas: [
      { t: "30 dias.", c: "Errada. Ignora a proporcionalidade da Lei 12.506/2011." },
      { t: "45 dias.", c: "Correta. 30 dias + 3 dias por ano completo de serviço (5 × 3 = 15), até o máximo de 90 dias." },
      { t: "60 dias.", c: "Errada. Seriam necessários 10 anos." },
      { t: "90 dias.", c: "Errada. 90 é o teto, alcançado com 20 anos." }
    ],
    correta: 1,
    explicacao: "Aviso proporcional: 30 + 3 por ano completo, máximo 90. É direito do empregado (o TST entende que a proporcionalidade não se aplica a favor do empregador). Redução no aviso trabalhado: 2h/dia ou 7 dias corridos (art. 488)."
  },
  {
    id: "q44", tema: "Extinção do contrato", artigos: "Art. 484; Súmula 14 TST", nivel: "intermediário",
    enunciado: "Reconhecida a culpa recíproca na extinção do contrato, o empregado tem direito a:",
    alternativas: [
      { t: "Nada, pois também deu causa ao término.", c: "Errada. A culpa recíproca reduz, não elimina os direitos." },
      { t: "50% do aviso prévio, do 13º salário e das férias proporcionais, e indenização do FGTS de 20%.", c: "Correta. Súmula 14 do TST e art. 484 da CLT (indenização pela metade)." },
      { t: "Todas as verbas integralmente.", c: "Errada. A culpa recíproca reduz pela metade parte das verbas." },
      { t: "Apenas multa de 40% do FGTS.", c: "Errada. A indenização do FGTS cai para 20% (art. 18, § 2º, da Lei 8.036/90)." }
    ],
    correta: 1,
    explicacao: "Culpa recíproca: metade do aviso, do 13º e das férias proporcionais; FGTS com 20%. Não confunda com o distrato (484-A)."
  },

  /* ============ ESTABILIDADES ============ */
  {
    id: "q45", tema: "Estabilidades", artigos: "ADCT, art. 10, II, ‘b’; art. 391-A CLT", nivel: "intermediário",
    enunciado: "Patrícia foi dispensada sem justa causa e, durante o aviso prévio indenizado, descobriu que estava grávida desde antes da dispensa. O empregador não sabia. Ela:",
    alternativas: [
      { t: "Não tem estabilidade, pois o empregador desconhecia a gravidez.", c: "Errada. O desconhecimento do empregador não afasta a garantia (Súmula 244, I, TST; STF, Tema 497: basta que a gravidez seja anterior à dispensa)." },
      { t: "Tem estabilidade da confirmação da gravidez até 5 meses após o parto, inclusive se a confirmação ocorrer no aviso prévio.", c: "Correta. ADCT, art. 10, II, ‘b’, e art. 391-A da CLT." },
      { t: "Tem estabilidade de 12 meses após o parto.", c: "Errada. São 5 meses após o parto." },
      { t: "Só tem direito à licença-maternidade, sem estabilidade.", c: "Errada. A garantia de emprego é constitucional." }
    ],
    correta: 1,
    explicacao: "Gestante: da confirmação até 5 meses após o parto; vale no aviso prévio (391-A); desconhecimento do empregador é irrelevante."
  },
  {
    id: "q46", tema: "Estabilidades", artigos: "Arts. 543, § 3º, e 853", nivel: "avançado",
    enunciado: "Sobre o dirigente sindical, assinale a correta:",
    alternativas: [
      { t: "Tem estabilidade desde o registro da candidatura até 1 ano após o final do mandato, e só pode ser dispensado por falta grave apurada em inquérito judicial.", c: "Correta. Art. 543, § 3º, CLT; art. 8º, VIII, CF; Súmula 379 do TST (exige inquérito)." },
      { t: "A estabilidade começa somente com a posse no cargo.", c: "Errada. Começa no registro da candidatura." },
      { t: "Pode ser dispensado por justa causa como qualquer empregado, sem processo judicial.", c: "Errada. A dispensa do dirigente exige inquérito para apuração de falta grave." },
      { t: "O inquérito pode ser ajuizado a qualquer tempo.", c: "Errada. O prazo é de 30 dias contados da suspensão do empregado (art. 853), prazo decadencial (Súmula 403 do STF)." }
    ],
    correta: 0,
    explicacao: "Dirigente sindical: candidatura → 1 ano após o mandato. Dispensa só com inquérito (30 dias da suspensão, art. 853)."
  },
  {
    id: "q47", tema: "Estabilidades", artigos: "Lei 8.213/91, art. 118; Súmula 378 TST", nivel: "intermediário",
    enunciado: "O empregado que sofre acidente de trabalho tem garantia de emprego:",
    alternativas: [
      { t: "Por 12 meses após a cessação do auxílio-doença acidentário, independentemente de auxílio-acidente.", c: "Correta. Art. 118 da Lei 8.213/91. Pressupõe afastamento superior a 15 dias e recebimento do benefício acidentário, salvo doença profissional constatada após a dispensa com nexo causal (Súmula 378, II)." },
      { t: "Por 5 meses após o retorno.", c: "Errada. 5 meses após o parto é o prazo da gestante." },
      { t: "Por tempo indeterminado.", c: "Errada. É garantia provisória de 12 meses." },
      { t: "Somente se o afastamento for inferior a 15 dias.", c: "Errada. É o contrário: exige afastamento superior a 15 dias com benefício acidentário." }
    ],
    correta: 0,
    explicacao: "Acidentário: 12 meses após a cessação do auxílio-doença acidentário (art. 118). Também vale no contrato por prazo determinado (Súmula 378, III)."
  },

  /* ============ DIREITO COLETIVO ============ */
  {
    id: "q48", tema: "Direito coletivo", artigos: "Arts. 611-A e 611-B", nivel: "avançado",
    enunciado: "Uma convenção coletiva prevê: (I) enquadramento do grau de insalubridade; (II) redução do percentual do FGTS; (III) banco de horas anual; (IV) supressão do 13º salário. São válidas:",
    alternativas: [
      { t: "I e III apenas.", c: "Correta. Enquadramento do grau de insalubridade (611-A, XII) e banco de horas anual (611-A, II) podem ser negociados. FGTS (611-B, III) e 13º (611-B, V) são objeto ilícito." },
      { t: "Todas, pois o negociado prevalece sobre o legislado.", c: "Errada. O art. 611-B lista direitos que não podem ser suprimidos ou reduzidos." },
      { t: "II e IV apenas.", c: "Errada. São justamente as cláusulas ilícitas." },
      { t: "Nenhuma, pois norma coletiva não pode afastar a lei.", c: "Errada. Desde 2017 (e com o aval do STF no Tema 1046) a negociação coletiva pode prevalecer sobre a lei, respeitados os direitos absolutamente indisponíveis." }
    ],
    correta: 0,
    explicacao: "611-A: o que PODE (jornada, banco de horas, intervalo ≥ 30 min, enquadramento de insalubridade…). 611-B: o que NÃO PODE (FGTS, 13º, salário mínimo, férias, normas de saúde e segurança…). STF Tema 1046 validou a lógica."
  },
  {
    id: "q49", tema: "Direito coletivo", artigos: "Arts. 614, § 3º, e 620", nivel: "intermediário",
    enunciado: "Sobre convenções e acordos coletivos, é correto afirmar:",
    alternativas: [
      { t: "A vigência pode ser de até 4 anos, com ultratividade.", c: "Errada. A vigência máxima é de 2 anos e a ultratividade é vedada (art. 614, § 3º)." },
      { t: "As condições do acordo coletivo sempre prevalecerão sobre as da convenção coletiva.", c: "Correta. Art. 620 (redação de 2017): o acordo, mais específico, prevalece." },
      { t: "Prevalece sempre a norma mais favorável ao trabalhador entre acordo e convenção.", c: "Errada. Era a lógica da redação antiga do art. 620. Hoje o acordo prevalece." },
      { t: "Acordo coletivo é celebrado entre dois sindicatos.", c: "Errada. Entre dois sindicatos é a CONVENÇÃO. O acordo é entre o sindicato profissional e uma ou mais empresas (art. 611, § 1º)." }
    ],
    correta: 1,
    explicacao: "Convenção = sindicato × sindicato. Acordo = sindicato × empresa(s). Vigência ≤ 2 anos, sem ultratividade. Acordo prevalece sobre convenção."
  },
  {
    id: "q50", tema: "Direito coletivo", artigos: "Arts. 578 e 579; STF Tema 935", nivel: "avançado",
    enunciado: "Sobre o custeio sindical, é correto afirmar:",
    alternativas: [
      { t: "A contribuição sindical continua obrigatória para todos os empregados.", c: "Errada. Desde 2017 depende de autorização prévia e expressa (arts. 578 e 579), o que o STF validou (ADI 5794)." },
      { t: "A contribuição sindical depende de autorização prévia e expressa; e o STF admitiu a contribuição assistencial fixada em norma coletiva para todos os empregados, inclusive não filiados, assegurado o direito de oposição.", c: "Correta. Arts. 578/579 e STF, Tema 935 (2023)." },
      { t: "Nenhuma contribuição pode ser cobrada de não filiados, em hipótese alguma.", c: "Errada. O STF (Tema 935) admitiu a contribuição assistencial com direito de oposição." },
      { t: "A contribuição assistencial dispensa direito de oposição.", c: "Errada. O direito de oposição é condição da validade." }
    ],
    correta: 1,
    explicacao: "Sindical: facultativa (autorização prévia e expressa). Assistencial: pode alcançar não filiados se prevista em norma coletiva, com direito de oposição (STF Tema 935)."
  },

  /* ============ DANO EXTRAPATRIMONIAL ============ */
  {
    id: "q51", tema: "Dano extrapatrimonial", artigos: "Art. 223-G, § 1º; ADIs 6050, 6069 e 6082", nivel: "avançado",
    enunciado: "Sobre a ‘tarifação’ do dano extrapatrimonial no art. 223-G, § 1º, da CLT, à luz do julgamento do STF:",
    alternativas: [
      { t: "Os limites (3, 5, 20 e 50 vezes o último salário) são tetos absolutos que o juiz nunca pode ultrapassar.", c: "Errada. O STF interpretou os limites como critérios orientativos." },
      { t: "Os parâmetros são constitucionais como critérios orientativos, podendo o juiz fixar valores superiores conforme as circunstâncias do caso.", c: "Correta. É a tese firmada pelo STF nas ADIs 6050, 6069 e 6082 (2023)." },
      { t: "A tarifação foi integralmente declarada inconstitucional e removida da CLT.", c: "Errada. O texto permanece; o STF apenas lhe deu interpretação conforme." },
      { t: "Os parâmetros se aplicam somente aos danos materiais.", c: "Errada. Tratam de dano extrapatrimonial (moral, existencial etc.)." }
    ],
    correta: 1,
    explicacao: "Graduação do 223-G, § 1º: leve até 3×, média até 5×, grave até 20×, gravíssima até 50× o último salário. Para o STF: são orientativos, não teto."
  },

  /* ============ PROCESSO DO TRABALHO ============ */
  {
    id: "q52", tema: "Processo do trabalho", artigos: "Art. 791; Súmula 425 TST", nivel: "intermediário",
    enunciado: "O jus postulandi (art. 791 da CLT), segundo a Súmula 425 do TST, NÃO alcança:",
    alternativas: [
      { t: "A reclamação trabalhista na Vara do Trabalho.", c: "Errada. É justamente onde o jus postulandi se aplica." },
      { t: "O recurso ordinário para o TRT.", c: "Errada. Nas instâncias ordinárias (Vara e TRT) a parte pode atuar sem advogado." },
      { t: "A ação rescisória, a ação cautelar, o mandado de segurança e os recursos de competência do TST.", c: "Correta. Súmula 425 do TST." },
      { t: "A audiência de conciliação.", c: "Errada. Pode atuar pessoalmente." }
    ],
    correta: 2,
    explicacao: "Jus postulandi: só Vara e TRT. Fora: TST, rescisória, cautelar, mandado de segurança. Acordo extrajudicial (855-B) também exige advogado."
  },
  {
    id: "q53", tema: "Processo do trabalho", artigos: "Art. 840, §§ 1º e 3º", nivel: "básico",
    enunciado: "Na reclamação trabalhista escrita, segundo a CLT:",
    alternativas: [
      { t: "O pedido deve ser certo, determinado e com indicação de seu valor; os pedidos que não atenderem a isso serão extintos sem resolução do mérito.", c: "Correta. Art. 840, §§ 1º e 3º." },
      { t: "Basta indicar os fatos, sem valores, que o juiz liquidará depois.", c: "Errada. Desde 2017 é obrigatória a indicação do valor." },
      { t: "Pedidos sem valor são julgados improcedentes.", c: "Errada. A consequência é extinção SEM resolução do mérito (não improcedência)." },
      { t: "Só a reclamação verbal exige valor.", c: "Errada. A exigência do § 1º é para a reclamação escrita; a verbal é reduzida a termo (§ 2º) observando o mesmo padrão." }
    ],
    correta: 0,
    explicacao: "Inicial trabalhista: pedido certo, determinado e com valor (§ 1º). Sem valor → extinção sem mérito (§ 3º). O TST entende que o valor pode ser estimado."
  },
  {
    id: "q54", tema: "Processo do trabalho", artigos: "Art. 844, §§ 2º e 3º; ADI 5766", nivel: "avançado",
    enunciado: "O reclamante, beneficiário da justiça gratuita, faltou injustificadamente à audiência e o processo foi arquivado. Sobre as custas:",
    alternativas: [
      { t: "Não há custas, pois ele é beneficiário da justiça gratuita.", c: "Errada. O art. 844, § 2º, impõe custas mesmo ao beneficiário, e o STF manteve essa regra na ADI 5766." },
      { t: "Ele será condenado às custas, salvo se comprovar, em 15 dias, motivo legalmente justificável para a ausência; e o pagamento é condição para nova demanda.", c: "Correta. Art. 844, §§ 2º e 3º. O STF considerou essa regra constitucional." },
      { t: "Pagará custas em dobro.", c: "Errada. Não existe dobra." },
      { t: "O processo segue à revelia do reclamante.", c: "Errada. A ausência do RECLAMANTE gera arquivamento; a do RECLAMADO gera revelia." }
    ],
    correta: 1,
    explicacao: "Ausência do reclamante → arquivamento + custas (mesmo gratuito), salvo justificativa em 15 dias. Ausência do reclamado → revelia e confissão. Cuidado: na ADI 5766 o STF derrubou outras regras (honorários pagos com créditos do processo), mas manteve o 844, § 2º."
  },
  {
    id: "q55", tema: "Processo do trabalho", artigos: "Art. 843, § 3º; art. 844, § 5º", nivel: "intermediário",
    enunciado: "Sobre a representação da empresa reclamada em audiência:",
    alternativas: [
      { t: "O preposto precisa ser empregado da empresa.", c: "Errada. Desde 2017, o art. 843, § 3º, dispensa essa condição (superando a Súmula 377 do TST)." },
      { t: "O preposto não precisa ser empregado; e, se a reclamada faltar mas seu advogado comparecer, serão aceitos a contestação e os documentos apresentados.", c: "Correta. Art. 843, § 3º, e art. 844, § 5º." },
      { t: "A ausência da reclamada, mesmo com advogado presente, impede a juntada da defesa.", c: "Errada. O art. 844, § 5º, determina a aceitação da contestação e dos documentos." },
      { t: "O preposto deve ser sempre o sócio da empresa.", c: "Errada. Qualquer pessoa que tenha conhecimento do fato pode ser preposto." }
    ],
    correta: 1,
    explicacao: "Preposto: não precisa ser empregado, mas deve conhecer os fatos (suas declarações obrigam a empresa). Advogado presente salva a defesa escrita."
  },
  {
    id: "q56", tema: "Processo do trabalho", artigos: "Art. 791-A; ADI 5766", nivel: "avançado",
    enunciado: "Sobre os honorários advocatícios de sucumbência na Justiça do Trabalho:",
    alternativas: [
      { t: "Não existem na Justiça do Trabalho.", c: "Errada. Foram instituídos pelo art. 791-A em 2017." },
      { t: "São fixados entre 5% e 15%; e, segundo o STF, é inconstitucional usar créditos obtidos pelo beneficiário da justiça gratuita no processo para pagá-los, ficando a obrigação sob condição suspensiva.", c: "Correta. Art. 791-A, caput e § 4º, com a interpretação dada pelo STF na ADI 5766." },
      { t: "São fixados entre 10% e 20%, como no CPC.", c: "Errada. Na CLT a faixa é de 5% a 15%." },
      { t: "Não incidem em caso de sucumbência recíproca.", c: "Errada. O § 3º do art. 791-A prevê honorários na sucumbência recíproca, vedada a compensação." }
    ],
    correta: 1,
    explicacao: "Honorários CLT: 5% a 15%. Beneficiário da gratuidade: obrigação suspensa por 2 anos; não pode ser paga com o que ele ganhou no processo (ADI 5766)."
  },
  {
    id: "q57", tema: "Recursos", artigos: "Arts. 775, 895 e 897-A", nivel: "básico",
    enunciado: "Assinale a alternativa correta sobre prazos no processo do trabalho:",
    alternativas: [
      { t: "O recurso ordinário tem prazo de 15 dias corridos.", c: "Errada. 15 dias é o prazo da apelação no CPC. No processo do trabalho, os recursos têm, em regra, 8 dias." },
      { t: "O recurso ordinário tem prazo de 8 dias, os embargos de declaração de 5 dias, e os prazos são contados em dias úteis.", c: "Correta. Art. 895 (8 dias), art. 897-A (5 dias) e art. 775 (dias úteis, desde 2017)." },
      { t: "Os prazos processuais trabalhistas são contados em dias corridos.", c: "Errada. Desde a Reforma, contam-se em dias úteis (art. 775)." },
      { t: "Os embargos de declaração têm prazo de 8 dias.", c: "Errada. São 5 dias." }
    ],
    correta: 1,
    explicacao: "Regra de ouro: recursos trabalhistas = 8 dias (RO, RR, AP, AI, embargos no TST). Embargos de declaração = 5 dias. Contagem em dias úteis."
  },
  {
    id: "q58", tema: "Recursos", artigos: "Art. 899, §§ 9º, 10 e 11", nivel: "intermediário",
    enunciado: "Sobre o depósito recursal, assinale a correta:",
    alternativas: [
      { t: "É devido também pelo reclamante que recorre.", c: "Errada. O depósito recursal é garantia do juízo exigida do empregador condenado em pecúnia (Súmula 161 do TST)." },
      { t: "É reduzido pela metade para entidades sem fins lucrativos, empregadores domésticos, MEI, microempresas e empresas de pequeno porte; e isento para beneficiários da justiça gratuita, entidades filantrópicas e empresas em recuperação judicial.", c: "Correta. Art. 899, §§ 9º e 10." },
      { t: "Não pode ser substituído por fiança bancária.", c: "Errada. O § 11 admite fiança bancária ou seguro garantia judicial." },
      { t: "Empresas em recuperação judicial pagam o depósito em dobro.", c: "Errada. São isentas (§ 10)." }
    ],
    correta: 1,
    explicacao: "Depósito recursal: metade (§ 9º) — sem fins lucrativos, doméstico, MEI, ME, EPP. Isenção (§ 10) — gratuidade, filantrópicas, recuperação judicial. Substituível por fiança/seguro (§ 11)."
  },
  {
    id: "q59", tema: "Processo do trabalho", artigos: "Arts. 852-A, 852-B e 852-H", nivel: "intermediário",
    enunciado: "Sobre o procedimento sumaríssimo, é correto afirmar:",
    alternativas: [
      { t: "Aplica-se a causas de até 60 salários mínimos, inclusive contra a Administração direta.", c: "Errada. O limite é de 40 salários mínimos e excluem-se a Administração direta, autárquica e fundacional (art. 852-A)." },
      { t: "Aplica-se a causas de até 40 salários mínimos, não se faz citação por edital, e cada parte pode levar até 2 testemunhas.", c: "Correta. Arts. 852-A, 852-B, II, e 852-H, § 2º." },
      { t: "Cada parte pode levar até 3 testemunhas.", c: "Errada. 3 testemunhas é no rito ordinário (art. 821); 6 no inquérito para apuração de falta grave." },
      { t: "Admite citação por edital.", c: "Errada. O art. 852-B, II, a proíbe." }
    ],
    correta: 1,
    explicacao: "Sumaríssimo: até 40 SM; sem Administração direta/autárquica/fundacional; sem edital; 2 testemunhas. Ordinário: 3. Inquérito: 6."
  },
  {
    id: "q60", tema: "Processo do trabalho", artigos: "Arts. 855-B a 855-E", nivel: "intermediário",
    enunciado: "No processo de homologação de acordo extrajudicial:",
    alternativas: [
      { t: "As partes podem ser representadas pelo mesmo advogado, para economizar.", c: "Errada. O art. 855-B, § 1º, exige advogados distintos." },
      { t: "O processo começa por petição conjunta, com representação obrigatória por advogado, e as partes não podem ter advogado comum.", c: "Correta. Art. 855-B, caput e § 1º. O trabalhador pode ser assistido pelo advogado do sindicato (§ 2º)." },
      { t: "O juiz é obrigado a homologar o acordo apresentado.", c: "Errada. O juiz pode recusar a homologação, em decisão fundamentada (Súmula 418 do TST)." },
      { t: "A petição de acordo não afeta o prazo prescricional.", c: "Errada. Suspende a prescrição quanto aos direitos nela especificados (art. 855-E)." }
    ],
    correta: 1,
    explicacao: "Acordo extrajudicial: petição conjunta + advogados diferentes + juiz pode recusar + suspende a prescrição."
  },
  {
    id: "q61", tema: "Processo do trabalho", artigos: "Art. 7º, XXIX, CF; arts. 11 e 11-A", nivel: "intermediário",
    enunciado: "Tiago foi dispensado em 10/03/2024 e ajuizou ação em 05/02/2026. Quanto à prescrição:",
    alternativas: [
      { t: "A ação está prescrita, pois passaram mais de 2 anos da admissão.", c: "Errada. O prazo bienal conta da EXTINÇÃO do contrato, não da admissão." },
      { t: "A ação é tempestiva e ele pode cobrar créditos dos 5 anos anteriores ao ajuizamento, ou seja, desde 05/02/2021.", c: "Correta. Ajuizou dentro de 2 anos da extinção; os 5 anos contam para trás a partir do ajuizamento (Súmula 308, I, TST)." },
      { t: "Pode cobrar os 5 anos anteriores à dispensa (desde 10/03/2019).", c: "Errada. Os 5 anos contam do AJUIZAMENTO da ação, e não da dispensa." },
      { t: "Pode cobrar todo o contrato, pois créditos trabalhistas não prescrevem.", c: "Errada. Créditos trabalhistas prescrevem (art. 7º, XXIX, CF)." }
    ],
    correta: 1,
    explicacao: "Prescrição: 2 anos da extinção para ajuizar (bienal) + 5 anos para trás a contar do ajuizamento (quinquenal). Intercorrente: 2 anos, pode ser declarada de ofício (art. 11-A)."
  },
  {
    id: "q62", tema: "Processo do trabalho", artigos: "Arts. 651 e 800", nivel: "intermediário",
    enunciado: "Sobre competência territorial e exceção de incompetência:",
    alternativas: [
      { t: "A regra geral é o foro do domicílio do reclamante.", c: "Errada. A regra geral é o local da prestação dos serviços (art. 651)." },
      { t: "A regra geral é o local da prestação dos serviços; e a exceção de incompetência territorial deve ser apresentada em 5 dias da notificação, antes da audiência.", c: "Correta. Art. 651, caput, e art. 800." },
      { t: "A exceção de incompetência territorial deve ser apresentada na própria audiência, com a contestação.", c: "Errada. Desde 2017 é apresentada no prazo de 5 dias da notificação, antes da audiência (art. 800), e o processo fica suspenso." },
      { t: "A incompetência territorial pode ser declarada de ofício a qualquer tempo.", c: "Errada. A incompetência territorial é relativa e depende de arguição." }
    ],
    correta: 1,
    explicacao: "Competência territorial: local da prestação (art. 651). Empresa que atua em vários lugares: empregado pode escolher entre o local da contratação e o da prestação (§ 3º). Exceção: 5 dias da notificação."
  },
  {
    id: "q63", tema: "Execução", artigos: "Arts. 878 e 884", nivel: "intermediário",
    enunciado: "Sobre a execução trabalhista, é correto afirmar:",
    alternativas: [
      { t: "O juiz sempre pode iniciar a execução de ofício.", c: "Errada. Desde 2017, a execução de ofício só cabe quando as partes não estiverem representadas por advogado (art. 878)." },
      { t: "A execução de ofício só é permitida quando as partes não tiverem advogado; e, garantida a execução, o executado tem 5 dias para apresentar embargos.", c: "Correta. Art. 878 e art. 884." },
      { t: "Os embargos à execução podem ser opostos sem garantia do juízo por qualquer executado.", c: "Errada. Em regra, exige-se garantia. A exceção é para entidades filantrópicas e seus diretores (art. 884, § 6º)." },
      { t: "O prazo dos embargos à execução é de 15 dias.", c: "Errada. 15 dias é a impugnação no CPC. Na CLT são 5 dias." }
    ],
    correta: 1,
    explicacao: "Execução de ofício: só se as partes não têm advogado. Embargos à execução: 5 dias após a garantia. Protesto/BNDT: após 45 dias da citação sem garantia (art. 883-A)."
  },
  {
    id: "q64", tema: "Processo do trabalho", artigos: "Art. 818", nivel: "básico",
    enunciado: "Pela CLT, o ônus da prova incumbe:",
    alternativas: [
      { t: "Sempre ao empregador, por ser a parte mais forte.", c: "Errada. A CLT tem regra própria de distribuição." },
      { t: "Ao reclamante, quanto ao fato constitutivo do seu direito; e ao reclamado, quanto aos fatos impeditivos, modificativos ou extintivos; podendo o juiz distribuí-lo de modo diverso em decisão fundamentada.", c: "Correta. Art. 818, I, II e § 1º." },
      { t: "Sempre ao reclamante, que alega.", c: "Errada. O reclamado tem o ônus dos fatos que ele opõe." },
      { t: "Ao juiz, que deve buscar a verdade real.", c: "Errada. O juiz tem poderes instrutórios, mas o ônus é das partes." }
    ],
    correta: 1,
    explicacao: "Ônus: constitutivo → reclamante; impeditivo, modificativo, extintivo → reclamado. Distribuição dinâmica é possível (§ 1º), com decisão fundamentada e antes da instrução."
  },
  {
    id: "q65", tema: "Contratos de trabalho", artigos: "Arts. 474, 476 e 476-A", nivel: "avançado",
    enunciado: "Sobre suspensão e interrupção do contrato de trabalho, assinale a correta:",
    alternativas: [
      { t: "Na interrupção, o empregado não trabalha nem recebe salário.", c: "Errada. Isso é a suspensão. Na interrupção, ele não trabalha, mas recebe e o tempo conta." },
      { t: "A suspensão disciplinar por mais de 30 dias consecutivos importa rescisão injusta do contrato.", c: "Correta. Art. 474." },
      { t: "Os primeiros 15 dias de afastamento por doença são hipótese de suspensão.", c: "Errada. São interrupção (o empregador paga). A partir do 16º dia, com benefício do INSS, há suspensão." },
      { t: "A suspensão para qualificação profissional (lay-off) pode durar até 1 ano.", c: "Errada. O art. 476-A prevê de 2 a 5 meses, mediante previsão em norma coletiva e aquiescência do empregado." }
    ],
    correta: 1,
    explicacao: "Interrupção: não trabalha, RECEBE, conta tempo. Suspensão: não trabalha, NÃO recebe, em regra não conta. Suspensão disciplinar > 30 dias = rescisão injusta (art. 474)."
  }
];
