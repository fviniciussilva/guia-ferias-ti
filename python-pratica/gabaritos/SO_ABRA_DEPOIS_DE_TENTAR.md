# ⚠️ Gabaritos Comentados — Só abra DEPOIS de tentar!

> **Regra:** Tente resolver no VS Code por pelo menos 10–15 minutos antes de olhar aqui. Errar, ler a mensagem de erro e corrigir é o que faz você aprender de verdade.

---

## 01 — Variáveis, Tipos, `input()` e `f-strings`

```python
# Exercício 1
t1 = float(input("Tempo do chamado 1 (min): "))
t2 = float(input("Tempo do chamado 2 (min): "))
t3 = float(input("Tempo do chamado 3 (min): "))
media = (t1 + t2 + t3) / 3
print(f"Tempo médio de atendimento: {media:.2f} minutos")

# Exercício 2
dias = int(input("Quantos dias de estudo nas férias? "))
minutos_dia = int(input("Quantos minutos por dia? "))
total_min = dias * minutos_dia
total_horas = total_min / 60
print(f"Total: {total_min} minutos ({total_horas:.1f} horas)")

# Exercício 3
cliente = input("Nome do cliente: ")
setor = input("Setor: ")
problema = input("Descrição do problema: ")
print(f"[NOVO CHAMADO] Cliente: {cliente} | Setor: {setor} | Problema: {problema}")
```

---

## 02 — Condicionais (`if`, `elif`, `else`)

```python
# Exercício 1
nota = float(input("Digite a nota (0 a 10): "))
if nota < 0 or nota > 10:
    print("Nota inválida")
elif nota >= 7.0:
    print("Aprovado")
elif nota >= 5.0:
    print("Recuperação")
else:
    print("Reprovado")

# Exercício 2
gw = input("Consegue pingar o Gateway 192.168.1.1? (s/n): ").strip().lower()
ip = input("Consegue pingar 8.8.8.8? (s/n): ").strip().lower()
dns = input("Consegue pingar google.com? (s/n): ").strip().lower()

if gw == "n":
    print("Problema na rede local (cabo, Wi-Fi, DHCP ou roteador).")
elif ip == "n":
    print("Problema no link externo da operadora (WAN).")
elif dns == "n":
    print("Problema de DNS!")
else:
    print("Conexão de rede está funcionando normalmente.")

# Exercício 3
senha = input("Crie uma senha: ")
if len(senha) >= 8 and " " not in senha:
    print("Senha válida!")
elif len(senha) < 8:
    print("Inválida: precisa ter pelo menos 8 caracteres.")
else:
    print("Inválida: não pode conter espaços.")
```

---

## 03 — Laços de Repetição (`for` e `while`)

```python
# Exercício 1
n = int(input("Tabuada de qual número? "))
for i in range(1, 11):
    print(f"{n} x {i} = {n * i}")

# Exercício 2
limite = int(input("Digite N: "))
pares = 0
impares = 0
soma = 0
for num in range(1, limite + 1):
    soma += num
    if num % 2 == 0:
        pares += 1
    else:
        impares += 1
print(f"Pares: {pares} | Ímpares: {impares} | Soma total: {soma}")

# Exercício 3
senha_correta = "suporte123"
tentativas = 3
while tentativas > 0:
    digitada = input("Senha: ")
    if digitada == senha_correta:
        print("Acesso liberado!")
        break
    tentativas -= 1
    if tentativas > 0:
        print(f"Senha incorreta! Restam {tentativas} tentativa(s).")
    else:
        print("Conta bloqueada!")
```

---

## 04 — Listas

```python
# Exercício 1
tarefas = []
for i in range(1, 6):
    t = input(f"Digite a tarefa {i}: ")
    tarefas.append(t)

for idx, tarefa in enumerate(tarefas, start=1):
    print(f"{idx}. {tarefa}")

# Exercício 2
tempos = [18, 45, 12, 75, 30, 52, 20]
maior = tempos[0]
menor = tempos[0]
soma = 0
for t in tempos:
    if t > maior:
        maior = t
    if t < menor:
        menor = t
    soma += t
media = soma / len(tempos)
print(f"Maior: {maior} | Menor: {menor} | Média: {media:.2f}")

# Exercício 3
ips = ["192.168.1.10", "8.8.8.8", "169.254.44.12", "192.168.1.25", "1.1.1.1", "169.254.88.19", "192.168.0.5"]
locais = []
apipa = []
for ip in ips:
    if ip.startswith("192.168."):
        locais.append(ip)
    elif ip.startswith("169.254."):
        apipa.append(ip)
print("Locais:", locais)
print("APIPA:", apipa)
```

