"""
====================================================================
AULA 3.1 — VARIÁVEIS, TIPOS, INPUT() E F-STRINGS
====================================================================
Regras:
  - Escreva o código na mão, sem pedir para IA resolver por você.
  - Rode este arquivo no terminal do VS Code:
      python python-pratica/01_variaveis_e_input.py
  - Dica: comente os exercícios já prontos ou faça um de cada vez.
====================================================================
"""


# ------------------------------------------------------------------
# EXERCÍCIO 1: Tempo médio de atendimento
# Peça ao usuário o tempo (em minutos) de 3 chamados de suporte.
# Calcule e mostre a média com 2 casas decimais usando f-string.
# Exemplo de saída: "Tempo médio de atendimento: 28.33 minutos"
# ------------------------------------------------------------------
#print("--- Exercício 1 ---")
# SEU CÓDIGO AQUI
chamado1 = float(input("digite os minutos de 3 chamados! chamado1: "))
chamado2= float(input("chamado2: "))
chamado3= float(input('chamado3: '))
minutos_atendimento = (chamado1 + chamado2 + chamado3)
resultado = (minutos_atendimento / 3)
print(f'tempo médio de atendimento: {resultado:.2f}') 

# ------------------------------------------------------------------
# EXERCÍCIO 2: Horas de estudo nas férias
# Peça quantos dias a pessoa pretende estudar nas férias (int)
# e quantos minutos por dia (int).
# Mostre o total de minutos E o total de horas (minutos / 60).
# ------------------------------------------------------------------

print("\n--- Exercício 2 ---")
# SEU CÓDIGO AQUI
print('HORAS DE ESTUDO NAS FÉRIAS')
dias = int(input("quantos dias pretende estudar nas férias: "))
minutos_dia = int(input("e quantos minutos por dia? "))
total = (dias * minutos_dia)/ 60
print(f'total de: {total}')

# ------------------------------------------------------------------
# EXERCÍCIO 3: Abertura de chamado
# Peça: nome do cliente, setor e descrição do problema.
# Imprima um resumo formatado assim:
#   [NOVO CHAMADO] Cliente: Ana | Setor: Financeiro | Problema: Sem DNS
# ------------------------------------------------------------------

print("\n--- Exercício 3 ---")
# SEU CÓDIGO AQUI
nome = input("digite seu nome: ")
setor = input('Qual Setor : ')
problema = input("qual a ocorrência: ")
print(f'[NOVO CHAMADO] Cliente: {nome}| Setor: {setor} | Problema: {problema}')
