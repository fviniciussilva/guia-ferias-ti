"""
====================================================================
PARTE 2 — PRÁTICA 13: HASH SHA-256 E VERIFICAÇÃO DE INTEGRIDADE
====================================================================
Na Cibersegurança, nunca guardamos senhas em texto puro — e usamos
hashes SHA-256 para conferir se um arquivo baixado foi adulterado!

Rode no terminal do VS Code:
    python python-pratica/13_hash_e_senhas.py
====================================================================
"""

import hashlib
from pathlib import Path

# ------------------------------------------------------------------
# EXERCÍCIO 1: Gerar hash SHA-256 de um texto (ex: senha de teste)
# Use: hashlib.sha256(texto.encode("utf-8")).hexdigest()
# Teste duas strings quase iguais ("Suporte2027" e "suporte2027")
# e observe o "efeito avalanche" (hashes completamente diferentes!).
# ------------------------------------------------------------------
print("--- Exercício 1: SHA-256 de texto ---")
# SEU CÓDIGO AQUI


# ------------------------------------------------------------------
# EXERCÍCIO 2: Calcular SHA-256 de um arquivo real (`acessos.log`)
# Leia os bytes do arquivo com open(..., "rb") e gere o hash SHA-256.
# Em um SOC, isso serve para gerar o "IOC / Hash de evidência"!
# ------------------------------------------------------------------
CAMINHO_LOG = Path(__file__).parent / "acessos.log"
print("\n--- Exercício 2: Integridade de Arquivo ---")
# SEU CÓDIGO AQUI


# ------------------------------------------------------------------
# EXERCÍCIO 3: Avaliador simples de força de senha
# Crie avaliar_senha(senha) que verifica:
#   - tamanho >= 12
#   - tem letra maiúscula (any(c.isupper() for c in senha))
#   - tem número (any(c.isdigit() for c in senha))
#   - tem símbolo (any(c in "!@#$%^&*()-_=+" for c in senha))
# Retorne "FORTE" (4 critérios), "MEDIA" (2-3) ou "FRACA" (0-1).
# ------------------------------------------------------------------
print("\n--- Exercício 3: Força de Senha ---")
# SEU CÓDIGO AQUI
