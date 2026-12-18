"""
====================================================================
AULA 3.2 — CONDICIONAIS (if, elif, else e and/or/not)
====================================================================
Rode no terminal do VS Code:
    python python-pratica/02_condicionais.py
====================================================================
"""

# ------------------------------------------------------------------
# EXERCÍCIO 1: Situação na disciplina da faculdade
# Peça uma nota de 0 a 10 (float).
# - Se nota >= 7.0 -> "Aprovado"
# - Se nota >= 5.0 e < 7.0 -> "Recuperação"
# - Senão -> "Reprovado"
# Extra: se a nota for menor que 0 ou maior que 10, avise "Nota inválida".
# ------------------------------------------------------------------
print("--- Exercício 1 ---")
# SEU CÓDIGO AQUI
nota = float(input('digite sua nota de 0 a 10: '))
if nota < 0 or nota > 10:
    print("Nota invalida")
elif nota >= 7.0:
    print("Aprovado")
elif nota >= 5.0:
    print("Recuperacao")
else:
    print("Reprovado")


# ------------------------------------------------------------------
# EXERCÍCIO 2: Triagem automática de chamado de Rede (Suporte N1)
# Faça 3 perguntas de sim/nao ('s' ou 'n') ao usuário:
#   1) "Consegue pingar o Gateway 192.168.1.1? (s/n): "
#   2) "Consegue pingar 8.8.8.8? (s/n): "
#   3) "Consegue pingar google.com? (s/n): "
# Regras de diagnóstico:
#   - Se NÃO pinga o Gateway -> "Problema na rede local (cabo, Wi-Fi, DHCP ou roteador)."
#   - Senão, se NÃO pinga 8.8.8.8 -> "Problema no link externo da operadora (WAN)."
#   - Senão, se NÃO pinga google.com -> "Problema de DNS!"
#   - Senão -> "Conexão de rede está funcionando normalmente."
# ------------------------------------------------------------------
print("\n--- Exercício 2 ---")
# SEU CÓDIGO AQUI
gw = input("Consegue pingar o Gateway 192.168.1.1? (s/n): ")
dns = input("COnsegue pingar 8.8.8.8? responde (s/n): ")
gl = input("Consegue pingar google.com? (s/n): ")
if gw == "n":
    print("Problema na rede local (cabo, Wi-Fi, DHCP ou roteador).")
elif dns == "n":
    print("Problema no link externo da operadora (WAN).")    
elif gl == "n":
    print("Problema de DNS!")
else: 
    print ("Conexão de rede está funcionando normalmente.")   
print ("OBRIGADO POR UTILIZAR MEU PRIMEIRO SISTEMA")    

# ------------------------------------------------------------------
# EXERCÍCIO 3: Validador simples de senha
# Peça uma senha ao usuário.
# Ela só é válida se:
#   - tiver pelo menos 8 caracteres (use len(senha) >= 8)
#   - E NÃO tiver espaços em branco (" " not in senha)
# Mostre "Senha válida!" ou explique o motivo de estar inválida.
# ------------------------------------------------------------------

print("\n--- Exercício 3 ---")
# SEU CÓDIGO AQUI
senha = input("crie a sua senha: ")
if len(senha) >=8 and " " not in senha:
    print("senha valida")
else:
    print("Sua senha deve ter pelo meno 8 caracteres e NÂO pode ter espaço em branco.")        

