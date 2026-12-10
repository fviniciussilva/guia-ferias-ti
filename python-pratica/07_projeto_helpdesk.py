"""
====================================================================
PROJETO FINAL DE FÉRIAS (DIAS 19 A 21) — MINI HELPDESK N1
====================================================================
Objetivo:
  Construir um sistema de chamados de Suporte N1 no terminal
  usando APENAS Python puro (variáveis, if/else, while, for,
  listas, dicionários e funções).

Roteiro sugerido:
  - Dia 19: implementar abrir_chamado() e listar_chamados() + menu
  - Dia 20: implementar buscar_por_cliente() e fechar_chamado()
  - Dia 21: implementar mostrar_estatisticas() e testar entradas inválidas

Rode no terminal do VS Code:
    python python-pratica/07_projeto_helpdesk.py
====================================================================
"""

chamados = [
    {
        "id": 1,
        "cliente": "Ana Paula",
        "categoria": "DNS",
        "descricao": "Pinga 8.8.8.8 mas não abre sites",
        "prioridade": "Alta",
        "status": "Aberto",
    },
    {
        "id": 2,
        "cliente": "Bruno Souza",
        "categoria": "DHCP",
        "descricao": "Computador pegou IP 169.254.x.x",
        "prioridade": "Alta",
        "status": "Fechado",
    },
]
proximo_id = 3


def abrir_chamado():
    """Pede os dados do chamado, cria um dicionário e adiciona na lista chamados."""
    global proximo_id
    # TODO (Dia 19):
    # 1. Peça cliente, categoria (ex: DNS, DHCP, Rede, Hardware), descricao e prioridade.
    # 2. Crie um dicionário com id=proximo_id e status="Aberto".
    # 3. Adicione na lista chamados e some +1 em proximo_id.
    # 4. Mostre uma mensagem confirmando a abertura.
    print("Função abrir_chamado ainda não implementada!")


def listar_chamados(apenas_abertos=False):
    """Exibe os chamados cadastrados (todos ou apenas os abertos)."""
    # TODO (Dia 19):
    # 1. Percorra a lista chamados com for.
    # 2. Se apenas_abertos for True, pule os que não estão com status == "Aberto".
    # 3. Imprima formatado: "#1 [Aberto] (Alta) Ana Paula - DNS: Pinga 8.8.8.8..."
    # 4. Se não encontrou nenhum, avise "Nenhum chamado encontrado."
    print("Função listar_chamados ainda não implementada!")


def buscar_por_cliente():
    """Busca chamados cujo nome do cliente contenha o texto digitado."""
    # TODO (Dia 20):
    # 1. Peça o termo de busca e transforme para .strip().lower().
    # 2. Percorra chamados e verifique se termo in ch["cliente"].lower().
    # 3. Mostre os encontrados ou avise caso não ache nenhum.
    print("Função buscar_por_cliente ainda não implementada!")


def fechar_chamado():
    """Altera o status de um chamado de 'Aberto' para 'Fechado' pelo ID."""
    # TODO (Dia 20):
    # 1. Peça o ID do chamado (dica: use .isdigit() ou try/except para não quebrar se digitar texto).
    # 2. Procure o chamado na lista pelo ID.
    # 3. Se achar, mude status para "Fechado" e confirme. Se não achar, avise.
    print("Função fechar_chamado ainda não implementada!")


def mostrar_estatisticas():
    """Mostra total, abertos, fechados e contagem por categoria."""
    # TODO (Dia 21):
    # 1. Conte total, abertos e fechados.
    # 2. Use um dicionário para contar quantos chamados existem em cada categoria.
    # 3. Imprima o relatório bonito no terminal.
    print("Função mostrar_estatisticas ainda não implementada!")


def main():
    while True:
        print("\n========== MINI HELPDESK N1 ==========")
        print("1 - Abrir novo chamado")
        print("2 - Listar TODOS os chamados")
        print("3 - Listar apenas chamados ABERTOS")
        print("4 - Buscar chamados por cliente")
        print("5 - Fechar chamado por ID")
        print("6 - Ver estatísticas")
        print("0 - Sair")

        opcao = input("Escolha uma opção: ").strip()

        if opcao == "1":
            abrir_chamado()
        elif opcao == "2":
            listar_chamados(apenas_abertos=False)
        elif opcao == "3":
            listar_chamados(apenas_abertos=True)
        elif opcao == "4":
            buscar_por_cliente()
        elif opcao == "5":
            fechar_chamado()
        elif opcao == "6":
            mostrar_estatisticas()
        elif opcao == "0":
            print("Encerrando Mini HelpDesk. Bons estudos!")
            break
        else:
            print("Opção inválida! Tente novamente.")


if __name__ == "__main__":
    main()
