# 🗺️ Guia de Estudos — Férias TI (Redes, SQL e Python)

> 🚀 **Acesse a plataforma interativa online:** **[https://fviniciussilva.github.io/guia-ferias-ti/](https://fviniciussilva.github.io/guia-ferias-ti/)**

Plataforma de estudos **tudo em uma página** + pasta de exercícios práticos em Python para estudar **30 minutos por dia** durante as férias, sem pular etapa e sem depender de IA escrevendo código por você.

## 🎯 O que tem neste repositório (v2.0 — Suporte N1 → Cibersegurança & Python)

1. **Plataforma Interativa ([`index.html`](./index.html) + [`assets/style.css`](./assets/style.css) + [`assets/app.js`](./assets/app.js)):**
   - **🏆 Sistema de XP, Patentes & Confete:** evolua de *Recruta de TI* até *Operador SOC Jr / Dev Python* com progresso salvo no navegador (`localStorage`) e backup JSON.
   - **🗺️ Mapa Guiado de 24 Dias (30 min/dia)** + **Timer de 30:00** embutido no topo.
   - **🌐 Módulo 1 — Redes N1 & Visão Cibersegurança:** **Diagrama Vivo em SVG** (quebre DHCP, Gateway, WAN ou DNS ao vivo e veja onde o pacote trava!), **Mini-Jogo Plantão N1** (8 chamados modo arcade), **Simulador de Terminal CMD** e Quiz de Entrevista N1.
   - **🗄️ Módulo 2 — SQL na Mão + Missões SOC:** Laboratório SQL real no navegador com **12 desafios corrigidos automaticamente**, incluindo 2 missões SOC investigando a tabela `logs_acesso` para caçar um ataque de força bruta!
   - **🐍 Módulo 3 — Python do Zero até Scripts de Segurança:** 9 aulas práticas (até Funções, Mini HelpDesk, **Analisador de Logs `.log`** e **Checador Ético de Portas com `socket`**).
   - **🎯 Simulado Geral (12 questões)** + **📋 Cola Rápida (Redes, Portas TCP, SQL e Git)**.
2. **[`python-pratica/`](./python-pratica/)** — 9 arquivos `.py` (`01_` até `09_`) + `acessos.log` para praticar escrevendo na mão no **VS Code**.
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

## 🔄 Como salvar seu progresso dos exercícios no GitHub

O repositório já está conectado e publicado via GitHub Pages. Sempre que resolver exercícios em `python-pratica/` no VS Code, salve suas alterações com:

```powershell
git add .
git commit -m "Dia 10: conclui exercicios de variaveis em Python"
git push
```
