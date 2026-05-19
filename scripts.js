const commands = [
  // PERFORMANCE
  { cmd: "temp",               desc: "Abre a pasta de <strong>arquivos temporários do sistema</strong>. Selecione tudo e delete.",                    cat: "performance", os: ["win"], tool: "run" },
  { cmd: "%temp%",             desc: "Abre a pasta de <strong>temporários do usuário atual</strong>. Limpa cache pessoal.",                            cat: "performance", os: ["win"], tool: "run" },
  { cmd: "prefetch",           desc: "Abre a pasta Prefetch para <strong>apagar cache de inicialização</strong> de programas.",                        cat: "performance", os: ["win"], tool: "run" },
  { cmd: "cleanmgr",           desc: "<strong>Limpeza de disco</strong> — libera espaço apagando arquivos temporários, lixeira e logs.",               cat: "performance", os: ["win"], tool: "run" },
  { cmd: "taskmgr",            desc: "<strong>Gerenciador de Tarefas</strong> — identifica processos com alto uso de CPU e RAM.",                      cat: "performance", os: ["win"], tool: "run" },
  { cmd: "resmon",             desc: "<strong>Monitor de Recursos</strong> — análise detalhada de CPU, memória, disco e rede em tempo real.",          cat: "performance", os: ["win"], tool: "run" },
  { cmd: "perfmon",            desc: "<strong>Monitor de Desempenho</strong> — logs e gráficos históricos de performance do sistema.",                 cat: "performance", os: ["win"], tool: "run" },
  { cmd: "msconfig",           desc: "Configuração do sistema — <strong>desative programas na inicialização</strong> para acelerar o boot.",           cat: "performance", os: ["win"], tool: "run" },
  { cmd: "powercfg /energy",   desc: "Gera um <strong>relatório de eficiência energética</strong> e identifica problemas de performance.",             cat: "performance", os: ["win"], tool: "cmd" },

  // REDE
  { cmd: "ping [site ou IP]",         desc: "<strong>Testa conectividade</strong> com um host. Ex: <code>ping 8.8.8.8</code> para testar o Google DNS.", cat: "rede", os: ["win","linux","mac"], tool: "cmd" },
  { cmd: "ipconfig",                  desc: "<strong>Exibe configurações de rede</strong>: IP, máscara, gateway e DNS.",                               cat: "rede", os: ["win"], tool: "cmd" },
  { cmd: "ifconfig",                  desc: "<strong>Exibe configurações de rede</strong> no Linux/Mac. Use <code>ip a</code> em sistemas modernos.",  cat: "rede", os: ["linux","mac"], tool: "cmd" },
  { cmd: "ipconfig /release",         desc: "<strong>Libera o IP atual</strong> obtido via DHCP — primeiro passo para renovar o endereço.",            cat: "rede", os: ["win"], tool: "cmd" },
  { cmd: "ipconfig /renew",           desc: "<strong>Solicita novo IP</strong> ao servidor DHCP. Use após /release.",                                  cat: "rede", os: ["win"], tool: "cmd" },
  { cmd: "ipconfig /flushdns",        desc: "<strong>Limpa o cache DNS</strong> — resolve problemas de resolução de nomes e sites que não carregam.",  cat: "rede", os: ["win"], tool: "cmd" },
  { cmd: "nslookup [domínio]",        desc: "<strong>Consulta DNS</strong> de um domínio. Verifica se a resolução de nomes está funcionando.",         cat: "rede", os: ["win","linux","mac"], tool: "cmd" },
  { cmd: "tracert [domínio]",         desc: "<strong>Traça a rota</strong> até o destino mostrando cada salto — identifica onde a conexão falha.",     cat: "rede", os: ["win"], tool: "cmd" },
  { cmd: "traceroute [domínio]",      desc: "<strong>Traça a rota</strong> no Linux/Mac. Equivalente ao tracert do Windows.",                         cat: "rede", os: ["linux","mac"], tool: "cmd" },
  { cmd: "netsh int ip reset",        desc: "<strong>Redefine a pilha TCP/IP</strong> — resolve falhas graves de conectividade. Requer reinício.",    cat: "rede", os: ["win"], tool: "cmd" },
  { cmd: "netsh wlan show profiles",  desc: "<strong>Lista redes Wi-Fi salvas</strong> no computador.",                                               cat: "rede", os: ["win"], tool: "cmd" },
  { cmd: "netstat -ano",              desc: "<strong>Exibe conexões ativas</strong>, portas abertas e PIDs — útil para detectar conexões suspeitas.", cat: "rede", os: ["win","linux"], tool: "cmd" },
  { cmd: "arp -a",                    desc: "<strong>Tabela ARP</strong> — mapeia IPs para MACs na rede local. Útil para identificar dispositivos.",   cat: "rede", os: ["win","linux","mac"], tool: "cmd" },

  // SISTEMA
  { cmd: "sfc /scannow",       desc: "<strong>Verifica e repara arquivos de sistema</strong> corrompidos. Requer prompt como Administrador.",          cat: "sistema", os: ["win"], tool: "cmd" },
  { cmd: "DISM /Online /Cleanup-Image /RestoreHealth", desc: "<strong>Repara a imagem do Windows</strong> via Windows Update. Use antes ou após o sfc.",  cat: "sistema", os: ["win"], tool: "cmd" },
  { cmd: "services.msc",       desc: "<strong>Gerenciador de Serviços</strong> — inicia, para e configura serviços do Windows.",                      cat: "sistema", os: ["win"], tool: "run" },
  { cmd: "eventvwr",           desc: "<strong>Visualizador de Eventos</strong> — analisa logs de erro, avisos e informações do sistema.",              cat: "sistema", os: ["win"], tool: "run" },
  { cmd: "devmgmt.msc",        desc: "<strong>Gerenciador de Dispositivos</strong> — verifica drivers com problema (ícone de exclamação amarelo).",   cat: "sistema", os: ["win"], tool: "run" },
  { cmd: "appwiz.cpl",         desc: "<strong>Adicionar/Remover Programas</strong> — desinstala softwares problemáticos rapidamente.",                cat: "sistema", os: ["win"], tool: "run" },
  { cmd: "winver",             desc: "Exibe a <strong>versão exata do Windows</strong> instalada — útil para diagnóstico e compatibilidade.",         cat: "sistema", os: ["win"], tool: "run" },
  { cmd: "rstrui",             desc: "<strong>Restauração do Sistema</strong> — reverte o PC para um ponto anterior em caso de falhas.",              cat: "sistema", os: ["win"], tool: "run" },
  { cmd: "systeminfo",         desc: "Exibe <strong>informações completas do sistema</strong>: OS, RAM, CPU, domínio, hotfixes instalados.",          cat: "sistema", os: ["win"], tool: "cmd" },
  { cmd: "gpupdate /force",    desc: "<strong>Força atualização das políticas de grupo</strong> (GPO) — essencial em ambientes de domínio.",         cat: "sistema", os: ["win"], tool: "cmd" },
  { cmd: "gpresult /r",        desc: "<strong>Relatório de GPO aplicadas</strong> ao usuário e computador atual.",                                    cat: "sistema", os: ["win"], tool: "cmd" },

  // SEGURANÇA
  { cmd: "netsh advfirewall show allprofiles", desc: "Exibe o <strong>status do Firewall</strong> para todos os perfis (domínio, privado, público).", cat: "seguranca", os: ["win"], tool: "cmd" },
  { cmd: "netsh advfirewall set allprofiles state on", desc: "<strong>Ativa o Firewall</strong> em todos os perfis de rede.",                        cat: "seguranca", os: ["win"], tool: "cmd" },
  { cmd: "wf.msc",             desc: "<strong>Firewall do Windows</strong> — interface gráfica para gerenciar regras de entrada e saída.",            cat: "seguranca", os: ["win"], tool: "run" },
  { cmd: "secpol.msc",         desc: "<strong>Política de Segurança Local</strong> — configura senhas, bloqueios de conta e auditoria.",              cat: "seguranca", os: ["win"], tool: "run" },
  { cmd: "lusrmgr.msc",        desc: "<strong>Usuários e Grupos Locais</strong> — gerencia contas e grupos de segurança do PC.",                     cat: "seguranca", os: ["win"], tool: "run" },
  { cmd: "cipher /w:[caminho]",desc: "<strong>Limpa dados deletados</strong> com sobrescrita segura — evita recuperação de dados sensíveis.",        cat: "seguranca", os: ["win"], tool: "cmd" },
  { cmd: "auditpol /get /category:*", desc: "Exibe <strong>políticas de auditoria</strong> ativas — controla quais eventos são registrados.",        cat: "seguranca", os: ["win"], tool: "cmd" },

  // USUÁRIOS
  { cmd: "net user",           desc: "<strong>Lista todos os usuários locais</strong> do sistema.",                                                   cat: "usuarios", os: ["win"], tool: "cmd" },
  { cmd: "net user [nome] /add", desc: "<strong>Cria novo usuário local</strong>. Ex: <code>net user joao S3nh4! /add</code>",                       cat: "usuarios", os: ["win"], tool: "cmd" },
  { cmd: "net user [nome] *",  desc: "<strong>Redefine a senha</strong> de um usuário. Solicita a nova senha no prompt.",                            cat: "usuarios", os: ["win"], tool: "cmd" },
  { cmd: "net localgroup administrators [usuário] /add", desc: "<strong>Adiciona usuário ao grupo Administradores</strong> locais.",                 cat: "usuarios", os: ["win"], tool: "cmd" },
  { cmd: "whoami",             desc: "Exibe o <strong>usuário logado atualmente</strong> e o domínio. Use <code>whoami /priv</code> para privilégios.", cat: "usuarios", os: ["win","linux","mac"], tool: "cmd" },
  { cmd: "query session",      desc: "<strong>Lista sessões ativas</strong> no computador — essencial em servidores e Remote Desktop.",              cat: "usuarios", os: ["win"], tool: "cmd" },
  { cmd: "logoff [id]",        desc: "<strong>Encerra uma sessão</strong> específica pelo ID obtido com query session.",                             cat: "usuarios", os: ["win"], tool: "cmd" },

  // DISCO
  { cmd: "chkdsk /f /r",       desc: "<strong>Verifica e repara erros no disco</strong>. /f corrige erros, /r localiza setores defeituosos.",        cat: "disco", os: ["win"], tool: "cmd" },
  { cmd: "diskpart",           desc: "<strong>Gerenciamento avançado de discos</strong> e partições via linha de comando.",                           cat: "disco", os: ["win"], tool: "cmd" },
  { cmd: "diskmgmt.msc",       desc: "<strong>Gerenciamento de Disco</strong> — interface gráfica para partições, formatos e letras de drive.",     cat: "disco", os: ["win"], tool: "run" },
  { cmd: "fsutil fsinfo drives", desc: "<strong>Lista todos os drives</strong> disponíveis no sistema.",                                             cat: "disco", os: ["win"], tool: "cmd" },
  { cmd: "wmic logicaldisk get size,freespace,caption", desc: "<strong>Espaço livre e total</strong> de cada unidade via linha de comando.",         cat: "disco", os: ["win"], tool: "powershell" },
  { cmd: "robocopy [src] [dst] /MIR", desc: "<strong>Copia/sincroniza pastas</strong> com espelhamento — poderoso para backup e migrações.",        cat: "disco", os: ["win"], tool: "cmd" },
  { cmd: "xcopy [src] [dst] /E /H /C", desc: "<strong>Copia arquivos e pastas</strong> incluindo subpastas e arquivos ocultos.",                    cat: "disco", os: ["win"], tool: "cmd" },
  { cmd: "attrib",             desc: "<strong>Exibe ou altera atributos</strong> de arquivos: oculto, somente leitura, sistema.",                   cat: "disco", os: ["win"], tool: "cmd" },

  // REGEDIT (extras)
  { cmd: "regedit",            desc: "<strong>Abre o Editor de Registro</strong> — permite visualizar e editar chaves do registro do Windows. Use com cuidado.",  cat: "sistema", os: ["win"], tool: "regedit" },
  { cmd: "HKEY_LOCAL_MACHINE\\SYSTEM\\CurrentControlSet\\Services", desc: "Chave onde ficam os <strong>serviços do Windows</strong>. Permite alterar modo de inicialização de serviços manualmente.", cat: "sistema", os: ["win"], tool: "regedit" },
  { cmd: "HKEY_CURRENT_USER\\Software\\Microsoft\\Windows\\CurrentVersion\\Run", desc: "Programas que <strong>iniciam automaticamente</strong> com o Windows para o usuário atual.", cat: "performance", os: ["win"], tool: "regedit" },
  { cmd: "HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run", desc: "Programas de <strong>inicialização automática</strong> para todos os usuários do sistema.", cat: "performance", os: ["win"], tool: "regedit" },
  { cmd: "HKEY_LOCAL_MACHINE\\SYSTEM\\CurrentControlSet\\Control\\Terminal Server", desc: 'Chave usada para <strong>habilitar/desabilitar RDP</strong>. Defina <code>fDenyTSConnections</code> como 0 para ativar.', cat: "seguranca", os: ["win"], tool: "regedit" },

  // POWERSHELL (extras)
  { cmd: "Get-Process",        desc: "Lista todos os <strong>processos em execução</strong> com detalhes de CPU e memória.",                          cat: "performance", os: ["win"], tool: "powershell" },
  { cmd: "Stop-Process -Name [nome]", desc: "<strong>Encerra um processo</strong> pelo nome. Equivalente ao taskkill.",                              cat: "performance", os: ["win"], tool: "powershell" },
  { cmd: "Get-NetAdapter",     desc: "Exibe <strong>adaptadores de rede</strong> e seus status (equivalente ao ipconfig de forma estruturada).",     cat: "rede", os: ["win"], tool: "powershell" },
  { cmd: "Test-NetConnection [host] -Port [porta]", desc: "<strong>Testa conectividade TCP</strong> em uma porta específica — substitui o telnet.",  cat: "rede", os: ["win"], tool: "powershell" },
  { cmd: "Get-EventLog -LogName System -Newest 20", desc: "Retorna os <strong>20 últimos eventos</strong> do log do sistema.",                       cat: "sistema", os: ["win"], tool: "powershell" },
  { cmd: "Get-LocalUser",      desc: "<strong>Lista usuários locais</strong> com status de conta habilitada/desabilitada.",                          cat: "usuarios", os: ["win"], tool: "powershell" },
  { cmd: "Enable-LocalUser -Name [nome]", desc: "<strong>Habilita uma conta local</strong> desativada.",                                            cat: "usuarios", os: ["win"], tool: "powershell" },
  { cmd: "Get-PSDrive",        desc: "Exibe todos os <strong>drives disponíveis</strong>, incluindo rede, com espaço livre e total.",                cat: "disco", os: ["win"], tool: "powershell" },
];