---

## 05 — Dicionários

```python
# Exercício 1
pc = {"patrimonio": "PAT-0042", "usuario": "Lucas", "ip": "192.168.1.25", "status": "Ativo"}
print(f"Usuário: {pc['usuario']} | IP: {pc['ip']}")
pc["status"] = "Em manutenção"
pc["setor"] = "Financeiro"
print(pc)

# Exercício 2
abertos = 0
fechados = 0
tempo_alta = 0
for ch in chamados:
    if ch["status"] == "Aberto":
        print(f"#{ch['id']} - {ch['cliente']}")
        abertos += 1
    else:
        fechados += 1
    if ch["prioridade"] == "Alta":
        tempo_alta += ch["tempo"]
print(f"Abertos: {abertos} | Fechados: {fechados} | Tempo prioridade Alta: {tempo_alta} min")

# Exercício 3
erros = ["DNS", "DHCP", "DNS", "Cabo", "DNS", "Wi-Fi", "DHCP", "DNS"]
contagem = {}
for e in erros:
    if e in contagem:
        contagem[e] += 1
    else:
        contagem[e] = 1
print(contagem)
```

---

## 06 — Funções Simples

```python
# Exercício 1
def eh_ip_apipa(ip):
    return ip.startswith("169.254.")

print(eh_ip_apipa("169.254.10.2"))  # True
print(eh_ip_apipa("192.168.1.10"))  # False

# Exercício 2
def filtrar_abertos(lista_chamados):
    resultado = []
    for ch in lista_chamados:
        if ch["status"] == "Aberto":
            resultado.append(ch)
    return resultado

# Exercício 3
def gerar_resumo(lista_chamados):
    abertos = 0
    fechados = 0
    for ch in lista_chamados:
        if ch["status"] == "Aberto":
            abertos += 1
        else:
            fechados += 1
    return {"total": len(lista_chamados), "abertos": abertos, "fechados": fechados}
```

---

## 07 — Projeto Final: Mini HelpDesk N1 (Referência das Funções)

```python
def abrir_chamado():
    global proximo_id
    cliente = input("Cliente: ").strip()
    categoria = input("Categoria (DNS/DHCP/Rede/Hardware/Sistema): ").strip()
    descricao = input("Descrição do problema: ").strip()
    prioridade = input("Prioridade (Alta/Media/Baixa): ").strip()

    novo = {
        "id": proximo_id,
        "cliente": cliente,
        "categoria": categoria,
        "descricao": descricao,
        "prioridade": prioridade,
        "status": "Aberto",
    }
    chamados.append(novo)
    print(f"Chamado #{proximo_id} aberto com sucesso!")
    proximo_id += 1


def listar_chamados(apenas_abertos=False):
    encontrados = 0
    for ch in chamados:
        if apenas_abertos and ch["status"] != "Aberto":
            continue
        print(f"#{ch['id']} [{ch['status']}] ({ch['prioridade']}) {ch['cliente']} - {ch['categoria']}: {ch['descricao']}")
        encontrados += 1
    if encontrados == 0:
        print("Nenhum chamado encontrado.")


def buscar_por_cliente():
    termo = input("Digite parte do nome do cliente: ").strip().lower()
    achou = False
    for ch in chamados:
        if termo in ch["cliente"].lower():
            print(f"#{ch['id']} [{ch['status']}] {ch['cliente']} - {ch['descricao']}")
            achou = True
    if not achou:
        print("Nenhum chamado encontrado para esse cliente.")


def fechar_chamado():
    entrada = input("Digite o ID do chamado para fechar: ").strip()
    if not entrada.isdigit():
        print("ID inválido! Digite apenas números.")
        return
    alvo = int(entrada)
    for ch in chamados:
        if ch["id"] == alvo:
            ch["status"] = "Fechado"
            print(f"Chamado #{alvo} fechado com sucesso!")
            return
    print(f"Chamado #{alvo} não encontrado.")


def mostrar_estatisticas():
    abertos = 0
    fechados = 0
    por_categoria = {}
    for ch in chamados:
        if ch["status"] == "Aberto":
            abertos += 1
        else:
            fechados += 1
        cat = ch["categoria"]
        por_categoria[cat] = por_categoria.get(cat, 0) + 1

    print(f"\nTotal: {len(chamados)} | Abertos: {abertos} | Fechados: {fechados}")
    print("Por categoria:")
    for cat, qtd in por_categoria.items():
        print(f"  - {cat}: {qtd}")
```

