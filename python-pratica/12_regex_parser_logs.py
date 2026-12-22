"""
====================================================================
PARTE 2 — PRÁTICA 12: PARSER DE LOGS WEB COM REGEX (módulo re)
====================================================================
Cenário real de Analista SOC:
  O arquivo "web_access.log" contém tráfego real misturado com:
    - varreduras de scanner (/.env, /admin, /wp-login.php)
    - tentativas de SQL Injection (' OR '1'='1, UNION SELECT)

Rode no terminal do VS Code:
    python python-pratica/12_regex_parser_logs.py
====================================================================
"""

import re
from pathlib import Path

CAMINHO_WEB = Path(__file__).parent / "web_access.log"

# Regex pronta para capturar endereços IPv4 (ex: 185.220.101.4)
PADRAO_IP = r"\b\d{1,3}(?:\.\d{1,3}){3}\b"

# ------------------------------------------------------------------
# EXERCÍCIO 1: Extrair todos os IPs únicos do `web_access.log`
# Use re.search(PADRAO_IP, linha) e guarde os IPs em um set()
# para não repetir. Mostre quantos IPs únicos acessaram o servidor.
# ------------------------------------------------------------------
print("--- Exercício 1: IPs únicos ---")
# SEU CÓDIGO AQUI


# ------------------------------------------------------------------
# EXERCÍCIO 2: Detectar ataques web por assinatura
# Percorra cada linha do log e marque como SUSPEITA se contiver:
#   - "UNION SELECT", "'1'='1", "/.env", "/wp-login.php", "/backup.zip"
# Conte quantas requisições suspeitas cada IP fez e exiba o alerta!
# ------------------------------------------------------------------
print("\n--- Exercício 2: Detector de Ataques Web ---")
# SEU CÓDIGO AQUI
