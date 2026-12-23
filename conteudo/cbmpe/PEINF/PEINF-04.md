# PEINF-04 — Segurança da informação

## Complemento

### Na AOCP: ferramentas de rede que ela cita pelo nome
| Ferramenta | O que faz | O que **não** faz |
|---|---|---|
| **Firewall** | filtra o tráfego que entra e sai, por regras | não remove vírus já instalado |
| **Firewall de próxima geração (NGFW)** | soma ao filtro a análise do conteúdo, dos aplicativos e a prevenção de intrusão; pode inspecionar tráfego criptografado | não substitui o treinamento das pessoas |
| **IDS** | **detecta** a intrusão e **avisa** | não bloqueia sozinho |
| **IPS** | detecta e **bloqueia** | — |
| **VPN** | cria um **túnel criptografado** sobre a internet | não é antivírus |
| **Segmentação de rede** | divide a rede em partes para conter o ataque | não impede o primeiro acesso |
| **Antivírus** | procura e remove programas maliciosos | não impede que a pessoa entregue a senha |

**Memorize:** ID**S** só **S**inaliza; I**P**S **P**revine.

### "A medida mais eficaz"
Quando a pergunta pede a melhor estratégia, a resposta costuma ser a que **combina** pessoas e tecnologia: política de segurança, **treinamento** e ferramentas. As erradas apostam em **uma medida só**: "apenas senhas fortes", "exclusivamente antivírus".

### Criptografia em duas linhas
- **Simétrica:** a **mesma** chave cifra e decifra. Rápida.
- **Assimétrica:** um **par** de chaves, pública e privada. O que uma cifra só a outra decifra.

### Autenticação de dois fatores
Combina coisas de **tipos diferentes**: algo que você **sabe** (senha), **tem** (celular, token) ou **é** (digital, rosto). Duas senhas são o mesmo fator, repetido.

## Manias da banca

- **IDS que "bloqueia":** ele detecta. Quem bloqueia é o IPS.
- **Medida única que "elimina" o risco:** nenhuma elimina.
- **Phishing resolvido por antivírus:** phishing engana a **pessoa**. A defesa principal é a atenção.
- **"Criptografia só funciona em rede interna":** ela é ainda mais importante na internet.
- **Backup no mesmo local** dos computadores: o incêndio leva os dois.
