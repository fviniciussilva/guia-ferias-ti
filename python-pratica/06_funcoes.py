"""
====================================================================
AULA 3.6 — FUNÇÕES SIMPLES (def, parâmetros e return)
====================================================================
Rode no terminal do VS Code:
    python python-pratica/06_funcoes.py
====================================================================
"""

# ------------------------------------------------------------------
# EXERCÍCIO 1: Detector de IP APIPA
# Crie uma função eh_ip_apipa(ip) que receba uma string de IP
# e RETORNE True se começar com "169.254.", ou False caso contrário.
# Teste a função com pelo menos 3 IPs diferentes e imprima o resultado.
# ------------------------------------------------------------------
print("--- Exercício 1 ---")
# SEU CÓDIGO AQUI


# ------------------------------------------------------------------
# EXERCÍCIO 2: Filtrar chamados abertos
# Crie uma função filtrar_abertos(lista_chamados) que receba uma
# lista de dicionários e RETORNE uma nova lista contendo apenas
# os chamados com status == "Aberto".
# ------------------------------------------------------------------
chamados_teste = [
    {"id": 1, "cliente": "Ana", "status": "Aberto"},
    {"id": 2, "cliente": "Bruno", "status": "Fechado"},
    {"id": 3, "cliente": "Carla", "status": "Aberto"},
]
print("\n--- Exercício 2 ---")
# SEU CÓDIGO AQUI


# ------------------------------------------------------------------
# EXERCÍCIO 3: Resumo em dicionário
# Crie uma função gerar_resumo(lista_chamados) que RETORNE um dicionário:
#   {"total": X, "abertos": Y, "fechados": Z}
# Chame a função passando chamados_teste e imprima o retorno.
# ------------------------------------------------------------------
print("\n--- Exercício 3 ---")
# SEU CÓDIGO AQUI
