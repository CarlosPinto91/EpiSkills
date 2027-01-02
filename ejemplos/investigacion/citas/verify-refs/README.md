[Investigación clínica y epidemiológica](../../) / [Verificación de citas y datos](../) / [Verify Refs](../../../../skills/verify-refs/)

# ¿La referencia respalda el porcentaje del informe?

Para comprobar la bibliografía de Monteluz usé [Verify Refs](../../../../skills/verify-refs/), una skill de [Yoojin Nam](https://github.com/Yoojin-nam). Quería saber qué podía confirmar sobre la referencia y qué quedaba por revisar en el artículo.

[Instalar las tres skills](../#instalar-las-tres-skills) · [Descargar el ejercicio](../Practica-Monteluz.zip?raw=true)

### Repite la prueba

> Verifica referencias.bib con verify-refs. Usa el texto completo y Claim Fidelity para relacionar la frase de informe.md con su fuente. Separa el resultado bibliográfico de la evaluación del porcentaje.

Compara el [registro en PubMed](https://pubmed.ncbi.nlm.nih.gov/11832527/) con el [DOI](https://doi.org/10.1056/NEJMoa012512) y la [bibliografía](../referencias.bib). Usa el [fragmento del informe](../informe.md) para la comprobación de la frase.

### Qué ocurrió

| Comprobación | Resultado observado |
| --- | --- |
| verify-refs | `OK` para la identidad de la referencia |
| Claim Fidelity, dentro de verify-refs | Una frase vinculada al artículo, con evaluación `not_assessed` |
| Porcentaje | La comprobación automática no evaluó si el 71 % correspondía al grupo descrito |

El estado pendiente tampoco indica que la frase sea falsa. El siguiente paso es [leer el artículo](../fulltext-retrieval/) y [contrastar el porcentaje](../self-review/). Si las bases de datos no responden, un resultado `UNVERIFIED` requiere revisar la conexión y comprobar la referencia directamente.
