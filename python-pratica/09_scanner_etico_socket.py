"""
====================================================================
AULA 3.9 (BÔNUS REDES & SEGURANÇA) — SOCKET E PORTAS TCP EM PYTHON
====================================================================
AVISO ÉTICO IMPORTANTE:
  Testes de porta só devem ser feitos na SUA própria máquina
  (127.0.0.1 / localhost) ou em ambientes autorizados de treino
  (como TryHackMe). Nunca escaneie servidores sem permissão!

O que você vai praticar aqui (zero biblioteca externa!):
  1) Traduzir um domínio em IP usando DNS via socket.gethostbyname()
  2) Criar um checador de portas TCP em 127.0.0.1 usando socket

Rode no terminal do VS Code:
    python python-pratica/09_scanner_etico_socket.py
====================================================================
"""

import socket

# ------------------------------------------------------------------
# EXERCÍCIO 1: Consultando DNS na mão com Python
# Peça um domínio ao usuário (ex: google.com ou github.com)
# e use socket.gethostbyname(dominio) para descobrir o IP.
# Dica: use try/except socket.gaierror para tratar se o domínio
# não existir ou se o DNS falhar!
# ------------------------------------------------------------------
print("--- Exercício 1: Tradutor DNS ---")
# SEU CÓDIGO AQUI


# ------------------------------------------------------------------
# EXERCÍCIO 2: Checador de portas locais (127.0.0.1)
# Dada a lista de portas mais famosas de TI e Cibersegurança:
portas_famosas = {
    21: "FTP",
    22: "SSH",
    53: "DNS",
    80: "HTTP",
    443: "HTTPS",
    3306: "MySQL",
    3389: "RDP (Área de Trabalho Remota)",
    8000: "Servidor Dev Local",
}
# Crie uma função testar_porta(alvo, porta) que:
#   - cria um socket TCP: s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
#   - define timeout curto: s.settimeout(0.5)
#   - usa resultado = s.connect_ex((alvo, porta))
#   - fecha o socket: s.close()
#   - retorna True se resultado == 0 (porta ABERTA), senão False.
#
# Depois, percorra `portas_famosas.items()` testando o alvo "127.0.0.1"
# e imprima quais portas estão ABERTAS ou FECHADAS na sua máquina!
# ------------------------------------------------------------------
print("\n--- Exercício 2: Checador de Portas em 127.0.0.1 ---")
# SEU CÓDIGO AQUI