---

## 08 (Bônus SOC) — Análise de Logs (`.log`)

```python
from pathlib import Path

CAMINHO_LOG = Path(__file__).parent / "acessos.log"
falhas_por_ip = {}
total_linhas = 0

with open(CAMINHO_LOG, "r", encoding="utf-8") as arquivo:
    for linha in arquivo:
        linha = linha.strip()
        if not linha:
            continue
        total_linhas += 1
        data_hora, ip, usuario, status = linha.split(" | ")
        if status == "LOGIN_FALHA":
            falhas_por_ip[ip] = falhas_por_ip.get(ip, 0) + 1

print(f"Total de eventos analisados: {total_linhas}")
suspeitos = []
for ip, qtd in falhas_por_ip.items():
    if qtd >= 3:
        print(f"[ALERTA BRUTE FORCE] IP {ip} teve {qtd} tentativas falhas!")
        suspeitos.append(ip)

# Extra: salvar IPs suspeitos em arquivo
saida = Path(__file__).parent / "ips_bloqueados.txt"
with open(saida, "w", encoding="utf-8") as f:
    for ip in suspeitos:
        f.write(ip + "\n")
```

---

## 09 (Bônus Segurança & Redes) — DNS + Checador de Portas com `socket`

```python
import socket

# Exercício 1
dominio = input("Digite um domínio (ex: google.com): ").strip()
try:
    ip = socket.gethostbyname(dominio)
    print(f"DNS resolvido: {dominio} -> {ip}")
except socket.gaierror:
    print(f"Não foi possível resolver o domínio '{dominio}'.")

# Exercício 2
def testar_porta(alvo, porta):
    s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    s.settimeout(0.5)
    resultado = s.connect_ex((alvo, porta))
    s.close()
    return resultado == 0

alvo = "127.0.0.1"
for porta, servico in portas_famosas.items():
    aberta = testar_porta(alvo, porta)
    estado = "ABERTA" if aberta else "fechada"
    print(f"Porta {porta:>4} ({servico}): {estado}")
```

---

## 10 (Parte 2) — HTTP, Status Codes & Headers

```python
import urllib.request
import urllib.error

def checar_site(url):
    try:
        with urllib.request.urlopen(url, timeout=5) as resp:
            return (resp.status, "ONLINE")
    except urllib.error.HTTPError as e:
        return (e.code, "ERRO HTTP")
    except urllib.error.URLError:
        return (0, "FORA DO AR / DNS")

for u in urls_para_checar:
    codigo, estado = checar_site(u)
    print(f"[{codigo}] {estado} -> {u}")

with urllib.request.urlopen("https://example.com", timeout=5) as resp:
    for header in ["Server", "Content-Type", "Strict-Transport-Security", "X-Frame-Options"]:
        valor = resp.headers.get(header, "(AUSENTE)")
        print(f"{header}: {valor}")
```

---

## 11 (Parte 2) — Relatórios CSV de Chamados

```python
campos = ["id", "cliente", "categoria", "prioridade", "tempo_min", "status"]
with open(ARQUIVO_CSV, "w", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(f, fieldnames=campos)
    writer.writeheader()
    writer.writerows(chamados)

abertos = 0
tempos = []
clientes_alta = []
with open(ARQUIVO_CSV, "r", encoding="utf-8") as f:
    for linha in csv.DictReader(f):
        if linha["status"] == "Aberto":
            abertos += 1
        tempos.append(int(linha["tempo_min"]))
        if linha["prioridade"] == "Alta":
            clientes_alta.append(linha["cliente"])

print(f"Abertos: {abertos} | Média: {sum(tempos)/len(tempos):.1f} min")
print("Clientes prioridade Alta:", clientes_alta)
```

