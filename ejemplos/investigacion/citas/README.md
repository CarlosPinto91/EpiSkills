[EpiSkills](../../../) / [Investigación clínica y epidemiológica](../) / Verificación de citas y datos

# ¿Las cifras del informe coinciden con las del artículo original?

Preparé un informe en Word sobre prevención de la diabetes tipo 2. La tarea es verificar las referencias y contrastar las cifras con los resultados originales. ¿Qué datos conservarías y cuáles revisarías antes de aprobar el documento?

El Instituto de Salud Pública de Monteluz es ficticio. El ejercicio incluye un error intencional. El estudio y los datos son reales.

**[Descargar el borrador en Word](informe.docx?raw=true)** · [Ver la demostración](#demostración-en-20-segundos) · [Descargar el ejercicio completo](Practica-Monteluz.zip?raw=true)

## Repite la prueba en Codex o Claude Code

Abre una carpeta de proyecto y adjunta `informe.docx` al chat. Si trabajas en la terminal, guarda el documento en esa carpeta e indica su nombre. Esta es la instrucción que aparece en el GIF.

~~~text
Instala verify-refs, fulltext-retrieval y self-review desde
https://github.com/CarlosPinto91/EpiSkills/tree/main/ejemplos/investigacion/citas

Revisa las cifras y las referencias del informe adjunto. Muéstrame qué no coincide con las fuentes originales y qué queda por verificar.
~~~

Pide una tabla con cada frase del informe, su referencia, el dato publicado y la página o fila donde se puede comprobar. Para cada discrepancia, revisa la evidencia antes de cambiar el documento.

- Si el DOI lleva a otro artículo, coteja el título, los autores y el año.
- Si la tabla y el texto del propio estudio se contradicen, señala los dos pasajes y comprueba si hay una corrección publicada.
- Si no se localiza una referencia, registra las bases consultadas y déjala pendiente. Una búsqueda sin resultados no demuestra que la cita sea inventada.
- Si solo se pudo leer el resumen, indica qué datos aún requieren el texto completo.

### Instalar las tres skills

Si prefieres instalar las skills antes de abrir el chat, ejecuta este comando en la carpeta del proyecto. Funciona para Codex y Claude Code.

~~~bash
npx CarlosPinto91/EpiSkills instalar citas
~~~

Necesitas Git y Node.js 20 o posterior. Abre una sesión nueva en ese proyecto para que el asistente detecte las skills. Los scripts del ejercicio usan Python 3.10 o posterior. La instalación se limita al proyecto y no programa actualizaciones.

## Cómo revisé el informe

| Skill | Qué hice en este ejercicio |
| --- | --- |
| [verify-refs](verify-refs/) | Cotejé el DOI, el título y los autores con el registro de PubMed. |
| [fulltext-retrieval](fulltext-retrieval/) | Comprobé que el texto disponible en PubMed Central correspondiera al artículo citado. |
| [self-review](self-review/) | Comparé el porcentaje del borrador con los resultados de la tabla 2 por grupo de edad. |

## Qué ocurrió

**verify-refs confirmó la referencia. Claim Fidelity dejó el 71 % pendiente de revisión.** Claim Fidelity forma parte de `verify-refs`. Asoció la frase con la fuente y registró `not_assessed`. La comprobación automática no determinó si la cifra correspondía a la población del informe.

Abrí la [tabla 2 del artículo de Knowler y colaboradores](https://pmc.ncbi.nlm.nih.gov/articles/PMC1370926/#T2) y busqué la columna que compara la intervención sobre el estilo de vida con el placebo.

| Reducción relativa de la incidencia | Borrador | Artículo, tabla 2 (IC del 95 %) | Revisión |
| --- | ---: | ---: | --- |
| Todos los participantes | 71 % | 58 % (48 a 66 %) | **No coincide** |
| Participantes de 60 años o más | 71 % | 71 % (51 a 83 %) | Coincide |

Cambié el porcentaje del análisis global al **58 %**. Conservé el **71 %** en la fila de los participantes de 60 años o más. En el [informe con control de cambios](Informe-Monteluz.docx?raw=true) puedes aceptar o rechazar la corrección desde **Revisar** en Word.

La decisión la toma el epidemiólogo.

## Demostración en 20 segundos

<p align="center"><a href="demostracion.gif"><img src="demostracion.gif" width="440" alt="Se pide a Codex revisar las cifras y referencias de un informe adjunto. Se consulta la tabla del artículo y se corrige en Word el resultado global del 71 % al 58 %."></a></p>

El GIF recrea la conversación. Para repetir la comprobación técnica están disponibles el [párrafo del informe](informe.md), la [bibliografía](referencias.bib), los [identificadores del artículo](articulo.tsv), la [extracción de la tabla 2](tabla-2.csv) y la [solución en PDF](Ejercicio-Monteluz.pdf).

La [guía de Citely](https://citely.ai/posts/how-to-check-if-an-ai-generated-citation-is-real-2026-guide) orientó la verificación bibliográfica. Las tres skills proceden de [MedSci Skills, de Aperivue](https://github.com/Aperivue/medsci-skills/tree/912ef1f02f6f9e14f83f79f5502785d02df78b1c). Cada carpeta incluye la licencia MIT.

**Autor del ejercicio** · [Carlos Andrés Pinto Díaz](https://github.com/CarlosPinto91)<br>
**Colaboración** · [Codex](https://github.com/codex) en el cotejo de las cifras y la preparación de la demostración.
