# 🗺️ Guia de Estudos — Férias TI (Redes, SQL e Python)

> 🚀 **Acesse a plataforma interativa online:** **[https://fviniciussilva.github.io/guia-ferias-ti/](https://fviniciussilva.github.io/guia-ferias-ti/)**

Plataforma de estudos **tudo em uma página** + pasta de exercícios práticos em Python para estudar **30 minutos por dia** durante as férias, sem pular etapa e sem depender de IA escrevendo código por você.

## 🎯 O que tem neste repositório (v3.0 — Plano Completo Dezembro → Fevereiro)

1. **Plataforma Interativa ([`index.html`](./index.html) + [`assets/style.css`](./assets/style.css) + [`assets/app.js`](./assets/app.js)):**
   - **🏆 Sistema de XP & Patentes (Nível 1 a 8):** evolua de *Recruta de TI* até *Pronto pro Mercado TI & Cyber* com progresso salvo automaticamente no navegador (`localStorage`).
   - **🗺️ Mapa Guiado de 60 Dias (Dezembro → Fevereiro)** com filtro por fase (Parte 1 / Parte 2 / Parte 3) + **Timer de 30:00**.
   - **Parte 1 · Dezembro (Base Real):** Redes N1 (Diagrama Vivo + Mini-Jogo Plantão N1 + Terminal CMD), SQL + SOC (12 desafios) e Python Zero (scripts `01_` a `09_`).
   - **Parte 2 · Janeiro (Linux, Web, AD & Python 2):** **Terminal Integrado Linux/SOC com pipes reais** (`ls`, `cd`, `cat`, `grep`, `head`, `tail`, `wc -l`, `sort`, `uniq`, `find`, `chmod`, `ps aux`, `ss -tulnp`, `ip a`, `curl -I`), HTTP/OWASP, Active Directory e scripts `10_` a `13_`.
   - **Parte 3 · Fevereiro (SOC & Casos Reais):** Ciclo de Resposta a Incidentes, **5 Casos Reais de Plantão** investigados no terminal integrado, Capstone `14_mini_siem_triage.py`, Simulado de Entrevista (STAR) e Checklist de Carreira.
2. **[`python-pratica/`](./python-pratica/)** — 14 scripts `.py` (`01_` até `14_`) + logs reais de treino (`acessos.log` e `web_access.log`) para resolver na mão no **VS Code**.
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
