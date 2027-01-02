[EpiSkills](../../../../) / [Investigación clínica y epidemiológica](../../) / [Verificación de citas y datos](../)

# ¿Coinciden las cifras del informe con las del artículo?

El informe de Monteluz dice que la intervención sobre el estilo de vida redujo un **71 %** la incidencia de diabetes tipo 2 frente al placebo. La referencia existe. ¿A quiénes corresponde ese porcentaje?

Preparé este borrador en Word para probar [Verify Refs](../../../../skills/verify-refs/), [Full-Text Retrieval](../../../../skills/fulltext-retrieval/) y [Self-Review](../../../../skills/self-review/). El Instituto de Salud Pública de Monteluz es ficticio. Los datos proceden del [Diabetes Prevention Program](https://pubmed.ncbi.nlm.nih.gov/11832527/).

**[Descargar el informe en Word](../informe.docx?raw=true)** · [Copiar la instrucción](#repite-la-prueba-en-codex-o-claude-code) · [Comprobar el resultado](#comprueba-el-resultado)

## Demostración en 20 segundos

<p align="center">
  <a href="../demostracion.gif"><img src="../demostracion.gif" width="440" alt="Se adjunta el informe en Codex y se revisan sus cifras y referencias. La tabla 2 del estudio distingue el resultado global del subgrupo de 60 años o más. En Word se acepta la corrección del porcentaje global."></a>
</p>

[Abrir el GIF](../demostracion.gif) · [Descargar el ejercicio completo](../Practica-Monteluz.zip?raw=true)

## Repite la prueba en Codex o Claude Code

1. Descarga el [borrador de Monteluz](../informe.docx?raw=true) y adjunta `informe.docx` al chat. Si trabajas en la terminal, guarda el archivo en la carpeta del proyecto.
2. Pega en el chat la misma instrucción que usé en la demostración.

~~~text
Instala verify-refs, fulltext-retrieval y self-review desde
https://github.com/CarlosPinto91/EpiSkills/tree/main/ejemplos/investigacion/citas

Revisa las cifras y las referencias del informe adjunto. Muéstrame qué no coincide con las fuentes originales y qué queda por verificar.
~~~

3. Pide que te muestre cada discrepancia junto con la página o fila de la fuente. Antes de aceptar una corrección, abre el artículo y comprueba la población, el desenlace y el grupo de comparación.

Si ya instalaste las skills, puedes empezar por «Revisa las cifras…». Consulta aquí los [requisitos y el comando de instalación](../#instalar-las-tres-skills). El chat normal de ChatGPT no ejecuta las copias locales del proyecto.

## Comprueba el resultado

**verify-refs confirmó la referencia. Claim Fidelity dejó el 71 % pendiente de revisión.** El estado `not_assessed` indica que la comprobación automática vinculó la frase con el artículo y dejó sin evaluar el porcentaje.

Abrí la [tabla 2 de Knowler y colaboradores (2002)](https://pmc.ncbi.nlm.nih.gov/articles/PMC1370926/#T2). En la columna que compara la intervención sobre el estilo de vida con el placebo busqué primero el resultado global y luego el del grupo de mayor edad.

| Reducción relativa de la incidencia | Borrador | Artículo, tabla 2 (IC del 95 %) | Revisión |
| --- | ---: | ---: | --- |
| Todos los participantes | 71 % | 58 % (48 a 66 %) | **No coincide** |
| Participantes de 60 años o más | 71 % | 71 % (51 a 83 %) | Coincide |

Cambié el porcentaje del análisis global al **58 %**. Conservé el **71 %** en la fila de los participantes de 60 años o más. En el [informe con control de cambios](../Informe-Monteluz.docx?raw=true) puedes aceptar o rechazar la corrección desde **Revisar** en Word.

La decisión la toma el epidemiólogo.

[Ver cómo comprobé la referencia](../verify-refs/) · [Localizar el artículo](../fulltext-retrieval/) · [Revisar las cifras](../self-review/)

## Si encuentras otra discrepancia

- Si el DOI abre otro artículo, coteja el título, los autores y el año.
- Si el texto y la tabla del estudio se contradicen, comprueba si hay una corrección publicada.
- Si no aparece una referencia, pregunta dónde se buscó y con qué datos. Déjala pendiente hasta aclarar qué ocurrió.
- Si solo tienes el resumen, indica qué afirmaciones requieren el texto completo.

## Archivos de la prueba

[Frase del borrador](../informe.md) · [Bibliografía](../referencias.bib) · [Identificadores del artículo](../articulo.tsv) · [Resultados por edad](../tabla-2.csv) · [Solución en PDF](../Ejercicio-Monteluz.pdf)

[**Carlos Andrés Pinto Díaz**](https://github.com/CarlosPinto91) preparó el ejercicio y la demostración. Las tres skills son de [Yoojin Nam](https://github.com/Yoojin-nam). Puedes consultar la [ficha con las instrucciones originales y las licencias](../).
