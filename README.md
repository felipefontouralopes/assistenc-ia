# Projeto ATR 
Configuração para rodar o projeto localmente.
Gerenciamento pelo [Quadro do Trello](https://trello.com/b/6I22CZfP/projeto-atr).

**Obs.:** Criado manual de configurações para que não seja feito
comit dos arquivos **node_modules** e **.db** para não 
enviar muitos arquivos para o gitHub

---

### Pré-requisitos
Precisa ter instalado:

* **Node-js** - V18 ou superior;
* **VSCode** - Ou outra de sua preferiencia.

---

### Passo a passo para rodar o projeto.

### 1.Clonar o Repositório
Baixe o projeto na maquina e entre na pasta raiz.

```bash
git clone https://github.com/edgarjunior08/projeto-assistencia
cd projeto-assistencia
```

### 2.Instalar dependências
Como a API está isolada dentro da pasta api, precisa instalar as dependencias
dentro dela. Quando rodar o comando, ele vai ler o **package.json** e instalar as
bibliotecas necessárias para funcionar o projeto.

```bash
cd api
npm install
```

### Inicialização da API (Servidor)
Para iniciar o projeto precisamos rodar um comando no terminal. 
Certifique-se que no terminal esteja no caminho da pasta raiz da
API.
```bash
npm start
```
O servidor vai iniciar usando o arquivo index.js


