# 🛠️ TI·CMD — Guia de Suporte Centralizado

O **TI·CMD** é uma biblioteca interativa e centralizada de comandos desenvolvida especialmente para analistas de suporte e profissionais de TI. O objetivo do projeto é otimizar a rotina de atendimento técnico, reunindo comandos essenciais do **CMD**, **PowerShell** e **Regedit** em uma interface única, rápida e totalmente responsiva.

---

## 🚀 Funcionalidades Principais

* **Busca Instantânea:** Filtre qualquer comando por nome, função ou palavra-chave em tempo real.
* **Filtros por Categoria:** Navegue facilmente entre comandos de Rede, Sistema, Diagnóstico e muito mais.
* **Identificação por Interpretador (Shell):** Selos visuais coloridos que indicam instantaneamente onde o comando deve ser executado (Azul para PowerShell, Preto para CMD, etc.).
* **Cópia de Um Clique (Copy to Clipboard):** Botão integrado para copiar o comando exato, minimizando erros de digitação no terminal.
* **Prevenção de Quebra de Layout:** Interface protegida contra comandos longos, garantindo alinhamento perfeito tanto no desktop quanto no celular.

---

## 🛠️ Tecnologias Utilizadas

* **HTML5** — Estruturação semântica e acessível.
* **CSS3** — Interface imersiva no estilo *Dark Mode*, utilizando Grid Layout, Flexbox e variáveis dinâmicas para controle visual.
* **JavaScript (Vanilla)** — Manipulação limpa do DOM para a lógica de filtragem, renderização dos cards e área de transferência (sem frameworks pesados).

---

## 💻 Como Executar o Projeto Localmente

Se quiser rodar este guia na sua própria máquina de suporte, siga os passos abaixo:

1.  **Clone este repositório:**
    ```bash
    git clone [https://github.com/sonmook/ti-cmd.git](https://github.com/sonmook/ti-cmd.git)
    ```
2.  **Navegue até a pasta do projeto:**
    ```bash
    cd ti-cmd
    ```
3.  **Abra o arquivo principal:**
    Basta dar um duplo clique no arquivo `index.html` ou abri-lo diretamente através de qualquer navegador web (Edge, Chrome, Firefox).

---

## 📂 Estrutura de Pastas do Repositório

Para garantir uma manutenção simples e boas práticas de código, o projeto está organizado da seguinte forma:

```text
├── css/
│   └── styles.css      # Estilização completa e variáveis de cores (Dark Mode)
├── js/
│   └── scripts.js      # Banco de dados dos comandos e lógica de busca/filtros
├── index.html          # Estrutura base da aplicação
└── README.md           # Documentação oficial do projeto