const catConfig = {
  performance: { label: "Performance", color: "var(--green)",  accent: "#10b981" },
  rede:        { label: "Rede",        color: "var(--blue)",   accent: "#3b82f6" },
  sistema:     { label: "Sistema",     color: "var(--orange)", accent: "#f59e0b" },
  seguranca:   { label: "Segurança",   color: "var(--red)",    accent: "#ef4444" },
  usuarios:    { label: "Usuários",    color: "var(--purple)", accent: "#a855f7" },
  disco:       { label: "Disco",       color: "var(--cyan)",   accent: "#06b6d4" },
};

const toolConfig = {
  cmd:        { label: "CMD",        color: "#eab308", shortLabel: "CMD" },
  powershell: { label: "PowerShell", color: "#60a5fa", shortLabel: "PS" },
  run:        { label: "Run/MMC",    color: "#10b981", shortLabel: "RUN" },
  regedit:    { label: "Regedit",    color: "#ec4899", shortLabel: "REG" },
};

const osLabel = { win: "WIN", linux: "LINUX", mac: "MAC" };

let activeTab = "all";
let activeTool = "all-tools";
let searchQuery = "";

document.getElementById("totalCount").textContent = commands.length;

function renderCommands() {
  const main = document.getElementById("mainContent");
  const empty = document.getElementById("emptyState");
  main.innerHTML = "";

  const q = searchQuery.toLowerCase().trim();
  const filtered = commands.filter(c => {
    const matchTab  = activeTab === "all"        || c.cat  === activeTab;
    const matchTool = activeTool === "all-tools" || c.tool === activeTool;
    const matchSearch = !q || c.cmd.toLowerCase().includes(q) || c.desc.toLowerCase().replace(/<[^>]+>/g,'').includes(q);
    return matchTab && matchTool && matchSearch;
  });

  if (filtered.length === 0) {
    empty.classList.add("show");
    return;
  }
  empty.classList.remove("show");

  const cats = activeTab === "all" ? Object.keys(catConfig) : [activeTab];

  cats.forEach(cat => {
    const catCmds = filtered.filter(c => c.cat === cat);
    if (!catCmds.length) return;

    const cfg = catConfig[cat];
    const sec = document.createElement("div");
    sec.className = "section";

    const title = document.createElement("div");
    title.className = "section-title";
    title.innerHTML = `<span class="tag" style="background:color-mix(in srgb,${cfg.color} 15%,transparent);color:${cfg.color};border:1px solid color-mix(in srgb,${cfg.color} 30%,transparent)">${cfg.label.toUpperCase()}</span> ${catCmds.length} comandos`;
    sec.appendChild(title);

    const grid = document.createElement("div");
    grid.className = "commands-grid";

    catCmds.forEach((c, i) => {
      const cfg2 = catConfig[c.cat];
      const tcfg = toolConfig[c.tool] || {};
      const card = document.createElement("div");
      card.className = "cmd-card";
      card.style.cssText = `--accent-color:${cfg2.color}; animation-delay:${i * 30}ms`;

      const osBadges = c.os.map(o => `<span class="os-badge">${osLabel[o]}</span>`).join('');
      const toolBadge = `<span class="tool-badge ${c.tool}" title="${tcfg.label || c.tool}">${tcfg.shortLabel || c.tool}</span>`;

      card.innerHTML = `
        <div class="card-header">
          <code class="cmd-name">${c.cmd}</code>
          <button class="copy-btn" onclick="copyCmd(this,'${c.cmd.replace(/'/g,"\\'")}')">
            <span>📋</span> Copiar
          </button>
        </div>
        <p class="cmd-desc">${c.desc}</p>
        <div class="card-footer">
          <span class="cat-badge">${cfg2.label}</span>
          <div class="badges-right">
            ${toolBadge}
            ${osBadges}
          </div>
        </div>`;

      grid.appendChild(card);
    });

    sec.appendChild(grid);
    main.appendChild(sec);
  });
}

function copyCmd(btn, cmd) {
  navigator.clipboard.writeText(cmd).then(() => {
    btn.classList.add("copied");
    btn.innerHTML = '<span>✓</span> Copiado!';
    showToast();
    setTimeout(() => {
      btn.classList.remove("copied");
      btn.innerHTML = '<span>📋</span> Copiar';
    }, 2000);
  });
}

function showToast() {
  const toast = document.getElementById("toast");
  toast.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => toast.classList.remove("show"), 2000);
}

// Category tabs
document.querySelectorAll("#catTabs .tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#catTabs .tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeTab = btn.dataset.tab;
    renderCommands();
  });
});

// Tool tabs
document.querySelectorAll("#toolTabs .tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#toolTabs .tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeTool = btn.dataset.tool;
    renderCommands();
  });
});

let searchTimeout;
document.getElementById("searchInput").addEventListener("input", e => {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => {
    searchQuery = e.target.value;
    renderCommands();
  }, 150);
});

renderCommands();