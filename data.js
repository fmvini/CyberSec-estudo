window.ROADMAP = {
  meta: {
    title: "Roadmap Cyber: férias 2026/27",
    tagline: "// 11 semanas para aprender de verdade. E descansar de verdade.",
    start: "2026-12-07", end: "2027-02-20", timezone: "America/Sao_Paulo",
    profile: "Sabe programar, nunca estudou segurança. Orçamento: somente gratuito. A maioria dos materiais está em inglês.",
    estimate: "Aproximadamente 150 a 170 h. É estimativa do plano, não medição.", linksChecked: "2026-12-04"
  },
  rhythm: [
    { title: "Segunda a quinta", text: "Teoria 60 a 75 min; prática 90 a 120 min; notas e writeup 20 a 30 min." },
    { title: "Sexta", text: "Integração (3 a 4 h): revisar a semana, escrever o writeup ou entregável, fazer CTF ou lab livre." },
    { title: "Sábado e domingo", text: "Livres (sábado opcional, no máximo 2 h de CTF por diversão)." },
    { title: "Semanas leves", text: "Natal e Ano Novo: 3 sessões de cerca de 2 h; o resto é descanso." }
  ],
  rules: ["Tente sozinho antes de abrir dica ou solução.", "Escreva anotações e writeups com as suas palavras.", "Um recurso principal por vez; os demais são apoio.", "Pratique só em ambientes autorizados (VM própria, laboratórios, CTFs).", "Travou por mais de 30 min? Anote a dúvida, siga em frente e volte na sexta."],
  phases: [
    { id: 1, name: "Fundamentos", weeks: [1,2,3,4], dates: "7/12 a 3/1" },
    { id: 2, name: "Pentest na prática", weeks: [5,6], dates: "4/1 a 17/1" },
    { id: 3, name: "Web hacking", weeks: [7,8,9], dates: "18/1 a 7/2" },
    { id: 4, name: "Cripto e CTF", weeks: [10], dates: "8/2 a 14/2" },
    { id: 5, name: "Projeto final", weeks: [11], dates: "15/2 a 20/2" }
  ],
  calendar: [
    { name: "Natal", start: "2026-12-24", end: "2026-12-25" },
    { name: "Ano Novo", start: "2026-12-31", end: "2027-01-01" },
    // TODO: confirmar as datas do Carnaval de 2027, sinalizadas para revisão no bloco de dados.
    { name: "Carnaval", start: "2027-02-06", end: "2027-02-09" }
  ],
  resources: [
    {id:"R01",name:"OverTheWire: Bandit",type:"lab",track:"linux",account:"sem conta",url:"https://overthewire.org/wargames/bandit/",note:"Jogo via SSH que ensina linha de comando Linux (níveis 0 a 33)."},
    {id:"R02",name:"Linux Journey",type:"leitura",track:"linux",account:"sem conta",url:"https://labex.io/linuxjourney",note:"Lições curtas com quizzes. O antigo linuxjourney.com agora redireciona para cá."},
    {id:"R03",name:"pwn.college (dojos)",type:"lab",track:"linux",account:"conta gratuita",url:"https://pwn.college/dojos",note:"Plataforma gratuita da Arizona State University. O dojo Linux Luminarium ensina Linux; o resto do currículo é bem mais difícil. Uso opcional."},
    {id:"R04",name:"TryHackMe: salas gratuitas",type:"lab",track:"geral",account:"conta gratuita",url:"https://tryhackme.com/free-rooms",note:"Centenas de salas gratuitas. Algumas já deixaram de ser gratuitas: confira a etiqueta antes de começar."},
    {id:"R05",name:"TryHackMe: guia oficial de treino gratuito 2026",type:"leitura",track:"geral",account:"sem conta",url:"https://tryhackme.com/resources/blog/free-tryhackme-training-to-learn-cyber-security-in-2026",note:"Seleção de salas gratuitas por tema; sugere a sequência Networking, Web, Active Directory."},
    {id:"R06",name:"Professor Messer: CompTIA Network+ N10-009",type:"vídeo",track:"redes",account:"sem conta",url:"https://www.professormesser.com/network-plus/n10-009/n10-009-video/n10-009-training-course/",note:"87 vídeos, cerca de 12 h 55 min. Curso de certificação; aqui serve como teoria de redes (ignore o que for específico de prova)."},
    {id:"R07",name:"Professor Messer: CompTIA Security+ SY0-701",type:"vídeo",track:"teoria",account:"sem conta",url:"https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/sy0-701-comptia-security-plus-course/",note:"121 vídeos, cerca de 15 h 11 min, organizados em 5 domínios. Trilha paralela opcional."},
    {id:"R08",name:"Wireshark User’s Guide",type:"leitura",track:"redes",account:"sem conta",url:"https://www.wireshark.org/docs/wsug_html_chunked/",note:"Documentação oficial: captura e análise de pacotes."},
    {id:"R09",name:"Nmap Network Scanning (edição online)",type:"leitura",track:"pentest",account:"sem conta",url:"https://nmap.org/book/toc.html",note:"Livro oficial do Nmap; cerca de metade do conteúdo está gratuita online."},
    {id:"R10",name:"Curso de pentest de The Cyber Mentor (Heath Adams) no freeCodeCamp",type:"vídeo",track:"pentest",account:"sem conta",url:"https://www.freecodecamp.org/news/full-penetration-testing-course/",note:"Cerca de 15 h de vídeo gratuito. Confira o ano da edição: ferramentas mudam."},
    {id:"R11",name:"HTB Academy: módulo Getting Started",type:"lab",track:"pentest",account:"conta gratuita (o Academy usa conta própria, separada da HTB Labs)",url:"https://academy.hackthebox.com/course/preview/getting-started",note:"Módulo Tier 0 (gratuito) sobre fundamentos de pentest e como usar a plataforma."},
    {id:"R12",name:"Hack The Box: página para iniciantes",type:"leitura",track:"geral",account:"sem conta",url:"https://www.hackthebox.com/hacker/htb-for-beginners",note:"Informa que há mais de 50 módulos gratuitos no Academy. Os módulos Tier 0 são gratuitos."},
    {id:"R13",name:"PortSwigger Web Security Academy",type:"lab",track:"web",account:"conta gratuita",url:"https://portswigger.net/web-security",note:"Material e laboratórios gratuitos de segurança web, do nível Apprentice ao Expert."},
    {id:"R14",name:"PortSwigger: learning paths",type:"leitura",track:"web",account:"conta gratuita",url:"https://portswigger.net/web-security/learning-path",note:"Trilhas guiadas pela Academy, inclusive uma só de SQL injection."},
    {id:"R15",name:"Burp Suite Community Edition",type:"ferramenta",track:"web",account:"sem conta",url:"https://portswigger.net/burp/communitydownload",note:"Proxy e ferramentas manuais gratuitas para testar aplicações web."},
    {id:"R16",name:"Hacker101 (HackerOne)",type:"vídeo",track:"web",account:"conta gratuita",url:"https://www.hacker101.com/",note:"Aulas gratuitas de segurança web; comece pela playlist Hacker101 for Newcomers e pela playlist de Burp Suite."},
    {id:"R17",name:"Hacker101 CTF",type:"lab",track:"web",account:"conta HackerOne gratuita",url:"https://ctf.hacker101.com/",note:"CTF gratuito, sempre disponível, com níveis inspirados em vulnerabilidades reais."},
    {id:"R18",name:"OWASP Juice Shop",type:"lab",track:"web",account:"sem conta",url:"https://owasp-juice.shop",note:"Aplicação web propositalmente vulnerável; roda com Node.js, Docker ou Vagrant."},
    {id:"R19",name:"Pwning OWASP Juice Shop (guia oficial)",type:"leitura",track:"web",account:"sem conta",url:"https://pwning.owasp-juice.shop",note:"Guia companheiro com dicas por desafio. Use depois de tentar sozinho."},
    {id:"R20",name:"CryptoHack",type:"lab",track:"cripto",account:"conta gratuita (para salvar progresso)",url:"https://cryptohack.org/",extraUrl:"https://cryptohack.org/courses/intro",note:"Criptografia moderna aprendida quebrando implementações ruins. Pede Python básico. Curso inicial: Introduction to CryptoHack."},
    {id:"R21",name:"CyLab Security Academy (antigo picoCTF)",type:"lab",track:"ctf",account:"conta gratuita",url:"https://www.cylabacademy.org/learners.html",note:"Plataforma gratuita da Carnegie Mellon com mais de 490 desafios (criptografia, forense, web, binários e mais)."},
    {id:"R22",name:"Kali Linux: download oficial",type:"ferramenta",track:"setup",account:"sem conta",url:"https://www.kali.org/get-kali/",note:"Imagens oficiais, inclusive VMs para VirtualBox e VMware. Baixe só do site oficial e confira o checksum."},
    {id:"R23",name:"TCM Security Academy: plano gratuito (opcional)",type:"vídeo",track:"linux",account:"conta gratuita",url:"https://tcm-sec.com/academy/programming-100-fundamentals",note:"O plano gratuito inclui, entre outros, Linux 100: Fundamentals e Practical Security Fundamentals."}
  ],
  weeks: [
    {n:1,start:"2026-12-07",end:"2026-12-13",dates:"07 a 13 dez",title:"Setup e Linux",phase:1,intensity:"normal",load:"15 a 20 h",goals:["Ter um laboratório isolado funcionando; ficar confortável no terminal Linux; entender o mapa da área (ofensiva × defensiva)."],tasks:[
      {text:"Baixar a imagem oficial de VM do Kali Linux (VirtualBox ou VMware), trocar a senha padrão e criar um snapshot limpo",resources:["R22"]},
      {text:"OverTheWire Bandit: níveis 0 a 10",resources:["R01"]}, {text:"Linux Journey: seções iniciais (linha de comando, texto e permissões)",resources:["R02"]},
      {text:"TryHackMe (salas gratuitas): Intro to Offensive Security, Intro to Defensive Security e Search Skills",resources:["R04"]},
      {text:"Montar o sistema de anotações e começar um cheat sheet de comandos",resources:[]},
      {text:"pwn.college: dojo Linux Luminarium como reforço de Linux",resources:["R03"],optional:true},
      {text:"TCM Security (plano gratuito): curso Linux 100: Fundamentals",resources:["R23"],optional:true}],deliverable:"Cheat sheet de comandos Linux com suas palavras e um parágrafo sobre ofensiva × defensiva."},
    {n:2,start:"2026-12-14",end:"2026-12-20",dates:"14 a 20 dez",title:"Redes I",phase:1,intensity:"normal",load:"15 a 20 h",goals:["Explicar os modelos OSI e TCP/IP; entender endereçamento IP, portas e protocolos comuns; ler tráfego real no Wireshark."],tasks:[
      {text:"Professor Messer, Network+ N10-009: assistir às aulas de fundamentos de redes (modelo OSI, endereçamento IP, portas e protocolos), cerca de 4 a 5 h no total",resources:["R06"]},
      {text:"TryHackMe (salas gratuitas): What Is Networking?, Intro to Networking e Networking Concepts",resources:["R04"]},
      {text:"OverTheWire Bandit: níveis 11 a 20",resources:["R01"]},
      {text:"Wireshark: instalar, capturar o próprio tráfego e ler os capítulos Capturing Live Network Data e Working With Captured Packets do guia",resources:["R08"]},
      {text:"Linux Journey: continuar nas seções seguintes",resources:["R02"],optional:true}],deliverable:"Diagrama feito à mão do caminho de uma requisição HTTP (DNS, TCP, HTTP)."},
    {n:3,start:"2026-12-21",end:"2026-12-27",dates:"21 a 27 dez",title:"Natal",phase:1,intensity:"leve",load:"cerca de 6 h",calendarNote:"3 sessões de 2 h; 24 e 25/12 livres",goals:["Manter o ritmo sem pressão; entender como a web funciona."],tasks:[
      {text:"TryHackMe (salas gratuitas): Network Traffic Basics, DNS in Detail e Layer 2",resources:["R04"]},
      {text:"Hacker101: playlist Hacker101 for Newcomers (como a web funciona e mentalidade de hacker)",resources:["R16"]},
      {text:"OverTheWire Bandit: níveis 21 a 25",resources:["R01"]}],deliverable:"Nenhum (semana de descanso ativo)."},
    {n:4,start:"2026-12-28",end:"2027-01-03",dates:"28 dez a 03 jan",title:"Ano Novo e checkpoint 1",phase:1,intensity:"leve",load:"cerca de 6 h",calendarNote:"31/12 e 01/01 livres",goals:["Fechar a fase de fundamentos."],tasks:[
      {text:"Concluir o OverTheWire Bandit (até o nível 33)",resources:["R01"]},
      {text:"Wireshark: capturar e identificar um handshake TCP de 3 vias e uma consulta DNS no seu próprio tráfego",resources:["R08"]},
      {text:"Checkpoint 1",resources:[]}],checkpoint:"Checkpoint 1 (sem consultar nada): explicar OSI × TCP/IP, o handshake TCP, o que o DNS faz, permissões Linux (rwx) e o que é uma porta. Anote o que falhou e revise.",deliverable:"Lista dos pontos fracos encontrados no checkpoint 1."},
    {n:5,start:"2027-01-04",end:"2027-01-10",dates:"04 a 10 jan",title:"Reconhecimento e scanning",phase:2,intensity:"normal",load:"15 a 20 h",goals:["Entender a metodologia de pentest; usar o Nmap com segurança; ter um alvo vulnerável local."],tasks:[
      {text:"Nmap Network Scanning (edição online): capítulos Getting Started with Nmap, Host Discovery (Ping Scanning) e Port Scanning Overview. Pratique só na sua VM, em alvos seus e no alvo de teste do projeto Nmap (leia as regras de uso no site)",resources:["R09"]},
      {text:"Curso de pentest da The Cyber Mentor: assistir à parte inicial (metodologia, reconhecimento, scanning e enumeração), fazendo anotações",resources:["R10"]},
      {text:"HTB Academy: módulo Getting Started (Tier 0, gratuito)",resources:["R11"]},
      {text:"Subir o OWASP Juice Shop localmente (Docker, Node.js ou Vagrant), acessível só na sua máquina",resources:["R18"]},
      {text:"Security+ SY0-701: domínio 1 (General Security Concepts)",resources:["R07"],optional:true}],deliverable:"Relatório curto do scan do seu alvo, com as portas e os serviços encontrados e o que cada um significa."},
    {n:6,start:"2027-01-11",end:"2027-01-17",dates:"11 a 17 jan",title:"Exploração e prática guiada",phase:2,intensity:"normal",load:"15 a 20 h",goals:["Seguir um fluxo completo (enumerar, explorar, documentar); praticar em salas e módulos guiados."],tasks:[
      {text:"Curso de pentest da The Cyber Mentor: continuar de onde parou (exploração e demais capítulos)",resources:["R10"]},
      {text:"HTB Academy: escolher 1 a 2 módulos Tier 0 (gratuitos) no catálogo",resources:["R11","R12"]},
      {text:"TryHackMe: 3 salas gratuitas, seguindo a sequência sugerida pelo guia oficial (Networking, Web, Active Directory)",resources:["R04","R05"]},
      {text:"Security+ SY0-701: domínio 2 (Threats, Vulnerabilities, and Mitigations)",resources:["R07"],optional:true}],deliverable:"Writeup de 1 sala ou módulo prático: objetivo, passos, comandos, o que aprendeu e como alguém se defenderia do ataque."},
    {n:7,start:"2027-01-18",end:"2027-01-24",dates:"18 a 24 jan",title:"Web I: Burp e SQL injection",phase:3,intensity:"normal",load:"15 a 20 h",goals:["Dominar o básico de um proxy de interceptação; entender e explorar SQL injection em labs."],tasks:[
      {text:"PortSwigger Web Security Academy: criar a conta gratuita, fazer a trilha Getting started e o tópico SQL injection (labs de nível Apprentice)",resources:["R13","R14"]},
      {text:"Burp Suite Community: instalar e configurar o proxy no navegador",resources:["R15"]},
      {text:"Hacker101: playlists Hacker101 for Newcomers e Burp Suite",resources:["R16"]},
      {text:"Security+ SY0-701: domínio 3 (Security Architecture)",resources:["R07"],optional:true}],deliverable:"Tabela pessoal com vulnerabilidade, causa raiz, como explorar e como corrigir (comece com SQL injection)."},
    {n:8,start:"2027-01-25",end:"2027-01-31",dates:"25 a 31 jan",title:"Web II: XSS, autenticação e acesso",phase:3,intensity:"normal",load:"15 a 20 h",goals:["Entender XSS, falhas de autenticação, controle de acesso (IDOR), path traversal e command injection."],tasks:[
      {text:"PortSwigger: tópicos XSS, Authentication, Access control, Path traversal e OS command injection (labs Apprentice e alguns Practitioner)",resources:["R13"]},
      {text:"Juice Shop: 8 a 10 desafios de menor dificuldade; consulte o guia só depois de tentar sozinho",resources:["R18","R19"]},
      {text:"Hacker101 CTF: primeiros níveis",resources:["R17"]}, {text:"Checkpoint 2",resources:[]},
      {text:"Security+ SY0-701: domínio 4 (Security Operations), parte 1",resources:["R07"],optional:true}],
      checkpoint:"Checkpoint 2: explicar os 3 tipos de XSS (refletido, armazenado e baseado em DOM), SQL injection e IDOR, mostrando um lab de cada.",deliverable:"Writeups dos labs e desafios resolvidos."},
    {n:9,start:"2027-02-01",end:"2027-02-07",dates:"01 a 07 fev",title:"Web III: CSRF, SSRF, upload e JWT",phase:3,intensity:"normal",load:"15 a 20 h",calendarNote:"sábado 06/02 é Carnaval",goals:["Ampliar o repertório de vulnerabilidades web e consolidar a metodologia."],tasks:[
      {text:"PortSwigger: tópicos CSRF, SSRF, File upload vulnerabilities e JWT attacks (labs Apprentice e alguns Practitioner)",resources:["R13"]},
      {text:"Juice Shop: mais desafios, incluindo autenticação e APIs",resources:["R18","R19"]},
      {text:"Hacker101 CTF: continuar de onde parou",resources:["R17"]},
      {text:"Security+ SY0-701: domínio 4 (Security Operations), parte 2",resources:["R07"],optional:true}],deliverable:"Checklist pessoal de testes de segurança web (o que testar em cada tipo de funcionalidade)."},
    {n:10,start:"2027-02-08",end:"2027-02-14",dates:"08 a 14 fev",title:"Cripto e CTF",phase:4,intensity:"retomada",load:"10 a 12 h",calendarNote:"08 e 09/02 são Carnaval; retomar na quarta, 10/02",goals:["Entender o básico de criptografia na prática; ganhar ritmo de CTF."],tasks:[
      {text:"CryptoHack: cursos Introduction to CryptoHack e Modular Arithmetic, mais cerca de 10 desafios iniciais em Python",resources:["R20"]},
      {text:"CyLab Security Academy: desafios de iniciante em criptografia, forense e web",resources:["R21"]},
      {text:"Security+ SY0-701: domínio 5 (Security Program Management and Oversight)",resources:["R07"],optional:true}],deliverable:"Writeups de 3 desafios de CTF."},
    {n:11,start:"2027-02-15",end:"2027-02-20",dates:"15 a 20 fev",title:"Projeto final e retrospectiva",phase:5,intensity:"normal",load:"15 a 20 h",calendarNote:"sábado 20/02: retrospectiva",goals:["Consolidar tudo em um projeto; decidir o que estudar depois das férias."],tasks:[
      {text:"Projeto final: pentest simulado do Juice Shop local, com escopo, metodologia e pelo menos 5 achados (evidência, impacto e correção sugerida), escrito em Markdown",resources:["R18"]},
      {text:"Refazer sem ajuda 3 labs que antes exigiram dica",resources:["R13","R18"]},
      {text:"Publicar os writeups e o relatório (GitHub ou blog), somente de conteúdo cuja política de cada plataforma permita divulgar solução",resources:[]},
      {text:"Checkpoint 3 e retrospectiva: o que aprendi, quais lacunas ficaram e plano pós-férias. Opções para continuar: PortSwigger (Practitioner e Expert), HTB Academy, pwn.college e CTFs",resources:["R13","R12","R03","R21"]},
      {text:"Security+ SY0-701: rever suas anotações dos domínios",resources:["R07"],optional:true}],deliverable:"Relatório final do Juice Shop e retrospectiva escrita."}
  ]
};
