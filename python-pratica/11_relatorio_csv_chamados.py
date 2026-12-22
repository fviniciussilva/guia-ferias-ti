"""
====================================================================
PARTE 2 — PRÁTICA 11: RELATÓRIOS CSV DE CHAMADOS (módulo csv)
====================================================================
No dia a dia de Suporte N1, Infra e Dados, você vive lidando com
planilhas .csv exportadas do sistema de chamados ou do SIEM.

Rode no terminal do VS Code:
    python python-pratica/11_relatorio_csv_chamados.py
====================================================================
"""

import csv
from pathlib import Path

PASTA = Path(__file__).parent
ARQUIVO_CSV = PASTA / "chamados_janeiro.csv"

chamados = [
    {"id": 201, "cliente": "Ana Paula", "categoria": "DNS", "prioridade": "Alta", "tempo_min": 45, "status": "Fechado"},
    {"id": 202, "cliente": "Bruno Souza", "categoria": "DHCP", "prioridade": "Alta", "tempo_min": 60, "status": "Aberto"},
    {"id": 203, "cliente": "Carla Lima", "categoria": "VPN", "prioridade": "Media", "tempo_min": 25, "status": "Fechado"},
    {"id": 204, "cliente": "Diego Alves", "categoria": "Hardware", "prioridade": "Baixa", "tempo_min": 15, "status": "Fechado"},
    {"id": 205, "cliente": "Eduarda Rocha", "categoria": "Phishing", "prioridade": "Alta", "tempo_min": 80, "status": "Aberto"},
]

# ------------------------------------------------------------------
# EXERCÍCIO 1: Salvar a lista `chamados` em `chamados_janeiro.csv`
# Dica: use csv.DictWriter(arquivo, fieldnames=[...])
#       chame writer.writeheader() e writer.writerows(chamados)
# ------------------------------------------------------------------
print("--- Exercício 1: Gerando CSV ---")
# SEU CÓDIGO AQUI


# ------------------------------------------------------------------
# EXERCÍCIO 2: Ler `chamados_janeiro.csv` de volta com csv.DictReader
# Calcule e imprima:
#   - Quantos chamados estão com status == "Aberto"
#   - Qual é o tempo médio (em minutos) de atendimento
#   - Quais clientes têm chamado com prioridade == "Alta"
# ------------------------------------------------------------------
print("\n--- Exercício 2: Lendo e resumindo CSV ---")
# SEU CÓDIGO AQUI
