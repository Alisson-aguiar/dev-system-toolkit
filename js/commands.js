// commands.js
// Banco de dados de ferramentas e comandos para desenvolvimento de sistemas

export const commands = [
    // ==================== GIT & CONTROLE DE VERSÃO ====================
    {
        title: "Git - Clonar repositório",
        desc: "Clona um repositório remoto para sua máquina local. Essencial para começar a trabalhar em qualquer projeto versionado. Suporta HTTPS, SSH e outros protocolos. Inclui todo histórico de commits e branches.",
        cmd: "git clone https://github.com/usuario/repositorio.git",
        category: "Git",
        tags: ["versionamento", "clone", "repositório"]
    },
    {
        title: "Git - Status atual",
        desc: "Mostra o estado atual do seu repositório: arquivos modificados, adicionados à staging, commits pendentes e branch atual. É o comando mais utilizado para entender o que está acontecendo no seu projeto.",
        cmd: "git status",
        category: "Git",
        tags: ["status", "modificações", "staging"]
    },
    {
        title: "Git - Commit com mensagem",
        desc: "Cria um commit com as alterações que estão na staging area. A mensagem deve ser clara e descritiva seguindo boas práticas (convencional commits). Use -m para mensagem direta ou deixe sem para abrir o editor configurado.",
        cmd: "git commit -m 'feat: adiciona nova funcionalidade'",
        category: "Git",
        tags: ["commit", "versionamento", "histórico"]
    },
    {
        title: "Git - Push para remoto",
        desc: "Envia os commits locais para o repositório remoto. O parâmetro -u define o upstream, permitindo que próximos pushes sejam apenas 'git push'. Essencial para compartilhar seu código com a equipe.",
        cmd: "git push -u origin main",
        category: "Git",
        tags: ["push", "remoto", "upload"]
    },
    {
        title: "Git - Pull com rebase",
        desc: "Atualiza sua branch local com as alterações do remoto usando rebase em vez de merge. Mantém um histórico linear e mais limpo. Evita commits de merge desnecessários.",
        cmd: "git pull --rebase origin main",
        category: "Git",
        tags: ["pull", "rebase", "atualização"]
    },
    {
        title: "Git - Criar branch",
        desc: "Cria uma nova branch e já muda para ela. Branches são essenciais para desenvolver features isoladas, fazer experimentos ou corrigir bugs sem afetar a branch principal.",
        cmd: "git checkout -b feature/nova-funcionalidade",
        category: "Git",
        tags: ["branch", "feature", "isolamento"]
    },
    {
        title: "Git - Stash alterações",
        desc: "Guarda temporariamente alterações não commitadas para mudar de contexto rapidamente. Útil quando você precisa trocar de branch sem perder o trabalho em andamento. O pop aplica e remove o stash, o apply apenas aplica.",
        cmd: "git stash push -m 'wip: descrição' && git stash pop",
        category: "Git",
        tags: ["stash", "temporário", "contexto"]
    },
    {
        title: "Git - Reset suave",
        desc: "Desfaz commits mantendo as alterações nos arquivos (working directory). Útil para desfazer commits recentes sem perder o trabalho. O --soft mantém as alterações em staging, --mixed mantém apenas no working directory.",
        cmd: "git reset --soft HEAD~1",
        category: "Git",
        tags: ["reset", "desfazer", "rollback"]
    },
    {
        title: "Git - Rebase interativo",
        desc: "Permite reescrever o histórico de commits: squash (unir commits), reword (editar mensagem), edit (modificar), drop (remover). Essencial para manter um histórico limpo antes de fazer push.",
        cmd: "git rebase -i HEAD~3",
        category: "Git",
        tags: ["rebase", "histórico", "squash"]
    },
    {
        title: "Git - Cherry-pick",
        desc: "Aplica um commit específico de outra branch na branch atual. Útil para backport de correções ou quando você precisa de uma alteração específica sem fazer merge completo.",
        cmd: "git cherry-pick abc123def",
        category: "Git",
        tags: ["cherry-pick", "commit", "seletivo"]
    },
    {
        title: "Git - Bisect",
        desc: "Ferramenta poderosa para encontrar o commit que introduziu um bug. Faz busca binária no histórico, marcando commits como 'bom' ou 'ruim' até isolar o problema.",
        cmd: "git bisect start && git bisect bad && git bisect good abc123",
        category: "Git",
        tags: ["bisect", "debug", "histórico"]
    },
    {
        title: "Git - Log visual",
        desc: "Exibe o histórico de commits de forma gráfica e organizada. Mostra a árvore de branches, merges e relações entre commits. Ideal para visualizar a estrutura do projeto.",
        cmd: "git log --graph --oneline --decorate --all",
        category: "Git",
        tags: ["log", "histórico", "visualização"]
    },

    // ==================== DOCKER & CONTAINERS ====================
    {
        title: "Docker - Listar containers",
        desc: "Lista todos os containers em execução. Adicione -a para ver também os containers parados. Mostra ID, imagem, comando, status, portas e nomes. Essencial para gerenciar seus containers.",
        cmd: "docker ps -a",
        category: "Docker",
        tags: ["containers", "execução", "status"]
    },
    {
        title: "Docker - Build da imagem",
        desc: "Constrói uma imagem Docker a partir do Dockerfile no diretório atual. O -t define a tag (nome:versão). Use --no-cache para construir sem cache. Fundamental para criar suas próprias imagens.",
        cmd: "docker build -t minha-app:1.0 .",
        category: "Docker",
        tags: ["build", "imagem", "dockerfile"]
    },
    {
        title: "Docker - Executar container",
        desc: "Executa um container a partir de uma imagem. Flags comuns: -d (detached/background), -p (mapear porta), -v (volume), --name (nome). O -it permite interação com o terminal.",
        cmd: "docker run -d -p 3000:3000 -v $(pwd):/app --name app-dev node:18",
        category: "Docker",
        tags: ["run", "container", "execução"]
    },
    {
        title: "Docker - Executar comando",
        desc: "Executa um comando dentro de um container em execução. Essencial para debug, instalar dependências ou executar scripts dentro do ambiente containerizado.",
        cmd: "docker exec -it container_id /bin/bash",
        category: "Docker",
        tags: ["exec", "terminal", "debug"]
    },
    {
        title: "Docker - Compose up",
        desc: "Inicia todos os serviços definidos no docker-compose.yml. O -d roda em background. O --build reconstrói as imagens antes de iniciar. Ideal para ambientes com múltiplos containers.",
        cmd: "docker-compose up -d --build",
        category: "Docker",
        tags: ["compose", "multi-container", "orquestração"]
    },
    {
        title: "Docker - Logs",
        desc: "Exibe os logs de um container. Use -f para seguir em tempo real (tail), --tail para limitar linhas. Indispensável para debugging e monitoramento de aplicações containerizadas.",
        cmd: "docker logs -f container_name --tail 100",
        category: "Docker",
        tags: ["logs", "debug", "monitoramento"]
    },
    {
        title: "Docker - Remover recursos",
        desc: "Remove containers, imagens, volumes e networks não utilizados. O prune limpa recursos órfãos. Use -a para remover todas as imagens não utilizadas. Mantém seu ambiente limpo.",
        cmd: "docker system prune -a -f",
        category: "Docker",
        tags: ["prune", "limpeza", "manutenção"]
    },
    {
        title: "Docker - Volumes",
        desc: "Gerencia volumes persistentes. Lista volumes com 'ls', remove com 'rm'. Volumes são essenciais para persistir dados além do ciclo de vida do container.",
        cmd: "docker volume ls && docker volume create meu-volume",
        category: "Docker",
        tags: ["volumes", "persistência", "dados"]
    },

    // ==================== KUBERNETES & ORQUESTRAÇÃO ====================
    {
        title: "Kubectl - Get pods",
        desc: "Lista todos os pods no namespace atual. Adicione -n para especificar namespace, -w para watch, -o wide para mais detalhes. Comando mais básico e essencial do Kubernetes.",
        cmd: "kubectl get pods -n meu-namespace -o wide",
        category: "Kubernetes",
        tags: ["pods", "kubernetes", "orquestração"]
    },
    {
        title: "Kubectl - Apply",
        desc: "Aplica ou atualiza recursos a partir de um arquivo YAML. O Kubernetes faz diff e aplica apenas as alterações necessárias. Padrão declarativo do K8s.",
        cmd: "kubectl apply -f deployment.yaml",
        category: "Kubernetes",
        tags: ["apply", "declarativo", "manifests"]
    },
    {
        title: "Kubectl - Logs pod",
        desc: "Exibe logs de um pod específico. Use -c para selecionar container (se houver múltiplos), --previous para logs do container anterior (após crash).",
        cmd: "kubectl logs -f pod-name -c container-name",
        category: "Kubernetes",
        tags: ["logs", "debug", "monitoramento"]
    },
    {
        title: "Kubectl - Port forward",
        desc: "Encaminha uma porta local para um pod no cluster. Permite acessar serviços internos como bancos de dados, dashboards ou APIs sem expor ao mundo externo.",
        cmd: "kubectl port-forward pod-name 8080:80",
        category: "Kubernetes",
        tags: ["port-forward", "túnel", "acesso"]
    },
    {
        title: "Kubectl - Describe",
        desc: "Mostra informações detalhadas de um recurso: eventos, status, configuração, condições. Essencial para troubleshooting quando algo não está funcionando.",
        cmd: "kubectl describe pod pod-name",
        category: "Kubernetes",
        tags: ["describe", "detalhes", "debug"]
    },
    {
        title: "Kubectl - Exec",
        desc: "Executa comandos dentro de um pod. Similar ao docker exec, permite entrar no container para debug, inspecionar arquivos ou executar scripts.",
        cmd: "kubectl exec -it pod-name -- /bin/bash",
        category: "Kubernetes",
        tags: ["exec", "terminal", "debug"]
    },

    // ==================== NPM & DEPENDÊNCIAS ====================
    {
        title: "NPM - Instalar pacote",
        desc: "Instala um pacote como dependência. Use --save-dev para devDependencies, --global para instalação global. O --legacy-peer-deps ajuda com conflitos de dependências.",
        cmd: "npm install express --save-dev",
        category: "NPM",
        tags: ["npm", "pacotes", "dependências"]
    },
    {
        title: "NPM - Atualizar pacotes",
        desc: "Atualiza pacotes conforme as regras semânticas de versão (semver). Use -g para globais. O outdated mostra quais pacotes têm atualizações disponíveis.",
        cmd: "npm update --save",
        category: "NPM",
        tags: ["update", "upgrade", "semver"]
    },
    {
        title: "NPM - Audit segurança",
        desc: "Verifica vulnerabilidades nas dependências do projeto. O --fix tenta corrigir automaticamente as vulnerabilidades detectadas. Essencial para segurança do projeto.",
        cmd: "npm audit --fix",
        category: "NPM",
        tags: ["audit", "segurança", "vulnerabilidades"]
    },
    {
        title: "NPM - Run scripts",
        desc: "Executa scripts definidos no package.json. Permite automatizar tarefas como build, test, dev, lint. Scripts personalizados facilitam o desenvolvimento.",
        cmd: "npm run dev",
        category: "NPM",
        tags: ["scripts", "automação", "tasks"]
    },
    {
        title: "Yarn - Instalar dependências",
        desc: "Alternativa mais rápida ao npm. O Yarn oferece cache eficiente, instalações paralelas e lockfile determinístico. Comando equivalente ao npm install.",
        cmd: "yarn install",
        category: "NPM",
        tags: ["yarn", "dependências", "alternativa"]
    },

    // ==================== BANCO DE DADOS ====================
    {
        title: "PostgreSQL - Conectar",
        desc: "Conecta ao banco de dados PostgreSQL. O -U especifica usuário, -d o banco, -h o host. Permite executar queries SQL interativamente ou via arquivo.",
        cmd: "psql -U postgres -d meu_banco -h localhost",
        category: "Database",
        tags: ["postgresql", "psql", "sql"]
    },
    {
        title: "PostgreSQL - Backup",
        desc: "Realiza backup completo do banco de dados. O pg_dump gera um arquivo SQL com todos os comandos para recriar o banco. Essencial para backups e migrações.",
        cmd: "pg_dump -U postgres meu_banco > backup.sql",
        category: "Database",
        tags: ["backup", "dump", "postgresql"]
    },
    {
        title: "MySQL - Conectar",
        desc: "Conecta ao banco MySQL/MariaDB. O -u define usuário, -p solicita senha. Use -e para executar query diretamente sem entrar no cliente interativo.",
        cmd: "mysql -u root -p meu_banco",
        category: "Database",
        tags: ["mysql", "mariadb", "sql"]
    },
    {
        title: "MongoDB - Conectar",
        desc: "Conecta ao MongoDB usando a shell nativa. Suporta conexões locais e remotas. A shell permite executar queries, criar índices e administrar o banco.",
        cmd: "mongosh mongodb://localhost:27017/meu_banco",
        category: "Database",
        tags: ["mongodb", "nosql", "shell"]
    },
    {
        title: "Redis - Conectar",
        desc: "Conecta ao Redis para operações em memória. O cliente CLI permite executar comandos Redis, monitorar keys e fazer debug de cache.",
        cmd: "redis-cli -h localhost -p 6379",
        category: "Database",
        tags: ["redis", "cache", "in-memory"]
    },

    // ==================== LINUX & SERVIDORES ====================
    {
        title: "Linux - Monitorar processos",
        desc: "Mostra processos em execução em tempo real. top é interativo, htop é mais visual. Essencial para monitorar CPU, memória e identificar processos problemáticos.",
        cmd: "htop",
        category: "Linux",
        tags: ["processos", "monitoramento", "performance"]
    },
    {
        title: "Linux - Ver espaço em disco",
        desc: "Mostra uso de disco. df (disk free) mostra por sistema de arquivos, du (disk usage) por diretório. -h formata em unidades legíveis.",
        cmd: "df -h && du -sh /* 2>/dev/null",
        category: "Linux",
        tags: ["disco", "espaço", "armazenamento"]
    },
    {
        title: "Linux - Permissões de arquivo",
        desc: "Altera permissões de arquivos/diretórios. Usar 755 para executáveis, 644 para arquivos comuns. O chown altera proprietário e grupo.",
        cmd: "chmod -R 755 /caminho && chown -R usuario:grupo /caminho",
        category: "Linux",
        tags: ["permissões", "segurança", "arquivos"]
    },
    {
        title: "Linux - grep avançado",
        desc: "Busca texto em arquivos com regex. -r (recursivo), -i (ignore case), -n (mostra linha), -v (inverte). Essencial para logs e código fonte.",
        cmd: "grep -rni 'erro' --include='*.log' /var/log/",
        category: "Linux",
        tags: ["grep", "busca", "logs"]
    },
    {
        title: "Linux - Monitorar rede",
        desc: "Monitora tráfego de rede em tempo real. netstat mostra conexões, ss é mais moderno, iftop mostra tráfego por conexão.",
        cmd: "iftop -i eth0",
        category: "Linux",
        tags: ["rede", "monitoramento", "tráfego"]
    },
    {
        title: "Linux - Cron jobs",
        desc: "Agenda tarefas automáticas. crontab -e edita as tarefas, -l lista. Formato: minuto hora dia_mês mês dia_semana comando.",
        cmd: "crontab -e # Adicionar: 0 2 * * * /home/script/backup.sh",
        category: "Linux",
        tags: ["cron", "automação", "agendamento"]
    },

    // ==================== CI/CD & AUTOMAÇÃO ====================
    {
        title: "GitHub Actions - Workflow",
        desc: "Arquivo YAML que define pipelines de CI/CD. Pode rodar testes, builds e deploys automáticos. Exemplo básico para Node.js com triggers em push.",
        cmd: ".github/workflows/ci.yml\n\nname: CI\non: [push]\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v2\n      - run: npm install && npm test",
        category: "CI/CD",
        tags: ["github-actions", "ci", "cd", "automação"]
    },
    {
        title: "Jenkins - Pipeline",
        desc: "Pipeline declarativa do Jenkins para automação de builds e deploys. Define estágios (stage), steps, agent e condições.",
        cmd: "pipeline {\n  agent any\n  stages {\n    stage('Build') {\n      steps {\n        sh 'npm install'\n      }\n    }\n    stage('Test') {\n      steps {\n        sh 'npm test'\n      }\n    }\n  }\n}",
        category: "CI/CD",
        tags: ["jenkins", "pipeline", "automação"]
    },
    {
        title: "GitLab CI - Config",
        desc: "Arquivo de configuração do GitLab CI/CD. Define jobs, stages, cache e regras de execução. Exemplo com build, test e deploy.",
        cmd: "stages:\n  - build\n  - test\n  - deploy\n\nbuild:\n  stage: build\n  script:\n    - npm install\n    - npm run build\n  artifacts:\n    paths:\n      - dist/",
        category: "CI/CD",
        tags: ["gitlab-ci", "ci-cd", "automação"]
    },

    // ==================== PERFORMANCE & DEBUG ====================
    {
        title: "Node.js - Profiler",
        desc: "Ativa o profiler do Node.js para análise de performance. Gera arquivo .log que pode ser analisado no Chrome DevTools ou ferramentas específicas.",
        cmd: "node --prof app.js && node --prof-process isolate-0xnnnnnnnnnnnn-v8.log > processed.txt",
        category: "Performance",
        tags: ["nodejs", "profiler", "performance"]
    },
    {
        title: "Chrome DevTools - Heap dump",
        desc: "No Chrome DevTools, abra Memory tab e clique em 'Take snapshot' para analisar uso de memória. Essencial para identificar memory leaks em aplicações JavaScript.",
        cmd: "console.memory // No console do DevTools\n// Use: Performance tab -> Memory -> Take heap snapshot",
        category: "Performance",
        tags: ["chrome", "memory", "heap", "leaks"]
    },
    {
        title: "Apache Bench - Load test",
        desc: "Ferramenta de teste de carga. Simula múltiplas requisições simultâneas para testar performance e escalabilidade do sistema.",
        cmd: "ab -n 1000 -c 100 https://seusite.com/api",
        category: "Performance",
        tags: ["load-test", "benchmark", "performance"]
    },
    {
        title: "Artillery - Teste de carga",
        desc: "Ferramenta moderna para testes de carga com configuração YAML. Suporta cenários complexos, websockets e métricas detalhadas.",
        cmd: "artillery run load-test.yml",
        category: "Performance",
        tags: ["artillery", "load-test", "scalabilidade"]
    },

    // ==================== ARQUITETURA & DESIGN ====================
    {
        title: "PlantUML - Diagrama de classe",
        desc: "Linguagem para criar diagramas UML como código. Exemplo de diagrama de classe com relacionamentos, herança e cardinalidade.",
        cmd: "@startuml\nclass Usuario {\n  +nome: String\n  +email: String\n  +login()\n}\nclass Cliente extends Usuario {\n  +criarPedido()\n}\nUsuario \"1\" -- \"*\" Pedido\n@enduml",
        category: "Architecture",
        tags: ["uml", "diagramas", "arquitetura"]
    },
    {
        title: "Mermaid - Diagrama de sequência",
        desc: "Cria diagramas de sequência em Markdown. Mostra interações entre componentes ao longo do tempo. Suportado em GitHub, GitLab e Notion.",
        cmd: "```mermaid\nsequenceDiagram\n  Cliente->>API: POST /pedido\n  API->>Banco: INSERT\n  Banco-->>API: OK\n  API-->>Cliente: 201 Created\n```",
        category: "Architecture",
        tags: ["mermaid", "sequência", "documentação"]
    },
    {
        title: "Markdown - Documentação técnica",
        desc: "Sintaxe para criar documentação rica e legível. Suporta código, listas, tabelas, links e imagens. Essencial para README e documentação técnica.",
        cmd: "# Título\n## Subtítulo\n\n```javascript\n// Código exemplo\n```\n\n- Item 1\n- Item 2\n\n[Link](https://exemplo.com)",
        category: "Architecture",
        tags: ["markdown", "documentação", "readme"]
    },

    // ==================== SEGURANÇA & DEVOPS ====================
    {
        title: "Vault - Gerenciar secrets",
        desc: "HashiCorp Vault para gerenciamento seguro de secrets, tokens e chaves. Permite acesso dinâmico e rotacionamento automático.",
        cmd: "vault kv put secret/app/config api_key=xyz\nvault kv get secret/app/config",
        category: "Security",
        tags: ["vault", "secrets", "segurança"]
    },
    {
        title: "SonarQube - Análise estática",
        desc: "Análise estática de código para qualidade e segurança. Detecta bugs, vulnerabilidades e code smells. Integração com CI/CD.",
        cmd: "sonar-scanner -Dsonar.projectKey=meu-projeto -Dsonar.sources=.",
        category: "Security",
        tags: ["sonarqube", "qualidade", "análise-estática"]
    },
    {
        title: "OWASP ZAP - Teste segurança",
        desc: "Ferramenta para testes de segurança em aplicações web. Detecta vulnerabilidades como SQL injection, XSS e problemas de configuração.",
        cmd: "zap-cli quick-scan --self-contained --start-options '-config api.disablekey=true' https://seusite.com",
        category: "Security",
        tags: ["zap", "segurança", "pentest"]
    }
];

// Exporta categorias únicas
export const categories = [...new Set(commands.map(cmd => cmd.category))];