# 🗺️ Guia de Estudos — Férias TI (Redes, SQL e Python)

Plataforma de estudos **tudo em uma página** + pasta de exercícios práticos em Python para estudar **30 minutos por dia** durante as férias, sem pular etapa e sem depender de IA escrevendo código por você.

## 🎯 O que tem neste repositório

1. **[`index.html`](./index.html)** — Plataforma interativa 100% offline (basta abrir no navegador com duplo clique!):
   - **Cronograma guiado de 21 dias** com checklist salvo automaticamente no navegador (`localStorage`) e botão de backup em JSON.
   - **Timer de 30 minutos** embutido no topo da página.
   - **Módulo 1 — Redes Básicas para Suporte N1 (Dias 1 a 3):** IP, Máscara, Gateway, DNS, DHCP (APIPA `169.254.x.x`), Cabo vs Wi-Fi, **Simulador de Terminal CMD** com 3 cenários reais (`ipconfig`, `ping`, `nslookup`) e Quiz de Entrevista N1.
   - **Módulo 2 — SQL Básico na Mão (Dias 4 a 9):** `SELECT`, `WHERE`, `ORDER BY`, `LIMIT`, `INNER JOIN`, `COUNT` e `GROUP BY`, com **Laboratório SQL interativo** e **10 desafios corrigidos automaticamente**.
   - **Módulo 3 — Lógica de Python do Zero (Dias 10 a 21):** Variáveis, `if/else`, `for`/`while`, listas, dicionários, funções e Mini-Projeto Final (HelpDesk N1 no terminal), com quizzes de teste de mesa.
   - **Simulado Geral (12 questões)** + **Cola Rápida** de Redes, SQL, Python e Git.
2. **[`python-pratica/`](./python-pratica/)** — Arquivos `.py` numerados (`01_` até `07_`) para abrir no **VS Code** e resolver escrevendo na mão.
3. **[`python-pratica/gabaritos/SO_ABRA_DEPOIS_DE_TENTAR.md`](./python-pratica/gabaritos/SO_ABRA_DEPOIS_DE_TENTAR.md)** — Soluções comentadas para conferência somente após tentar.

---

## 🚀 Como usar no dia a dia

1. Abra a pasta `guia-ferias-ti` no **VS Code**.
2. Dê duplo clique em **`index.html`** para abrir o curso no seu navegador (ou use a extensão *Live Server* no VS Code).
3. Inicie o timer de **30:00** no topo da página e siga o **Mapa de 21 Dias**.
4. Nos dias de Python, resolva os exercícios diretamente nos arquivos em `python-pratica/` rodando no terminal do VS Code:
   ```powershell
   python python-pratica/01_variaveis_e_input.py
   ```

---

## 🔒 Como subir este projeto como repositório PRIVADO no GitHub

Este diretório já está inicializado com Git (`main`). Você tem duas formas bem simples de deixar privado no seu GitHub:

### Opção 1 — Direto pelo VS Code (mais rápido)
1. Abra a pasta `guia-ferias-ti` no VS Code.
2. Clique no ícone de **Source Control** (Ctrl + Shift + G) na barra lateral esquerda.
3. Clique em **Publish Branch** / **Publish to GitHub**.
4. Escolha **`Publish to GitHub private repository`** (atenção para escolher **private**!).

### Opção 2 — Pelo terminal (criando no site do GitHub)
1. Acesse [github.com/new](https://github.com/new).
2. Dê o nome `guia-ferias-ti`, marque a opção **Private** e clique em **Create repository** (não precisa marcar README/.gitignore).
3. No terminal dentro desta pasta, rode os 2 comandos que o GitHub mostrar:
   ```powershell
   git remote add origin https://github.com/SEU_USUARIO/guia-ferias-ti.git
   git push -u origin main
   ```

### Salvar seu progresso no dia a dia
```powershell
git add .
git commit -m "Dia 10: conclui exercicios de variaveis em Python"
git push
```
