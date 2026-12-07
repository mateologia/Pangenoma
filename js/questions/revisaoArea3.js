window.questionDatabase.revisaoArea3 = [
  {
    q: "1. Por que a metagenômica sequencia o DNA direto da amostra, sem isolar cada organismo?",
    options: [
      "Porque amostras ambientais contêm poucas espécies",
      "Porque a maioria dos microrganismos ainda não foi cultivada em laboratório",
      "Porque o sequenciamento de isolados usa outra química",
      "Porque o cultivo altera o genoma dos microrganismos"
    ],
    answer: 1,
    explanation: "Estima-se que mais de 99% dos microrganismos ambientais não sejam cultiváveis pelos métodos laboratoriais tradicionais (a chamada 'grande anomalia da contagem em placas'). O sequenciamento direto da amostra contorna esse gargalo."
  },
  {
    q: "2. Você precisa comparar a composição bacteriana de 300 amostras de solo com verba limitada. Qual estratégia é a mais adequada?",
    options: [
      "Metagenômica shotgun profunda",
      "Metatranscriptômica",
      "Viroma",
      "Amplicon do gene 16S rRNA"
    ],
    answer: 3,
    explanation: "O sequenciamento de amplicon do gene marcador 16S rRNA tem custo muito inferior por amostra em comparação ao shotgun, sendo ideal para levantamentos taxonômicos de alta escala (centenas de amostras) quando o foco é composição comunitária."
  },
  {
    q: "3. No fim de 2019, o SARS-CoV-2 foi descrito por sequenciamento sem alvo, e não por gene marcador. Por quê?",
    options: [
      "Um patógeno novo não tem marcador conhecido; o amplicon só acha o que já se procura",
      "O sequenciamento de amplicon é mais caro que o sequenciamento sem alvo",
      "O vírus já estava cultivado, o que dispensava o uso de primers",
      "O gene 16S do vírus era divergente demais para os primers"
    ],
    answer: 0,
    explanation: "Vírus não possuem um gene marcador universal como o 16S rRNA bacteriano, e para um patógeno inédito não há primers específicos desenhados. O sequenciamento metagenômico sem alvo (shotgun) lê todos os ácidos nucleicos presentes sem hipótese prévia."
  },
  {
    q: "4. No binning, quais assinaturas permitem agrupar contigs de um mesmo genoma (MAG)?",
    options: [
      "Composição da sequência e cobertura",
      "Tamanho do contig e ordem de montagem",
      "Número de genes e de íntrons",
      "Presença do gene 16S em cada contig"
    ],
    answer: 0,
    explanation: "Algoritmos de binning agrupam contigs pertencentes ao mesmo genoma (Metagenome-Assembled Genome) usando principalmente assinaturas intrínsecas de composição nucleotídica (conteúdo GC e frequência de tetranucleotídeos) e a cobertura diferencial de leituras entre amostras."
  },
  {
    q: "5. Quatro espécies têm o mesmo número de células na amostra, mas uma tem 8 cópias do gene 16S e as outras, 1 ou 2. Como ela aparece no perfil de amplicon?",
    options: [
      "Com 25% das leituras, como as outras",
      "Sub-representada: muitas cópias atrapalham a PCR",
      "Super-representada: contam-se cópias do gene, não células",
      "Ausente: os primers não a amplificam"
    ],
    answer: 2,
    explanation: "O perfil de amplicon 16S mede a abundância relativa de cópias do gene amplificadas, e não o número absoluto de células. Espécies com maior número de cópias do operon ribossomal no genoma ficam artificialmente super-representadas."
  },
  {
    q: "6. Um gene de resistência a antibióticos foi encontrado no metagenoma de uma amostra. O que isso demonstra?",
    options: [
      "Que o gene está sendo expresso naquele momento",
      "Que a proteína de resistência está ativa no ambiente",
      "Que todas as espécies da amostra carregam o gene",
      "Que a comunidade tem potencial para essa função"
    ],
    answer: 3,
    explanation: "O metagenoma (DNA total) revela apenas o repertório genético presente — isto é, o potencial funcional da comunidade. Para confirmar expressão ou atividade real, seriam necessárias análises de metatranscriptômica ou metaproteômica."
  },
  {
    q: "7. Duas amostras têm a mesma riqueza, mas quase nenhum táxon em comum. Como isso aparece nas medidas de diversidade?",
    options: [
      "Diversidade α diferente e diversidade β baixa",
      "Diversidade α parecida e diversidade β alta",
      "Diversidades α e β baixas",
      "Não é possível comparar sem dados de shotgun"
    ],
    answer: 1,
    explanation: "A diversidade alfa (α) mede a diversidade dentro de cada amostra localmente (como têm a mesma riqueza, a α é semelhante). Já a diversidade beta (β) mede a diferenciação taxonômica entre amostras: como quase não compartilham táxons, a diversidade β é alta."
  },
  {
    q: "8. O que o experimento de Luria e Delbrück (1943) demonstrou?",
    options: [
      "Que as bactérias mutam em resposta ao fago",
      "Que a seleção cria as variantes de que a população precisa",
      "Que as mutações de resistência surgem antes do contato com o fago",
      "Que mutações só ocorrem em situações de estresse"
    ],
    answer: 2,
    explanation: "No teste de flutuação de Luria e Delbrück, a alta variância no número de colônias resistentes entre culturas paralelas provou que mutações ocorrem de forma aleatória e espontânea antes da exposição ao agente seletivo (fago), e não induzidas por ele."
  },
  {
    q: "9. Por que o RNA é o candidato a primeira molécula genética, na hipótese do mundo do RNA?",
    options: [
      "É quimicamente mais estável que o DNA",
      "Forma fita dupla, o que facilita o reparo",
      "Dispensa qualquer forma de replicação",
      "Reúne informação e catálise na mesma molécula"
    ],
    answer: 3,
    explanation: "O RNA resolve o paradoxo evolutivo de quem surgiu primeiro (DNA ou proteínas) porque consegue simultaneamente armazenar informação genética na sua sequência de bases e catalisar reações químicas como ribozima."
  },
  {
    q: "10. Qual é o destino mais comum de um gene recém-duplicado?",
    options: [
      "Acumular mutações e virar pseudogene",
      "Adquirir uma função nova",
      "Dividir as funções com a cópia original",
      "Ser transferido para outra espécie"
    ],
    answer: 0,
    explanation: "Como uma cópia já mantém a função essencial original, a cópia redundante fica livre da pressão seletiva purificadora e tende a acumular mutações deletérias, sofrendo não funcionalização e tornando-se um pseudogene."
  },
  {
    q: "11. Populações com dieta rica em amido têm, em média, mais cópias do gene da amilase salivar. Que destino de duplicação isso ilustra?",
    options: [
      "Neofuncionalização",
      "Conservação por dosagem",
      "Subfuncionalização",
      "Não funcionalização"
    ],
    answer: 1,
    explanation: "Na conservação por dosagem (dosage retention), todas as cópias duplicadas mantêm exatamente a mesma função ancestral porque o aumento na quantidade total de produto gênico (enzima amilase) confere vantagem adaptativa direta."
  },
  {
    q: "12. A sincitina, essencial para formar a placenta, deriva do gene env de um retrovírus. Como se chama esse processo?",
    options: [
      "Embaralhamento de éxons",
      "Duplicação do genoma inteiro",
      "Domesticação de um elemento pelo hospedeiro",
      "Catraca de Muller"
    ],
    answer: 2,
    explanation: "A domesticação (ou cooptação) molecular ocorre quando o genoma do hospedeiro incorpora e passa a regular um gene derivado de um elemento móvel ou retrovírus endógeno para desempenhar uma função fisiológica essencial."
  },
  {
    q: "13. Qual característica sugere que um gene bacteriano foi adquirido por transferência horizontal?",
    options: [
      "Estar presente em todos os isolados da espécie",
      "Filogenia do gene igual à filogenia da espécie",
      "Conteúdo GC e uso de códons diferentes do resto do genoma",
      "Estar localizado longe de genes de tRNA e de integrases"
    ],
    answer: 2,
    explanation: "Genes adquiridos recentemente por transferência horizontal (HGT) preservam assinaturas composicionais do organismo doador, exibindo conteúdo GC atípico e viés de uso de códons (codon usage) destoantes do genoma receptor."
  },
  {
    q: "14. Em qual destas populações a seleção natural consegue 'enxergar' vantagens muito pequenas?",
    options: [
      "Humanos, com tamanho efetivo pequeno",
      "Endossimbiontes, com populações pequenas e sem recombinação",
      "Em nenhuma: a deriva sempre domina",
      "Bactérias de vida livre, com tamanho efetivo enorme"
    ],
    answer: 3,
    explanation: "A eficácia da seleção natural depende do produto Ne·s. Em bactérias de vida livre com tamanho efetivo populacional (Ne) gigantesco, mesmo coeficientes de seleção (s) minúsculos superam o ruído da deriva genética."
  },
  {
    q: "15. Segundo a síntese atual, qual é a origem dos íntrons spliceossômicos dos eucariotos?",
    options: [
      "Íntrons do grupo II trazidos pelo endossimbionte que originou a mitocôndria",
      "Um spliceossomo já presente no ancestral universal (LUCA)",
      "Retrovírus endógenos de vertebrados",
      "Duplicações do genoma inteiro em plantas"
    ],
    answer: 0,
    explanation: "Evidências estruturais e mecanísticas indicam que os íntrons spliceossômicos e os snRNAs do spliceossomo evoluíram a partir de íntrons autossplicing do grupo II introduzidos no hospedeiro arqueano pelo alfaproteobactéria endossimbionte ancestral da mitocôndria."
  },
  {
    q: "16. Para encontrar um elemento regulador conservado no genoma humano, com qual espécie é melhor comparar?",
    options: [
      "Chimpanzé: quase tudo é igual, então tudo é funcional",
      "Camundongo: o que é neutro já divergiu, e o conservado tende a ser funcional",
      "Mosca: quanto mais distante, mais regiões se alinham",
      "Outro humano: a variação entre pessoas é mínima"
    ],
    answer: 1,
    explanation: "O camundongo apresenta uma distância evolutiva ideal (cerca de 80–90 milhões de anos): regiões neutras sem função já acumularam mutações suficientes para divergir, destacando as sequências não codificantes mantidas sob seleção purificadora (pega filogenética / phylogenetic footprinting)."
  },
  {
    q: "17. Complete: a α-globina humana e a α-globina do camundongo são _________; a α-globina e a β-globina humanas são _________.",
    options: [
      "ortólogas; parálogas",
      "parálogas; ortólogas",
      "ortólogas; ortólogas",
      "análogas; homólogas"
    ],
    answer: 0,
    explanation: "Ortólogos são genes homólogos separados por um evento de especiação (α-globina em humano vs. camundongo). Parálogos são genes homólogos originados por um evento de duplicação gênica dentro da mesma linhagem (α-globina vs. β-globina humanas)."
  },
  {
    q: "18. Qual evidência indica que o cromossomo 2 humano resulta da fusão de dois cromossomos ancestrais?",
    options: [
      "Ele ter o dobro de genes dos outros cromossomos",
      "A falta de sintenia com os cromossomos dos símios",
      "Um Ka/Ks maior que 1 em seus genes",
      "Sequências teloméricas no meio do cromossomo e um segundo centrômero inativado"
    ],
    answer: 3,
    explanation: "O cromossomo 2 humano possui repetições teloméricas invertidas (TTAGGG) fusionadas cabeça-a-cabeça na banda 2q13 (onde deveria ser apenas região intersticial) e restos de um segundo centrômero inativado em 2q21, assinaturas diretas da fusão de dois cromossomos acrocêntricos ancestrais."
  },
  {
    q: "19. Humanos têm 3 opsinas de cones; camundongos, 2. Tendo apenas esses dois genomas, o que se pode concluir?",
    options: [
      "Que houve ganho de uma opsina na linhagem humana",
      "Que houve perda de uma opsina na linhagem do camundongo",
      "Nada ainda: é preciso incluir grupos externos para distinguir ganho de perda",
      "Que as opsinas das duas espécies não são homólogas"
    ],
    answer: 2,
    explanation: "Sem um grupo externo (outgroup) para polarizar o estado ancestral na filogenia, é impossível saber se o ancestral comum tinha 2 opsinas (com ganho nos primatas) ou 3 opsinas (com perda nos roedores)."
  },
  {
    q: "20. Em linhagens patogênicas de E. coli, onde estão os melhores alvos para vigilância e vacinas?",
    options: [
      "No genoma central (core)",
      "Nos genes acessórios",
      "Nos genes de rRNA",
      "Nos genes presentes em todos os isolados"
    ],
    answer: 1,
    explanation: "Genes do genoma central (core) e rRNA são compartilhados também por linhagens comensais benignas da microbiota. Fatores de virulência, toxinas e ilhas de patogenicidade que distinguem as cepas patogênicas residem no genoma acessório."
  },
  {
    q: "21. A comparação de um gene entre duas espécies resulta em Ka/Ks bem menor que 1. Como interpretar?",
    options: [
      "Seleção positiva: a proteína está mudando rápido",
      "Seleção negativa: mudanças na proteína são eliminadas",
      "Evolução neutra, como em um pseudogene",
      "Transferência horizontal recente"
    ],
    answer: 1,
    explanation: "Quando a taxa de substituições não sinônimas (Ka) é muito menor que a de substituições sinônimas (Ks), significa que mutações que alteram aminoácidos são deletérias e removidas pela seleção negativa (purificadora)."
  },
  {
    q: "22. Qual foi a grande surpresa do rascunho do genoma humano, em 2001?",
    options: [
      "Mais de 100 mil genes codificadores de proteínas",
      "A ausência de elementos transponíveis",
      "Um genoma menor que o de muitas bactérias",
      "Menos genes que o esperado (~20 mil) e muito DNA repetitivo"
    ],
    answer: 3,
    explanation: "Antes de 2001 estimava-se que humanos teriam cerca de 100 mil genes. O rascunho revelou apenas ~20–25 mil genes codificadores de proteínas (menos de 2% do genoma), enquanto quase metade da sequência era composta por elementos transponíveis e repetições."
  },
  {
    q: "23. Por que o pangenoma humano (2023) substitui a referência única por um grafo com vários genomas?",
    options: [
      "Para reduzir o viés de referência, que perde variantes de outras ancestralidades",
      "Porque a referência anterior tinha erros em todos os genes",
      "Para diminuir o tamanho dos arquivos de sequência",
      "Porque dois humanos diferem em mais de 10% do genoma"
    ],
    answer: 0,
    explanation: "O genoma de referência linear tradicional (GRCh38) derivava majoritariamente de um único indivíduo, gerando viés de mapeamento e ocultando variantes estruturais e polimorfismos presentes em populações humanas diversas."
  },
  {
    q: "24. No caso Havasupai, amostras doadas para estudar diabetes foram usadas em estudos sobre esquizofrenia e migração. Qual foi o problema central?",
    options: [
      "As amostras foram coletadas sem nenhum termo de consentimento",
      "Os resultados sobre diabetes eram falsos",
      "O uso foi além do que os participantes haviam consentido",
      "As amostras foram vendidas a uma empresa"
    ],
    answer: 2,
    explanation: "O caso Havasupai é um marco ético na genômica: embora houvesse termo de consentimento para pesquisa sobre diabetes, o uso secundário das amostras para temas sensíveis e não autorizados (saúde mental e origem populacional) violou o escopo do consentimento informado."
  },
  {
    q: "25. Depois de um antibiótico, a quantidade de bactérias do gênero B não mudou, mas metade das demais bactérias morreu. O que acontece com a abundância relativa de B no perfil de 16S?",
    options: [
      "Diminui, porque a amostra passou a ter menos DNA",
      "Não muda, porque a quantidade de B continuou a mesma",
      "Aumenta, embora B não tenha crescido: cada amostra soma 100%",
      "Não pode ser estimada sem dados de shotgun"
    ],
    answer: 2,
    explanation: "Dados de sequenciamento de microbioma são composicionais (somas normalizadas a 100% ou 1). Se o denominador total cai pela metade devido à morte das outras bactérias enquanto o gênero B permanece constante, sua proporção relativa dobra artificialmente."
  },
  {
    q: "26. Depois de uma duplicação, uma cópia passa a ser expressa só no fígado e a outra só no cérebro; o gene ancestral era expresso nos dois tecidos. Que destino de duplicação é esse?",
    options: [
      "Não funcionalização",
      "Conservação por dosagem",
      "Neofuncionalização",
      "Subfuncionalização"
    ],
    answer: 3,
    explanation: "Na subfuncionalização (modelo DDC - Duplication-Degeneration-Complementation), mutações complementares nas regiões regulatórias dividem os domínios de expressão ou funções ancestrais entre as duas cópias, tornando ambas necessárias para manter a função original."
  },
  {
    q: "27. Por que elementos transponíveis e pseudogenes se acumulam mais no genoma humano do que em genomas de bactérias?",
    options: [
      "Porque em populações pequenas a seleção não elimina DNA de custo baixo",
      "Porque organismos complexos precisam de genomas proporcionalmente maiores",
      "Porque bactérias não têm elementos móveis em seus genomas",
      "Porque a taxa de mutação por sítio é menor em humanos que em bactérias"
    ],
    answer: 0,
    explanation: "De acordo com a hipótese mutacional-populacional de Lynch, o pequeno tamanho efetivo populacional (Ne) dos vertebrados torna a deriva genética forte o suficiente para impedir que a seleção purificadora elimine inserções ligeiramente deletérias de DNA não codificante."
  }
];