---

## 12 (Parte 2) — Regex Parser de Logs Web

```python
ips_unicos = set()
suspeitos = {}
assinaturas = ["UNION SELECT", "'1'='1", "/.env", "/wp-login.php", "/backup.zip"]

with open(CAMINHO_WEB, "r", encoding="utf-8") as f:
    for linha in f:
        match = re.search(PADRAO_IP, linha)
        if not match:
            continue
        ip = match.group(0)
        ips_unicos.add(ip)
        for ass in assinaturas:
            if ass.lower() in linha.lower():
                suspeitos[ip] = suspeitos.get(ip, 0) + 1
                break

print(f"IPs únicos: {len(ips_unicos)} -> {sorted(ips_unicos)}")
for ip, qtd in suspeitos.items():
    print(f"[ALERTA WEB] IP {ip} -> {qtd} requisição(ões) suspeita(s)")
```

---

## 13 (Parte 2) — Hash SHA-256 & Força de Senha

```python
def sha256_texto(texto):
    return hashlib.sha256(texto.encode("utf-8")).hexdigest()

print("Suporte2027:", sha256_texto("Suporte2027"))
print("suporte2027:", sha256_texto("suporte2027"))

with open(CAMINHO_LOG, "rb") as f:
    print("SHA-256 acessos.log:", hashlib.sha256(f.read()).hexdigest())

def avaliar_senha(senha):
    pontos = 0
    if len(senha) >= 12: pontos += 1
    if any(c.isupper() for c in senha): pontos += 1
    if any(c.isdigit() for c in senha): pontos += 1
    if any(c in "!@#$%^&*()-_=+" for c in senha): pontos += 1
    if pontos == 4: return "FORTE"
    if pontos >= 2: return "MEDIA"
    return "FRACA"
```

---

## 14 (Parte 3 — Capstone) — Mini-SIEM Triage CLI

```python
def calcular_sha256_arquivo(caminho):
    with open(caminho, "rb") as f:
        return hashlib.sha256(f.read()).hexdigest()

def analisar_brute_force(caminho_log):
    falhas = {}
    with open(caminho_log, "r", encoding="utf-8") as f:
        for linha in f:
            partes = linha.strip().split(" | ")
            if len(partes) == 4 and partes[3] == "LOGIN_FALHA":
                falhas[partes[1]] = falhas.get(partes[1], 0) + 1
    alertas = []
    for ip, qtd in falhas.items():
        if qtd >= 3:
            alertas.append({"origem": "acessos.log", "ip": ip, "tipo": "BRUTE_FORCE", "severidade": "ALTA", "evidencia": f"{qtd} falhas"})
    return alertas

def analisar_ataques_web(caminho_log):
    padrao_ip = r"\b\d{1,3}(?:\.\d{1,3}){3}\b"
    alertas = []
    with open(caminho_log, "r", encoding="utf-8") as f:
        for linha in f:
            m = re.search(padrao_ip, linha)
            if not m: continue
            ip = m.group(0)
            low = linha.lower()
            if "union select" in low or "'1'='1" in low:
                alertas.append({"origem": "web_access.log", "ip": ip, "tipo": "SQL_INJECTION", "severidade": "CRITICA", "evidencia": linha.strip()[:80]})
            elif "/.env" in low or "/wp-login.php" in low or "/backup.zip" in low:
                alertas.append({"origem": "web_access.log", "ip": ip, "tipo": "WEB_SCAN", "severidade": "MEDIA", "evidencia": linha.strip()[:80]})
    return alertas

def exportar_relatorio_csv(alertas, caminho_saida):
    campos = ["origem", "ip", "tipo", "severidade", "evidencia"]
    with open(caminho_saida, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=campos)
        writer.writeheader()
        writer.writerows(alertas)
```
