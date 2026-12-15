const LICOES = [
  [
    [
      "Música e som",
      "O som nasce de vibrações que se propagam até nossos ouvidos. A música organiza sons e silêncios de maneira expressiva.",
      "Ouça um som e observe a onda ilustrada.",
      "O que produz o som?",
      [
        "Vibrações",
        "Somente luz",
        "Ausência de movimento"
      ],
      0,
      "wave"
    ],
    [
      "Melodia",
      "É uma sucessão de notas que percebemos como uma ideia musical.",
      "Compare uma sequência de notas com notas simultâneas.",
      "Qual exemplo é uma melodia?",
      [
        "Notas sucessivas",
        "Três notas simultâneas",
        "Somente silêncio"
      ],
      0,
      "melody"
    ],
    [
      "Harmonia",
      "É a organização das alturas que soam juntas ou se relacionam ao longo da música.",
      "Ouça três notas formando um acorde.",
      "Quando três notas soam juntas, o que podemos estudar?",
      [
        "Harmonia",
        "Apenas duração",
        "Apenas velocidade"
      ],
      0,
      "harmony"
    ],
    [
      "Ritmo",
      "Organiza sons e silêncios no tempo. A pulsação é uma referência regular; o ritmo pode variar sobre ela.",
      "Ouça dois padrões com durações diferentes.",
      "O ritmo organiza principalmente o quê?",
      [
        "A cor dos instrumentos",
        "Sons e silêncios no tempo",
        "O nome das claves"
      ],
      1,
      "rhythm"
    ],
    [
      "Duração",
      "Distingue sons curtos e longos, independentemente da altura.",
      "Compare dois sons de mesma altura e durações diferentes.",
      "Qual som dura mais?",
      [
        "Som A",
        "Som B",
        "São iguais"
      ],
      1,
      "duration"
    ],
    [
      "Intensidade",
      "Permite distinguir sons mais fortes e mais fracos. Não é o mesmo que altura.",
      "Compare os volumes de dois sons de mesma frequência.",
      "Qual som tem maior intensidade?",
      [
        "Som A",
        "Som B",
        "São iguais"
      ],
      1,
      "volume"
    ],
    [
      "Altura",
      "Distingue sons graves e agudos. Frequências maiores correspondem a alturas mais agudas.",
      "Ouça um som grave e outro agudo.",
      "Qual som é mais agudo?",
      [
        "Som A",
        "Som B",
        "São iguais"
      ],
      1,
      "pitch"
    ],
    [
      "Timbre",
      "É a qualidade sonora que permite distinguir fontes sonoras, mesmo quando produzem a mesma nota.",
      "Ouça a mesma nota com ondas de formatos diferentes.",
      "O que mudou entre os exemplos?",
      [
        "A altura",
        "O timbre",
        "A duração"
      ],
      1,
      "timbre"
    ],
    [
      "Notas musicais",
      "Os sete nomes naturais são Dó, Ré, Mi, Fá, Sol, Lá e Si. A sequência volta a Dó em outra oitava.",
      "Toque as notas em ordem no teclado.",
      "Qual nota vem depois de Mi na sequência ascendente?",
      [
        "Ré",
        "Fá",
        "Sol"
      ],
      1,
      "piano"
    ],
    [
      "Pentagrama",
      "A pauta possui cinco linhas e quatro espaços contados de baixo para cima. Linhas suplementares ampliam a região de escrita.",
      "Identifique linhas, espaços e a posição das notas.",
      "Quantos espaços existem entre as cinco linhas?",
      [
        "4",
        "5",
        "6"
      ],
      0,
      "staff"
    ],
    [
      "Claves",
      "A clave de Sol na segunda linha, a de Dó na terceira e a de Fá na quarta estabelecem notas de referência. Outras posições também existem.",
      "Escolha uma clave e pratique a leitura.",
      "Na clave de Fá na quarta linha, qual nota está nessa linha?",
      [
        "Sol",
        "Dó",
        "Fá"
      ],
      2,
      "clefs"
    ]
  ],
  [
    [
      "Figuras de som e silêncio",
      "Figuras representam durações de sons; pausas representam durações de silêncio.",
      "Compare os símbolos e escute os exemplos.",
      "O que uma pausa indica?",
      [
        "Silêncio",
        "Som mais agudo",
        "Aumento de volume"
      ],
      0,
      "figures"
    ],
    [
      "Equivalência das figuras",
      "Uma semibreve equivale a duas mínimas, quatro semínimas, oito colcheias ou dezesseis semicolcheias. A unidade de tempo depende do compasso.",
      "Compare durações equivalentes.",
      "Quantas colcheias equivalem a uma mínima?",
      [
        "2",
        "4",
        "8"
      ],
      1,
      "figures"
    ],
    [
      "Partes da nota",
      "Cabeça, haste e bandeirola são componentes da escrita musical. Bandeirolas podem ser agrupadas em barras.",
      "Observe os símbolos e seus componentes.",
      "Qual componente pode ser substituído por uma barra de ligação entre colcheias?",
      [
        "Cabeça",
        "Bandeirola",
        "Clave"
      ],
      1,
      "figures"
    ],
    [
      "Compasso",
      "O compasso organiza a música em agrupamentos de tempos.",
      "Ouça um padrão de quatro pulsos com destaque no primeiro.",
      "O compasso organiza o quê?",
      [
        "Tempos",
        "Timbres",
        "Instrumentos"
      ],
      0,
      "meter4"
    ],
    [
      "Barras de compasso",
      "A barra simples separa compassos; a dupla pode marcar seções; a final indica encerramento.",
      "Observe os três símbolos.",
      "Qual barra indica o encerramento da peça?",
      [
        "Simples",
        "Final",
        "Nenhuma"
      ],
      1,
      "bars"
    ],
    [
      "Fórmula em quatro",
      "Em 4/4 há quatro semínimas por compasso. O número de baixo indica a figura de referência.",
      "Conte quatro pulsos e repita.",
      "Em 4/4, qual figura vale um tempo?",
      [
        "Mínima",
        "Semínima",
        "Colcheia"
      ],
      1,
      "meter4"
    ],
    [
      "Ritmo e pulsação",
      "O pulso mantém regularidade, enquanto as figuras podem ocupar frações ou múltiplos dele.",
      "Compare pulso regular e padrão rítmico.",
      "Qual elemento fornece uma referência regular?",
      [
        "Pulsação",
        "Timbre",
        "Clave"
      ],
      0,
      "rhythm"
    ],
    [
      "Prática rítmica",
      "Marque o pulso com a mão e vocalize uma sílaba contínua durante as notas longas, respeitando os silêncios.",
      "Acompanhe os cliques e pratique.",
      "Durante uma pausa, o pulso deve continuar?",
      [
        "Sim",
        "Não",
        "Somente em notas agudas"
      ],
      0,
      "metro"
    ]
  ],
  [
    [
      "Endecagrama",
      "As claves podem ser relacionadas por um sistema de onze linhas que evidencia a continuidade das alturas. O Dó central conecta as regiões.",
      "Compare a leitura nas três claves.",
      "Uma mesma altura pode ser escrita em claves diferentes?",
      [
        "Sim",
        "Não",
        "Apenas na clave de Sol"
      ],
      0,
      "clefs"
    ],
    [
      "Leitura rítmica",
      "Vocalize uma sílaba neutra seguindo as durações, sem precisar cantar alturas.",
      "Ouça e imite o padrão.",
      "A leitura rítmica prioriza o quê?",
      [
        "Durações e pausas",
        "Apenas timbre",
        "Armadura"
      ],
      0,
      "rhythm"
    ],
    [
      "Leitura métrica",
      "Pronuncie os nomes das notas respeitando o ritmo, sem precisar entoar suas alturas.",
      "Leia as notas apresentadas.",
      "Na leitura métrica, o que se pronuncia?",
      [
        "Os nomes das notas",
        "Somente números",
        "Somente uma vogal"
      ],
      0,
      "staff"
    ],
    [
      "Solfejo",
      "Cante as alturas das notas respeitando suas durações.",
      "Ouça a sequência e tente cantar.",
      "Solfejar envolve o quê?",
      [
        "Somente falar",
        "Cantar alturas e ritmos",
        "Somente marcar o pulso"
      ],
      1,
      "melody"
    ],
    [
      "Condução",
      "A condução representa visualmente os tempos do compasso com gestos regulares.",
      "Acompanhe os pontos numerados.",
      "O gesto deve preservar o quê?",
      [
        "Regularidade da pulsação",
        "Velocidade aleatória",
        "Volume máximo"
      ],
      0,
      "conduct4"
    ],
    [
      "Solfejo em quatro",
      "A condução em quatro costuma marcar baixo, dentro, fora e alto, considerando a mão usada.",
      "Acompanhe o movimento animado.",
      "Quantos movimentos tem o ciclo em quatro?",
      [
        "2",
        "3",
        "4"
      ],
      2,
      "conduct4"
    ],
    [
      "Metrônomo",
      "O metrônomo fornece pulsos regulares. BPM indica batidas por minuto.",
      "Ajuste 60 e 120 BPM e compare.",
      "Qual andamento tem pulsos mais próximos?",
      [
        "60 BPM",
        "120 BPM",
        "São iguais"
      ],
      1,
      "metro"
    ]
  ],
  [
    [
      "Ligadura de valor",
      "Une notas da mesma altura e soma suas durações, sem novo ataque.",
      "Compare dois ataques com um som sustentado.",
      "Que notas podem ser unidas por ligadura de valor?",
      [
        "Mesma altura",
        "Qualquer altura",
        "Somente pausas"
      ],
      0,
      "duration"
    ],
    [
      "Ligadura de expressão",
      "Agrupa notas para indicar conexão de execução e fraseado, sem somar suas durações como na ligadura de valor.",
      "Ouça uma sequência ligada.",
      "Notas de alturas diferentes ligadas devem virar uma única altura?",
      [
        "Sim",
        "Não",
        "Sempre"
      ],
      1,
      "melody"
    ],
    [
      "Ponto de aumento",
      "Um ponto acrescenta metade do valor da figura; o segundo acrescenta metade do primeiro acréscimo.",
      "Compare figura simples e pontuada.",
      "Uma mínima pontuada vale quantas semínimas?",
      [
        "2",
        "3",
        "4"
      ],
      1,
      "figures"
    ],
    [
      "Intervalos",
      "Intervalos descrevem distâncias entre alturas; podem ser melódicos ou harmônicos. Contamos os nomes das notas incluindo as extremidades.",
      "Ouça notas sucessivas e simultâneas.",
      "De Dó a Mi, contando Dó, Ré e Mi, temos qual intervalo?",
      [
        "Segunda",
        "Terça",
        "Quarta"
      ],
      1,
      "interval"
    ],
    [
      "Compasso em três",
      "Em 3/4 há três semínimas; em 3/2, três mínimas.",
      "Acompanhe o agrupamento de três.",
      "Quantos tempos indica o numerador de 3/4?",
      [
        "2",
        "3",
        "4"
      ],
      1,
      "meter3"
    ],
    [
      "Condução em três",
      "Um ciclo ternário costuma seguir baixo, fora e alto.",
      "Acompanhe o gesto animado.",
      "Quantos gestos tem um ciclo ternário?",
      [
        "2",
        "3",
        "4"
      ],
      1,
      "conduct3"
    ],
    [
      "Compasso em dois",
      "Em 2/4 há duas semínimas e em 2/2 duas mínimas por compasso.",
      "Compare o agrupamento binário.",
      "Em 2/2, qual figura representa cada tempo?",
      [
        "Semínima",
        "Mínima",
        "Colcheia"
      ],
      1,
      "meter2"
    ],
    [
      "Condução em dois",
      "A condução binária alterna o gesto para baixo e o retorno para cima.",
      "Pratique o movimento em dois.",
      "Qual é o primeiro movimento usual?",
      [
        "Para baixo",
        "Para cima",
        "Para fora"
      ],
      0,
      "conduct2"
    ]
  ],
  [
    [
      "Tercinas",
      "Três figuras de uma tercina ocupam a duração normalmente atribuída a duas figuras equivalentes.",
      "Compare duas e três subdivisões no mesmo tempo.",
      "Quantas subdivisões há numa tercina?",
      [
        "2",
        "3",
        "4"
      ],
      1,
      "triplet"
    ],
    [
      "Fermata",
      "Indica prolongamento de uma nota ou pausa conforme a interpretação, sem duração adicional universal.",
      "Ouça um som normal e outro prolongado.",
      "A fermata tem duração extra sempre fixa?",
      [
        "Sim",
        "Não",
        "Sempre um tempo"
      ],
      1,
      "duration"
    ],
    [
      "Fórmulas em seis",
      "Em 6/8 há seis colcheias, normalmente agrupadas em dois tempos de três colcheias. Em 6/4 a unidade escrita é a semínima.",
      "Ouça seis pulsos agrupados em dois.",
      "Em 6/8 composto, quantos grupos principais existem?",
      [
        "2",
        "3",
        "6"
      ],
      0,
      "meter6"
    ],
    [
      "Condução em seis",
      "Podemos praticar os seis pulsos individualmente para perceber a subdivisão.",
      "Acompanhe seis pontos sequenciais.",
      "Quantos pulsos escritos há em 6/8?",
      [
        "2",
        "6",
        "8"
      ],
      1,
      "meter6"
    ],
    [
      "Condução alternativa",
      "Quando agrupamos os seis pulsos em dois tempos, cada gesto abrange três subdivisões.",
      "Acompanhe a condução binária.",
      "Quantos pulsos por gesto?",
      [
        "2",
        "3",
        "4"
      ],
      1,
      "conduct2"
    ]
  ],
  [
    [
      "Tom e semitom",
      "No sistema temperado, um tom equivale a dois semitons. Mi–Fá e Si–Dó são semitons naturais.",
      "Toque teclas vizinhas.",
      "Entre Mi e Fá naturais há:",
      [
        "Um semitom",
        "Um tom",
        "Dois tons"
      ],
      0,
      "chromatic"
    ],
    [
      "Sustenido",
      "Eleva a altura de uma nota em um semitom.",
      "Compare Fá e Fá sustenido.",
      "O sustenido faz o quê?",
      [
        "Eleva um semitom",
        "Abaixa um semitom",
        "Duplica duração"
      ],
      0,
      "chromatic"
    ],
    [
      "Bemol",
      "Abaixa a altura de uma nota em um semitom. Notas com nomes diferentes podem soar iguais no temperamento igual.",
      "Compare Si e Si bemol.",
      "O bemol faz o quê?",
      [
        "Eleva",
        "Abaixa um semitom",
        "Aumenta o volume"
      ],
      1,
      "chromatic"
    ],
    [
      "Escala cromática",
      "Percorre os doze semitons da oitava.",
      "Ouça a sequência cromática.",
      "Quantos semitons há na oitava?",
      [
        "7",
        "12",
        "16"
      ],
      1,
      "chromatic"
    ],
    [
      "Escala diatônica e graus",
      "Usa sete graus distintos, repetindo a tônica na oitava. Os graus principais incluem tônica, subdominante e dominante.",
      "Toque os graus da escala.",
      "Qual grau dá nome à escala?",
      [
        "I",
        "IV",
        "V"
      ],
      0,
      "scale"
    ],
    [
      "Escala maior",
      "A estrutura é T–T–ST–T–T–T–ST.",
      "Ouça a escala maior.",
      "Onde ocorre o primeiro semitom na escala maior?",
      [
        "I–II",
        "III–IV",
        "IV–V"
      ],
      1,
      "scale"
    ],
    [
      "Escalas com sustenidos",
      "A sequência de tônicas por quintas ascendentes inclui Sol, Ré, Lá, Mi, Si, Fá sustenido e Dó sustenido.",
      "Compare Dó maior e Sol maior.",
      "Qual alteração aparece em Sol maior?",
      [
        "Fá♯",
        "Si♭",
        "Dó♯"
      ],
      0,
      "sharpScale"
    ],
    [
      "Escalas com bemóis",
      "A sequência por quartas ascendentes inclui Fá, Si bemol, Mi bemol, Lá bemol, Ré bemol, Sol bemol e Dó bemol.",
      "Compare Dó maior e Fá maior.",
      "Qual alteração aparece em Fá maior?",
      [
        "Fá♯",
        "Si♭",
        "Mi♭"
      ],
      1,
      "flatScale"
    ]
  ],
  [
    [
      "Armadura de clave",
      "A armadura indica alterações aplicáveis às notas correspondentes em todas as oitavas, até mudança ou acidente local.",
      "Observe as sequências de acidentes.",
      "Qual é o primeiro sustenido da ordem?",
      [
        "Dó",
        "Fá",
        "Sol"
      ],
      1,
      "signatures"
    ],
    [
      "Armaduras com bemóis",
      "A ordem é Si, Mi, Lá, Ré, Sol, Dó, Fá. A tonalidade maior com um bemol é Fá maior.",
      "Identifique a ordem das alterações.",
      "Qual é o primeiro bemol?",
      [
        "Si",
        "Mi",
        "Lá"
      ],
      0,
      "signatures"
    ],
    [
      "Compasso em nove",
      "Em 9/8, nove colcheias geralmente formam três tempos compostos. Em 9/4, a figura escrita de referência é a semínima.",
      "Ouça três grupos de três.",
      "Quantos grupos principais há em 9/8?",
      [
        "2",
        "3",
        "4"
      ],
      1,
      "meter9"
    ],
    [
      "Condução em nove",
      "Pratique a subdivisão de nove pulsos, destacando os grupos.",
      "Conte os nove pulsos.",
      "Quantos pulsos há em três grupos de três?",
      [
        "6",
        "9",
        "12"
      ],
      1,
      "meter9"
    ],
    [
      "Alternativa em três",
      "A condução de 9/8 pode ser realizada em três gestos, cada qual com três colcheias.",
      "Acompanhe três movimentos.",
      "Quantas subdivisões por gesto?",
      [
        "2",
        "3",
        "4"
      ],
      1,
      "conduct3"
    ],
    [
      "Compasso em doze",
      "Em 12/8 há doze colcheias, geralmente agrupadas em quatro tempos compostos.",
      "Ouça quatro grupos de três.",
      "Quantos tempos principais em 12/8?",
      [
        "3",
        "4",
        "6"
      ],
      1,
      "meter12"
    ],
    [
      "Condução em doze",
      "Estude os doze pulsos mantendo o agrupamento ternário.",
      "Conte quatro grupos de três.",
      "Quantos pulsos escritos há em 12/8?",
      [
        "8",
        "9",
        "12"
      ],
      2,
      "meter12"
    ],
    [
      "Alternativa em quatro",
      "A condução em quatro gestos representa os quatro grupos de 12/8.",
      "Acompanhe o padrão quaternário.",
      "Quantas colcheias por gesto?",
      [
        "2",
        "3",
        "4"
      ],
      1,
      "conduct4"
    ]
  ],
  [
    [
      "Tonalidade",
      "É a organização das notas em torno de um centro tonal. A tônica oferece sensação de referência e repouso.",
      "Ouça a escala terminar na tônica.",
      "Qual é o centro tonal de Ré maior?",
      [
        "Dó",
        "Ré",
        "Mi"
      ],
      1,
      "scale"
    ],
    [
      "Acidentes ocorrentes",
      "Alteram uma nota e, normalmente, as repetições da mesma altura escrita no mesmo compasso, salvo nova indicação. Uma ligadura pode prolongar seu efeito.",
      "Compare nota natural e alterada.",
      "Qual sinal cancela uma alteração?",
      [
        "Bemol",
        "Bequadro",
        "Fermata"
      ],
      1,
      "chromatic"
    ],
    [
      "Dobrado sustenido e dobrado bemol",
      "Elevam ou abaixam a nota em dois semitons, respectivamente.",
      "Compare distâncias de dois semitons.",
      "Quanto altera um dobrado sustenido?",
      [
        "Um semitom",
        "Dois semitons",
        "Três semitons"
      ],
      1,
      "chromatic"
    ],
    [
      "Acidente de precaução",
      "Relembra uma alteração ou ausência dela para reduzir ambiguidades de leitura.",
      "Observe os símbolos de alteração.",
      "Qual é a finalidade de um acidente de precaução?",
      [
        "Evitar erro de leitura",
        "Acelerar",
        "Aumentar duração"
      ],
      0,
      "signatures"
    ]
  ],
  [
    [
      "Barras de repetição",
      "Os sinais de repetição delimitam trechos a serem retomados.",
      "Observe os símbolos de início e final.",
      "O sinal de final de repetição pede o quê?",
      [
        "Retomar o trecho indicado",
        "Mudar a clave",
        "Parar definitivamente sempre"
      ],
      0,
      "bars"
    ],
    [
      "Casas de repetição",
      "Casas numeradas indicam finais alternativos para diferentes passagens.",
      "Siga a ordem A–1–A–2.",
      "Na segunda passagem com casas 1 e 2, qual final se toca?",
      [
        "Casa 1",
        "Casa 2",
        "As duas"
      ],
      1,
      "repeat"
    ]
  ],
  [
    [
      "Graus de intensidade",
      "Piano indica suave, forte indica intenso. Entre eles há graduações como mp e mf; pp e ff indicam extremos relativos.",
      "Compare intensidades sem mudar altura.",
      "Qual indicação é mais suave?",
      [
        "pp",
        "mf",
        "ff"
      ],
      0,
      "volume"
    ],
    [
      "Crescendo e diminuendo",
      "São mudanças graduais de intensidade, sem exigir alteração da velocidade.",
      "Ouça um aumento gradual e uma redução.",
      "Crescendo altera principalmente o quê?",
      [
        "Altura",
        "Intensidade",
        "Compasso"
      ],
      1,
      "dynamics"
    ]
  ],
  [
    [
      "Acento métrico",
      "Os agrupamentos de tempos possuem hierarquia de acentos percebidos. Isso não significa tocar cada tempo forte exageradamente.",
      "Ouça o primeiro pulso destacado.",
      "Em 4/4, qual tempo normalmente recebe o acento principal?",
      [
        "Primeiro",
        "Segundo",
        "Quarto"
      ],
      0,
      "meter4"
    ],
    [
      "Compasso simples",
      "Cada tempo é normalmente subdividido em duas partes iguais.",
      "Compare subdivisão binária e ternária.",
      "Quantas subdivisões naturais por tempo simples?",
      [
        "2",
        "3",
        "4"
      ],
      0,
      "triplet"
    ],
    [
      "Compasso composto",
      "Cada tempo normalmente se subdivide em três partes iguais. A unidade de tempo costuma ser uma figura pontuada.",
      "Ouça 6/8 agrupado em dois.",
      "Quantas subdivisões naturais por tempo composto?",
      [
        "2",
        "3",
        "4"
      ],
      1,
      "meter6"
    ],
    [
      "Compassos alternados",
      "A fórmula pode mudar ao longo da peça, exigindo atenção aos agrupamentos sucessivos.",
      "Compare ciclos de três e dois pulsos.",
      "Ao mudar de 3/4 para 2/4, quantos tempos terá o novo compasso?",
      [
        "2",
        "3",
        "4"
      ],
      0,
      "alternate"
    ]
  ],
  [
    [
      "Síncopa",
      "Um som iniciado em parte fraca pode prolongar-se sobre uma parte forte, deslocando o acento esperado.",
      "Compare um padrão regular e outro sincopado.",
      "O que caracteriza a síncopa?",
      [
        "Deslocamento do acento",
        "Mudança de clave",
        "Somente silêncio"
      ],
      0,
      "syncopation"
    ],
    [
      "Contratempo",
      "Um som ocupa parte fraca enquanto uma pausa ocupa a parte forte correspondente.",
      "Ouça ataques entre os pulsos.",
      "No contratempo, a parte forte pode ser ocupada por quê?",
      [
        "Pausa",
        "Fermata obrigatória",
        "Armadura"
      ],
      0,
      "offbeat"
    ]
  ],
  [
    [
      "Ritmo tético",
      "O início ocorre no primeiro tempo forte do primeiro compasso.",
      "Ouça um começo coincidente com o primeiro pulso.",
      "Onde começa um ritmo tético?",
      [
        "No primeiro tempo forte",
        "Antes do compasso",
        "Depois de pausa inicial"
      ],
      0,
      "initial"
    ],
    [
      "Anacruse",
      "Uma ou mais notas antecipam o primeiro compasso completo.",
      "Ouça uma nota preparatória antes do primeiro tempo.",
      "Como se chama a nota ou grupo preparatório?",
      [
        "Anacruse",
        "Fermata",
        "Ritornello"
      ],
      0,
      "pickup"
    ],
    [
      "Ritmo acéfalo",
      "O primeiro compasso começa com silêncio antes da entrada sonora, de acordo com a classificação rítmica inicial adotada neste curso.",
      "Ouça o primeiro pulso sem nota e a entrada seguinte.",
      "O que antecede a entrada no exemplo acéfalo?",
      [
        "Pausa inicial",
        "Crescendo",
        "Sustenido"
      ],
      0,
      "headless"
    ]
  ],
  [
    [
      "Notas pontuadas",
      "Uma colcheia pontuada ocupa três semicolcheias. Seguida de uma semicolcheia, completa quatro semicolcheias.",
      "Compare a proporção 3:1 com duas durações iguais.",
      "Quantas semicolcheias equivalem a uma colcheia pontuada?",
      [
        "2",
        "3",
        "4"
      ],
      1,
      "dotted"
    ],
    [
      "Diferenças de subdivisão",
      "A mesma escrita deve ser interpretada conforme a unidade de pulso e o andamento. Uma proporção 3:1 não é uma tercina.",
      "Compare a proporção 3:1 e três partes iguais.",
      "Uma colcheia pontuada seguida de semicolcheia tem proporção:",
      [
        "1:1",
        "2:1",
        "3:1"
      ],
      2,
      "dotted"
    ]
  ],
  [
    [
      "Andamento",
      "Indica a velocidade da pulsação. BPM permite medi-la. A duração das figuras deve permanecer proporcional.",
      "Altere o BPM e compare.",
      "Qual é mais rápido?",
      [
        "60 BPM",
        "120 BPM",
        "São iguais"
      ],
      1,
      "metro"
    ],
    [
      "Poco rallentando",
      "Indica pequena redução gradual de velocidade, e não uma mudança brusca.",
      "Ouça um padrão desacelerando.",
      "Como deve ocorrer o rallentando?",
      [
        "Gradualmente",
        "De uma vez",
        "Com aumento de volume apenas"
      ],
      0,
      "slowdown"
    ],
    [
      "Modificações de andamento",
      "Mudanças expressivas de velocidade devem respeitar as indicações e o contexto musical. Dinâmica e andamento são conceitos diferentes.",
      "Compare diminuir volume e reduzir velocidade.",
      "Diminuir a intensidade equivale necessariamente a desacelerar?",
      [
        "Sim",
        "Não",
        "Sempre"
      ],
      1,
      "dynamics"
    ]
  ],
  [
    [
      "Frases e semifrases",
      "Uma frase reúne ideias musicais com sentido de unidade; uma semifrase pode representar uma parte dessa ideia. O comprimento varia.",
      "Ouça uma ideia interrompida e depois completa.",
      "Uma frase musical é principalmente:",
      [
        "Uma ideia com sentido",
        "Sempre uma nota",
        "Sempre quatro compassos"
      ],
      0,
      "phrase"
    ],
    [
      "Interpretação musical",
      "Articulação, fraseado, intensidade e andamento ajudam a expressar o caráter da música, respeitando a escrita.",
      "Compare duas interpretações de uma sequência original.",
      "Qual conjunto favorece a expressão?",
      [
        "Somente velocidade",
        "Fraseado, articulação e dinâmica",
        "Somente volume"
      ],
      1,
      "expression"
    ],
    [
      "Indicações interpretativas",
      "Palavras como solene, majestoso, com júbilo ou com suavidade sugerem caráter expressivo. A execução depende do contexto.",
      "Compare uma frase suave e outra mais intensa.",
      "Uma indicação de caráter deve orientar principalmente o quê?",
      [
        "Expressão musical",
        "O CPF do aluno",
        "A quantidade de linhas"
      ],
      0,
      "expression"
    ]
  ]
];
const CARTAS = [
  {
    "verse": "Cantai-lhe um cântico novo; tocai bem e com júbilo.",
    "title": "O primeiro passo",
    "reflection": "Hoje você começou a transformar curiosidade em conhecimento. Aprender a ouvir é também aprender a perceber. Continue cultivando seu talento com alegria; cada pequena descoberta merece ser celebrada."
  },
  {
    "verse": "Tudo tem o seu tempo determinado, e há tempo para todo o propósito debaixo do céu.",
    "title": "Cada coisa em seu tempo",
    "reflection": "Você aprendeu que sons e silêncios possuem duração. Também na vida, aprender exige tempo. Respeite seu ritmo: a constância vale mais que a pressa."
  },
  {
    "verse": "O sábio ouvirá e crescerá em conhecimento.",
    "title": "A sabedoria de aprender",
    "reflection": "Você está aprendendo a ler e a cantar com atenção. Cada exercício abre uma nova possibilidade. Que a humildade de aprender acompanhe sua jornada."
  },
  {
    "verse": "E, sobre tudo isto, revesti-vos de caridade, que é o vínculo da perfeição.",
    "title": "Notas que se unem",
    "reflection": "Assim como notas ligadas constroem continuidade, a dedicação conecta pequenas conquistas. Cuide do que já aprendeu e siga construindo novos conhecimentos."
  },
  {
    "verse": "Aquietai-vos e sabei que eu sou Deus.",
    "title": "A força da pausa",
    "reflection": "Você descobriu que nem todo instante precisa ser preenchido. A pausa e a respiração também fazem parte da música. Descanse quando precisar e volte com esperança."
  },
  {
    "verse": "Lâmpada para os meus pés é tua palavra e luz, para o meu caminho.",
    "title": "Um caminho iluminado",
    "reflection": "Cada semitom aproxima você de uma nova altura. Que seus pequenos passos de estudo iluminem o caminho para conquistas maiores."
  },
  {
    "verse": "Mas faça-se tudo decentemente e com ordem.",
    "title": "A beleza da ordem",
    "reflection": "Você organizou sinais e pulsos para compreender a música. Que essa atenção à ordem ajude você a crescer com tranquilidade e propósito."
  },
  {
    "verse": "E não vos conformeis com este mundo, mas transformai-vos pela renovação do vosso entendimento.",
    "title": "Renovar para crescer",
    "reflection": "Aprender a reconhecer mudanças é uma maneira de ampliar sua compreensão. Não tenha medo de rever o que sabe e descobrir novos caminhos."
  },
  {
    "verse": "E não nos cansemos de fazer o bem, porque a seu tempo ceifaremos, se não houvermos desfalecido.",
    "title": "Não desista",
    "reflection": "Você percebeu que repetir pode revelar detalhes antes despercebidos. Não desanime quando precisar tentar novamente: perseverar também é aprender."
  },
  {
    "verse": "A resposta branda desvia o furor.",
    "title": "A força da suavidade",
    "reflection": "A música ganha expressão quando você escuta e respeita nuances. Que a sensibilidade e a gentileza acompanhem a sua prática."
  },
  {
    "verse": "Porque, assim como o corpo é um e tem muitos membros, e todos os membros, sendo muitos, são um só corpo, assim é Cristo também.",
    "title": "Muitos sons, uma harmonia",
    "reflection": "Tempos diferentes podem formar uma estrutura harmoniosa. Que você valorize sua singularidade e reconheça a beleza de aprender junto de outras pessoas."
  },
  {
    "verse": "Sabendo que a prova da vossa fé produz a paciência.",
    "title": "A coragem diante do desafio",
    "reflection": "Você enfrentou ritmos que desafiam o ouvido e a atenção. Cada tentativa fortalece sua compreensão. Continue com paciência."
  },
  {
    "verse": "Porque quem despreza o dia das coisas pequenas?",
    "title": "Pequenos começos",
    "reflection": "Uma pequena entrada pode preparar toda uma frase. Não subestime seus primeiros passos: eles sustentam tudo o que virá."
  },
  {
    "verse": "Quem é fiel no mínimo também é fiel no muito.",
    "title": "Fiel nos detalhes",
    "reflection": "Você cuidou de proporções e detalhes. Esse esforço silencioso é precioso e ajuda a construir uma execução mais segura e expressiva."
  },
  {
    "verse": "Corramos, com paciência, a carreira que nos está proposta.",
    "title": "Uma caminhada constante",
    "reflection": "Você aprendeu a manter e modificar a velocidade com consciência. Continue caminhando sem competir com ninguém; celebre sua própria evolução."
  },
  {
    "verse": "E tudo quanto fizerdes, fazei-o de todo o coração, como ao Senhor e não aos homens.",
    "title": "De todo o coração",
    "reflection": "Você chegou ao fim desta trilha, mas a música oferece novos caminhos. Receba este reconhecimento pelo esforço que dedicou e continue aprendendo de todo o coração."
  }
];