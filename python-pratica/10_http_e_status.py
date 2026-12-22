"""
====================================================================
PARTE 2 — PRÁTICA 10: HTTP, STATUS CODES E CHECK DE DISPONIBILIDADE
====================================================================
Objetivo:
  Aprender como o Python conversa com sites e APIs usando APENAS
  a biblioteca nativa `urllib.request` (zero instalação externa).

Rode no terminal do VS Code:
    python python-pratica/10_http_e_status.py
====================================================================
"""

import urllib.request
import urllib.error

urls_para_checar = [
    "https://example.com",
    "https://httpbin.org/status/200",
    "https://httpbin.org/status/404",
    "https://httpbin.org/status/500",
]

# ------------------------------------------------------------------
# EXERCÍCIO 1: Monitor simples de sites (Suporte N1 / Infra)
# Crie uma função checar_site(url) que:
#   - faça urllib.request.urlopen(url, timeout=5)
#   - capture o status HTTP (resp.status) e retorne (status, "ONLINE")
#   - trate urllib.error.HTTPError as e -> retorne (e.code, "ERRO HTTP")
#   - trate urllib.error.URLError -> retorne (0, "FORA DO AR / DNS")
# Depois percorra `urls_para_checar` e imprima o status de cada URL.
# ------------------------------------------------------------------
print("--- Exercício 1: Checador de Status HTTP ---")
# SEU CÓDIGO AQUI


# ------------------------------------------------------------------
# EXERCÍCIO 2: Inspecionar cabeçalhos (Headers) de segurança
# Faça uma requisição para "https://example.com" e mostre se os
# seguintes headers existem na resposta:
#   - Server
#   - Content-Type
#   - Strict-Transport-Security (HSTS)
#   - X-Frame-Options
# ------------------------------------------------------------------
print("\n--- Exercício 2: Headers HTTP ---")
# SEU CÓDIGO AQUI
