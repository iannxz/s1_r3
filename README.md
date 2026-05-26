<div align="center">

# Lista de Compras

**Atividade da unidade curricular de Programacao Front-End**

<br>

<img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React">
<img src="https://img.shields.io/badge/TypeScript-6.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
<img src="https://img.shields.io/badge/Vite-8.0-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite">
<img src="https://img.shields.io/badge/CSS-Puro-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS">

<br><br>

Aplicacao de lista de compras feita com React, onde o usuario consegue adicionar produtos com quantidade e remover itens da lista. Tudo funciona sem recarregar a pagina.

</div>

---

## Indice

- [Tecnologias](#tecnologias)
- [Como rodar](#como-rodar)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Funcionalidades](#funcionalidades)
- [Conceitos de React](#conceitos-de-react)
- [Estilizacao](#estilizacao)

---

## Tecnologias

| Tecnologia | Versao | Funcao |
|:---:|:---:|:---|
| <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" width="20"> React | 19.2 | Biblioteca para construcao da interface |
| <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" width="20"> TypeScript | 6.0 | Tipagem estatica no JavaScript |
| <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg" width="20"> Vite | 8.0 | Servidor de desenvolvimento e build |
| <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" width="20"> CSS | 3 | Estilizacao da aplicacao |

---

## Como rodar

> Precisa ter o [Node.js](https://nodejs.org/) instalado (versao 18 ou superior).

**1. Instalar as dependencias**
```bash
npm install
```

**2. Rodar em modo de desenvolvimento**
```bash
npm run dev
```

**3. Acessar no navegador**
```
http://localhost:5173
```

**4. Gerar build de producao (opcional)**
```bash
npm run build
```

---

## Estrutura do projeto

```
lista-de-compras/
│
├── public/
│   └── favicon.svg
│
├── src/
│   ├── interface/
│   │   └── ShoppingItem.ts -------- tipagem do item da lista
│   │
│   ├── App.tsx -------------------- componente principal com toda a logica
│   ├── App.css -------------------- estilos da aplicacao
│   ├── index.css ------------------ reset e estilos globais
│   └── main.tsx ------------------- ponto de entrada do React
│
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Funcionalidades

```
┌─────────────────────────────────────────────────────┐
│                  LISTA DE COMPRAS                    │
│                                                     │
│  ┌──────────────┐ ┌──────────┐ ┌──────────────┐    │
│  │ Nome produto  │ │ Quantidade│ │  Adicionar   │    │
│  └──────────────┘ └──────────┘ └──────────────┘    │
│                                                     │
│  ┌─────────────────────────────────────────────┐    │
│  │  Arroz                Qtd: 2     [Remover]  │    │
│  └─────────────────────────────────────────────┘    │
│  ┌─────────────────────────────────────────────┐    │
│  │  Feijao               Qtd: 3     [Remover]  │    │
│  └─────────────────────────────────────────────┘    │
│  ┌─────────────────────────────────────────────┐    │
│  │  Leite                Qtd: 1     [Remover]  │    │
│  └─────────────────────────────────────────────┘    │
│                                                     │
└─────────────────────────────────────────────────────┘
```

| Funcionalidade | Descricao |
|:---|:---|
| Adicionar item | Digita o nome e a quantidade, clica em "Adicionar" |
| Remover item | Cada item tem seu proprio botao "Remover" |
| Validacao | Nao permite campos vazios nem quantidade menor que 1 |
| Limpar campos | Apos adicionar, os campos voltam a ficar vazios |
| Atualizacao automatica | A lista atualiza na hora, sem recarregar a pagina |
| Suporte a Enter | Pode pressionar Enter para adicionar sem clicar no botao |

---

## Conceitos de React

```
useState ──────────── gerencia o estado da lista e dos inputs
onChange ──────────── captura o que o usuario digita nos campos
onClick ───────────── aciona os botoes de adicionar e remover
.map() ────────────── renderiza a lista dinamicamente no JSX
.filter() ─────────── remove itens atualizando o estado
key ────────────────── identifica cada elemento da lista pro React
```

---

## Estilizacao

| Propriedade | Detalhe |
|:---|:---|
| Layout | Centralizado, largura maxima de 600px |
| Botao adicionar | Azul `#4361ee` |
| Botao remover | Vermelho `#e63946` |
| Itens da lista | Fundo claro, borda, border-radius, espacamento |
| Responsividade | Media query `@media (max-width: 600px)` |
| Libs externas | Nenhuma — CSS puro |

```
Desktop                          Mobile (< 600px)
┌────────────────────────┐       ┌──────────────────┐
│ [input] [qtd] [add]   │       │ [input         ]  │
│                        │       │ [quantidade     ]  │
│ ┌────────────────────┐ │       │ [  Adicionar    ]  │
│ │ Item    Qtd [Rem]  │ │       │                    │
│ └────────────────────┘ │       │ ┌────────────────┐ │
│ ┌────────────────────┐ │       │ │ Item    Qtd    │ │
│ │ Item    Qtd [Rem]  │ │       │ │       [Rem]    │ │
│ └────────────────────┘ │       │ └────────────────┘ │
└────────────────────────┘       └──────────────────┘
```

---

<div align="center">

Feito para a disciplina de **Programacao Front-End**

</div>
