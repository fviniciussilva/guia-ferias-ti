"""
====================================================================
AULA 3.5 — DICIONÁRIOS E LISTA DE DICIONÁRIOS
====================================================================
Rode no terminal do VS Code:
    python python-pratica/05_dicionarios.py
====================================================================
"""

# ------------------------------------------------------------------
# EXERCÍCIO 1: Ficha de Equipamento de TI
# Crie um dicionário representando um computador com as chaves:
#   "patrimonio", "usuario", "ip", "status"
# Depois:
#   1) Imprima o usuário e o IP usando f-string.
#   2) Atualize o "status" para "Em manutenção".
#   3) Adicione uma nova chave "setor" com o valor "Financeiro".
#   4) Imprima o dicionário completo.
# ------------------------------------------------------------------
print("--- Exercício 1 ---")
# SEU CÓDIGO AQUI


# ------------------------------------------------------------------
# EXERCÍCIO 2: Analisando uma lista de chamados (igual a tabela SQL!)
chamados = [
    {"id": 101, "cliente": "Ana", "prioridade": "Alta", "status": "Aberto", "tempo": 45},
    {"id": 102, "cliente": "Bruno", "prioridade": "Baixa", "status": "Fechado", "tempo": 15},
    {"id": 103, "cliente": "Carla", "prioridade": "Alta", "status": "Aberto", "tempo": 90},
    {"id": 104, "cliente": "Diego", "prioridade": "Media", "status": "Aberto", "tempo": 30},
    {"id": 105, "cliente": "Eduarda", "prioridade": "Baixa", "status": "Fechado", "tempo": 10},
]
# Percorra a lista com FOR e:
#   1) Mostre o ID e o cliente de todos os chamados com status "Aberto".
#   2) Conte quantos estão abertos e quantos estão fechados.
#   3) Some o tempo total apenas dos chamados de prioridade "Alta".
# ------------------------------------------------------------------
print("\n--- Exercício 2 ---")
# SEU CÓDIGO AQUI


# ------------------------------------------------------------------
# EXERCÍCIO 3: Contador de frequência (cai MUITO em testes técnicos!)
erros = ["DNS", "DHCP", "DNS", "Cabo", "DNS", "Wi-Fi", "DHCP", "DNS"]
# Crie um dicionário vazio contagem = {}.
# Percorra a lista "erros" e conte quantas vezes cada tipo apareceu.
# Resultado esperado: {'DNS': 4, 'DHCP': 2, 'Cabo': 1, 'Wi-Fi': 1}
# ------------------------------------------------------------------
print("\n--- Exercício 3 ---")
# SEU CÓDIGO AQUI
