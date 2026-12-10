"""
====================================================================
AULA 3.8 (BÔNUS SOC) — ANÁLISE DE LOGS (.txt/.log) COM PYTHON
====================================================================
Cenário real de Analista SOC N1:
  O servidor registrou várias tentativas de login no arquivo
  "python-pratica/acessos.log". Cada linha segue o formato:
      DATA_HORA | IP | USUARIO | STATUS

  Sua missão é escrever um script em Python puro que leia esse
  arquivo, conte quantas falhas (LOGIN_FALHA) cada IP gerou e
  dispare um ALERTA para qualquer IP com 3 ou mais falhas!

Rode no terminal do VS Code:
    python python-pratica/08_analise_logs_soc.py
====================================================================
"""

from pathlib import Path

CAMINHO_LOG = Path(__file__).parent / "acessos.log"

# ------------------------------------------------------------------
# PASSO 1: Ler o arquivo e mostrar quantas linhas existem ao todo.
# Dica:
#   with open(CAMINHO_LOG, "r", encoding="utf-8") as arquivo:
#       for linha in arquivo:
#           ...
# ------------------------------------------------------------------

# ------------------------------------------------------------------
# PASSO 2: Separar cada linha com .strip().split(" | ")
# Você terá 4 pedaços: data_hora, ip, usuario, status
# Conte em um dicionário `falhas_por_ip = {}` apenas as linhas
# onde status == "LOGIN_FALHA".
# ------------------------------------------------------------------

# ------------------------------------------------------------------
# PASSO 3: Percorrer o dicionário `falhas_por_ip.items()`
# Se um IP tiver >= 3 falhas, imprima:
#   [ALERTA BRUTE FORCE] IP 185.220.101.4 teve 6 tentativas falhas!
#
# DESAFIO EXTRA:
#   Salve os IPs suspeitos dentro de um novo arquivo chamado
#   "ips_bloqueados.txt" (um IP por linha) usando open(..., "w").
# ------------------------------------------------------------------

# SEU CÓDIGO AQUI
print(f"Arquivo de log pronto em: {CAMINHO_LOG}")
