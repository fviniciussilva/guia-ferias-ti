"""
====================================================================
AULA 3.3 — LAÇOS DE REPETIÇÃO (for, range e while)
====================================================================
Rode no terminal do VS Code:
    python python-pratica/03_loops.py
====================================================================
"""

# ------------------------------------------------------------------
# EXERCÍCIO 1: Tabuada completa
# Peça um número inteiro ao usuário e imprima a tabuada dele de 1 a 10
# usando FOR e range(1, 11).
# Exemplo: 7 x 1 = 7
# ------------------------------------------------------------------
"""
print("--- Exercício 1 ---")
# SEU CÓDIGO AQUI
base = int(input("Digite um número Inteiro: "))
for num in range(1,11):
    valor= base * num 
    print(f"{base} x {num} = {valor}")    
    
    
"""

# ------------------------------------------------------------------
# EXERCÍCIO 2: Contador de pares e ímpares
# Peça um número inteiro positivo N.
# Percorra de 1 até N (inclusive) com FOR e conte:
#   - quantos números são pares
#   - quantos são ímpares
#   - qual é a soma total de todos os números de 1 até N
# Dica: resto da divisão -> numero % 2 == 0
# ------------------------------------------------------------------
"""print("\n--- Exercício 2 ---")
# SEU CÓDIGO AQUI
num = int(input("digite um numero inteiro: "))
pares = 0
impares = 0
soma = 0
for i in range(1, num + 1):
    if i % 2 == 0:
        pares += 1
    else:
        impares += 1
    soma += i
print(f"Pares: {pares}")
print(f"Ímpares: {impares}")
print(f"Soma total: {soma}")
"""
# ------------------------------------------------------------------
# EXERCÍCIO 3: Sistema de login com 3 tentativas (while + break)
# Defina senha_correta = "suporte123"
# Dê ao usuário até 3 tentativas usando WHILE.
# - Se acertar: mostre "Acesso liberado!" e saia do loop com break.
# - Se errar: avise quantas tentativas ainda restam.
# - Se esgotar as 3 tentativas: mostre "Conta bloqueada!".
# ------------------------------------------------------------------
print("\n--- Exercício 3 ---")
# SEU CÓDIGO AQUI
senha_correta = "suporte123"
tentativas = 3

while tentativas > 0:
    senha = input("Digite a senha: ")

    if senha == senha_correta:
        print("Acesso liberado!")
        break
    else:
        tentativas -= 1
        print(f"Senha incorreta! Tentativas restantes: {tentativas}")

if senha != senha_correta:
    print("Conta bloqueada!")