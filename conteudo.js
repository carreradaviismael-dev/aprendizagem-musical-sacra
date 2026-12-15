const MODULOS = [
  [
    "Fundamentos musicais",
    "Som, música e notação",
    "A altura distingue sons graves e agudos; duração indica quanto duram; intensidade distingue fortes e fracos; timbre distingue fontes sonoras. O pentagrama tem cinco linhas e quatro espaços. As claves definem a posição das notas.",
    "Quantas linhas tem um pentagrama?",
    [
      "4",
      "5",
      "6"
    ],
    1,
    "Salmos 33:3",
    "Celebre o começo: cada nota aprendida é uma oportunidade de crescer."
  ],
  [
    "Figuras e pulsação",
    "Duração e ritmo",
    "A semibreve equivale a duas mínimas ou quatro semínimas. A colcheia dura metade da semínima. A pulsação é a referência regular do tempo; o ritmo organiza durações e pausas.",
    "Quantas colcheias equivalem a uma semínima?",
    [
      "2",
      "3",
      "4"
    ],
    0,
    "Eclesiastes 3:1",
    "Cada etapa tem seu tempo. Aprenda sem pressa e com dedicação."
  ],
  [
    "Leitura e solfejo",
    "Claves e leitura",
    "A clave de Sol indica Sol na segunda linha; a de Fá indica Fá na quarta linha na posição mais comum; a de Dó indica Dó na linha central do símbolo. Solfejar envolve cantar alturas e ritmos.",
    "Qual nota indica a segunda linha na clave de Sol?",
    [
      "Mi",
      "Sol",
      "Si"
    ],
    1,
    "Provérbios 1:5",
    "A disposição para aprender é uma conquista diária."
  ],
  [
    "Ligaduras e intervalos",
    "Conexões entre notas",
    "A ligadura de prolongamento une notas de mesma altura, somando suas durações. O ponto de aumento acrescenta metade do valor original. Intervalo é a distância entre duas alturas.",
    "Uma mínima pontuada equivale a quantas semínimas?",
    [
      "2",
      "3",
      "4"
    ],
    1,
    "Colossenses 3:14",
    "Que a união e o amor orientem sua caminhada."
  ],
  [
    "Tercinas e fermatas",
    "Divisão e suspensão",
    "Uma tercina divide um intervalo de tempo em três partes iguais onde normalmente caberiam duas figuras equivalentes. A fermata indica prolongamento conforme a interpretação.",
    "Uma tercina divide o tempo em quantas partes?",
    [
      "2",
      "3",
      "4"
    ],
    1,
    "Salmos 46:10",
    "Também existe aprendizado na pausa e na serenidade."
  ],
  [
    "Tons e escalas",
    "Escala maior",
    "O semitom é o menor intervalo usual do sistema temperado de doze notas. Um tom equivale a dois semitons. A escala maior segue tom, tom, semitom, tom, tom, tom, semitom.",
    "Quantos semitons formam um tom?",
    [
      "1",
      "2",
      "3"
    ],
    1,
    "Salmos 119:105",
    "Um passo de cada vez ilumina o caminho."
  ],
  [
    "Armaduras e compassos",
    "Organização tonal",
    "A armadura reúne acidentes válidos para as notas indicadas, salvo alteração posterior. Sustenidos seguem Fá, Dó, Sol, Ré, Lá, Mi, Si. Compassos como 9/8 e 12/8 normalmente agrupam colcheias de três em três.",
    "Qual é o primeiro sustenido na ordem das armaduras?",
    [
      "Dó",
      "Fá",
      "Sol"
    ],
    1,
    "1 Coríntios 14:40",
    "A organização favorece a harmonia."
  ],
  [
    "Tonalidades",
    "Acidentes e contexto",
    "A tonalidade organiza as alturas em torno de uma tônica. O sustenido eleva um semitom, o bemol abaixa um semitom e o bequadro cancela a alteração aplicável.",
    "Qual símbolo cancela um acidente?",
    [
      "Bemol",
      "Bequadro",
      "Sustenido"
    ],
    1,
    "Romanos 12:2",
    "Aprender é renovar a maneira de compreender."
  ],
  [
    "Repetições",
    "Sinais de retorno",
    "O ritornello indica repetição de um trecho. Casas de primeira e segunda vez permitem finais diferentes em passagens repetidas.",
    "Qual sinal indica repetição?",
    [
      "Fermata",
      "Ritornello",
      "Bemol"
    ],
    1,
    "Gálatas 6:9",
    "Não desanime: repetir com atenção é evoluir."
  ],
  [
    "Dinâmica",
    "Intensidade expressiva",
    "Piano (p) indica suave e forte (f) indica forte. Crescendo indica aumento gradual de intensidade; diminuendo indica redução gradual.",
    "O que significa crescendo?",
    [
      "Acelerar",
      "Aumentar a intensidade",
      "Diminuir a intensidade"
    ],
    1,
    "Provérbios 15:1",
    "A sensibilidade também se manifesta na suavidade."
  ],
  [
    "Compassos",
    "Agrupamento métrico",
    "Nos compassos simples, o tempo divide-se normalmente em duas partes; nos compostos, em três. O 3/4 é normalmente simples ternário; 6/8, composto binário.",
    "Como se divide normalmente o tempo composto?",
    [
      "Em duas partes",
      "Em três partes",
      "Em cinco partes"
    ],
    1,
    "1 Coríntios 12:12",
    "Diferentes partes podem construir uma só harmonia."
  ],
  [
    "Síncopa e contratempo",
    "Deslocamento de acentos",
    "A síncopa desloca a percepção do acento, frequentemente prolongando um som de parte fraca sobre parte forte. O contratempo pode ocorrer com pausa na parte forte e som na parte fraca.",
    "Qual recurso desloca o acento esperado?",
    [
      "Síncopa",
      "Armadura",
      "Clave"
    ],
    0,
    "Tiago 1:3",
    "Os desafios desenvolvem perseverança."
  ],
  [
    "Ritmos iniciais",
    "Combinações de durações",
    "Pratique subdivisões regulares: uma semínima, duas colcheias ou quatro semicolcheias ocupam a mesma duração. Mantenha a pulsação constante.",
    "Quantas semicolcheias equivalem a uma semínima?",
    [
      "2",
      "4",
      "8"
    ],
    1,
    "Zacarias 4:10",
    "Valorize os pequenos começos."
  ],
  [
    "Notas pontuadas",
    "Subdivisão",
    "O ponto acrescenta metade do valor da figura. Uma semínima pontuada equivale a três colcheias. Subdividir ajuda a executar durações com precisão.",
    "Uma semínima pontuada equivale a quantas colcheias?",
    [
      "2",
      "3",
      "4"
    ],
    1,
    "Lucas 16:10",
    "A dedicação aos pequenos detalhes transforma o todo."
  ],
  [
    "Andamento",
    "Velocidade musical",
    "O andamento indica a velocidade da pulsação. Accelerando significa acelerar gradualmente; ritardando, reduzir gradualmente a velocidade. BPM significa batidas por minuto.",
    "O que significa ritardando?",
    [
      "Aumentar a velocidade",
      "Reduzir a velocidade",
      "Tocar mais forte"
    ],
    1,
    "Hebreus 12:1",
    "Prossiga com constância na sua jornada."
  ],
  [
    "Interpretação",
    "Frases e expressão",
    "Uma frase musical organiza ideias com sentido, como uma frase falada. Articulação, dinâmica, andamento e respiração ajudam a transmitir a expressão musical.",
    "O que ajuda a construir uma interpretação expressiva?",
    [
      "Somente velocidade",
      "Somente volume",
      "Articulação, dinâmica e fraseado"
    ],
    2,
    "Colossenses 3:23",
    "Parabéns por dedicar seu coração e seu esforço a esta jornada."
  ]
];