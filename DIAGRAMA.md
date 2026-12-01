# Diagrama de classes

```mermaid
classDiagram
    class AnaliseConteudo {
        - textoAnalisado: Texto
        - riscoDetectado: Booleano
        + analisar(): ResultadoAnalise
        + gerarChecklist(): ChecklistRecuperacao
    }

    class ChecklistRecuperacao {
        - titulo: Texto
        - etapas: Lista~EtapaChecklist~
        + marcarEtapa(indice: Inteiro, concluida: Booleano): Vazio
        + contarConcluidas(): Inteiro
        + obterTotalEtapas(): Inteiro
    }

    class EtapaChecklist {
        - descricao: Texto
        - concluida: Booleano
        + alterarStatus(concluida: Booleano): Vazio
        + estaConcluida(): Booleano
    }

    AnaliseConteudo "1" --> "0..1" ChecklistRecuperacao : gera
    ChecklistRecuperacao "1" *-- "1..*" EtapaChecklist : possui
```
