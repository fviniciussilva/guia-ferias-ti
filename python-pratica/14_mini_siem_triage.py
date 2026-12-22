"""
====================================================================
PARTE 3 (CAPSTONE DE FEVEREIRO) — PRÁTICA 14: MINI-SIEM TRIAGE CLI
====================================================================
Seu projeto final de portfólio para o LinkedIn e GitHub!
Ele junta TUDO das Fases 1, 2 e 3:
  - Leitura de múltiplos logs reais (`acessos.log` e `web_access.log`)
  - Regex (`re`), Dicionários, Funções e Listas
  - Hash SHA-256 (`hashlib`) para registrar evidências
  - Exportação de relatório final em TXT/CSV (`csv`)

Rode no terminal do VS Code:
    python python-pratica/14_mini_siem_triage.py
====================================================================
"""

import csv
import hashlib
import re
from pathlib import Path

PASTA = Path(__file__).parent
LOG_ACESSOS = PASTA / "acessos.log"
LOG_WEB = PASTA / "web_access.log"
RELATORIO_SAIDA = PASTA / "relatorio_incidentes.csv"


def calcular_sha256_arquivo(caminho):
    """Retorna o hash SHA-256 hexadecimal do arquivo de evidência."""
    # TODO: abrir em modo "rb" e retornar hashlib.sha256(...).hexdigest()
    pass


def analisar_brute_force(caminho_log):
    """Retorna lista de alertas (dicts) para IPs com >= 3 LOGIN_FALHA."""
    # TODO: ler acessos.log, contar LOGIN_FALHA por IP e retornar lista de dicts:
    # {"origem": "acessos.log", "ip": ip, "tipo": "BRUTE_FORCE", "severidade": "ALTA", "evidencia": f"{qtd} falhas"}
    return []


def analisar_ataques_web(caminho_log):
    """Retorna lista de alertas (dicts) para SQLi e varredura de arquivos sensíveis."""
    # TODO: usar re para pegar o IP e procurar assinaturas como "UNION SELECT",
    # "'1'='1", "/.env", "/wp-login.php", "/backup.zip".
    # Classificar SQLi como severidade "CRITICA" e scan como "MEDIA".
    return []


def exportar_relatorio_csv(alertas, caminho_saida):
    """Salva todos os alertas consolidados em relatorio_incidentes.csv."""
    # TODO: usar csv.DictWriter com colunas: origem, ip, tipo, severidade, evidencia
    pass


def main():
    print("==========================================")
    print("   MINI-SIEM TRIAGE CLI — FEVEREIRO 2027  ")
    print("==========================================")

    alertas = []
    alertas.extend(analisar_brute_force(LOG_ACESSOS))
    alertas.extend(analisar_ataques_web(LOG_WEB))

    print(f"\nTotal de alertas detectados: {len(alertas)}")
    for a in alertas:
        print(f"[{a['severidade']}] {a['tipo']} | IP: {a['ip']} | {a['evidencia']}")

    if alertas:
        exportar_relatorio_csv(alertas, RELATORIO_SAIDA)
        print(f"\nRelatório salvo em: {RELATORIO_SAIDA.name}")

    print("\nHashes SHA-256 das evidências:")
    print(f"  acessos.log    -> {calcular_sha256_arquivo(LOG_ACESSOS)}")
    print(f"  web_access.log -> {calcular_sha256_arquivo(LOG_WEB)}")


if __name__ == "__main__":
    main()
