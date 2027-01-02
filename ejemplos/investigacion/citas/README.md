[EpiSkills](../../../) / [Investigación clínica y epidemiológica](../)

# Verificación de citas y datos

Tres skills de [Yoojin Nam](https://github.com/Yoojin-nam) para comprobar las referencias de un documento, buscar los artículos completos y contrastar las cifras con los resultados publicados. Nam, del [Departamento de Radiología del Asan Medical Center de Seúl](https://github.com/Aperivue/medsci-skills/blob/912ef1f02f6f9e14f83f79f5502785d02df78b1c/CITATION.cff), creó [MedSci Skills](https://github.com/Aperivue/medsci-skills), una colección de herramientas para investigación clínica.

**[Probarlas con el informe de Monteluz](#ejemplo)** · [Ver la demostración](#demostración-en-20-segundos) · [Leer las instrucciones originales](#qué-revisa-cada-skill)

## Qué revisa cada skill

| Skill | Qué puedes comprobar | Instrucciones originales |
| --- | --- | --- |
| [Verify Refs](../../../skills/verify-refs/) | ¿El DOI, el título y los autores corresponden al mismo artículo? Claim Fidelity vincula las afirmaciones que identifica con sus fuentes y señala qué queda por revisar. | [verify-refs](../../../skills/verify-refs/SKILL.md) |
| [Full-Text Retrieval](../../../skills/fulltext-retrieval/) | ¿Hay una copia de acceso abierto que permita consultar las tablas? La skill registra qué artículos quedan pendientes. | [fulltext-retrieval](../../../skills/fulltext-retrieval/SKILL.md) |
| [Self-Review](../../../skills/self-review/) | ¿La cifra del borrador corresponde a la misma población, intervención y comparación que describe el artículo? | [self-review](../../../skills/self-review/SKILL.md) |

<a name="ejemplo"></a>

## El informe de Monteluz

¿Puede estar bien la referencia y mal el porcentaje? Para probarlo, preparé un informe en Word sobre prevención de la diabetes tipo 2. Introduje un error en el párrafo de resultados para ver hasta dónde llegaba la revisión automática.

El Instituto de Salud Pública de Monteluz es ficticio. Los datos proceden del [Diabetes Prevention Program](https://pubmed.ncbi.nlm.nih.gov/11832527/).

**[Descargar el borrador en Word](informe.docx?raw=true)** · [Descargar el ejercicio completo](Practica-Monteluz.zip?raw=true)

### Repite la prueba en Codex o Claude Code

Adjunta `informe.docx` al chat y pega la instrucción que usé en la demostración. Si trabajas en la terminal, guarda el archivo en la carpeta del proyecto.

~~~text
Instala verify-refs, fulltext-retrieval y self-review desde
https://github.com/CarlosPinto91/EpiSkills/tree/main/ejemplos/investigacion/citas

Revisa las cifras y las referencias del informe adjunto. Muéstrame qué no coincide con las fuentes originales y qué queda por verificar.
~~~

Pide que te muestre cada discrepancia junto con la página o fila de la fuente. Si el DOI lleva a otro artículo, revisa el título, los autores y el año. Si el texto y la tabla del estudio se contradicen, comprueba si hay una corrección publicada. Cuando falte una referencia, pregunta dónde la buscó antes de descartarla.

### Comprueba el resultado

**verify-refs confirmó la referencia. Claim Fidelity dejó el 71 % pendiente de revisión.** El estado `not_assessed` indica que la comprobación automática vinculó la frase con el artículo y dejó sin evaluar el porcentaje.

Abrí la [tabla 2 de Knowler y colaboradores (2002)](https://pmc.ncbi.nlm.nih.gov/articles/PMC1370926/#T2). En la columna que compara la intervención sobre el estilo de vida con el placebo busqué primero el resultado global y luego el del grupo de mayor edad.

| Reducción relativa de la incidencia | Borrador | Artículo, tabla 2 (IC del 95 %) | Revisión |
| --- | ---: | ---: | --- |
| Todos los participantes | 71 % | 58 % (48 a 66 %) | **No coincide** |
| Participantes de 60 años o más | 71 % | 71 % (51 a 83 %) | Coincide |

Cambié el porcentaje del análisis global al **58 %**. Conservé el **71 %** en la fila de los participantes de 60 años o más. En el [informe con control de cambios](Informe-Monteluz.docx?raw=true) puedes aceptar o rechazar la corrección desde **Revisar** en Word.

La decisión la toma el epidemiólogo.

[Ver cómo comprobé la referencia](verify-refs/) · [Localizar el artículo](fulltext-retrieval/) · [Revisar las cifras](self-review/)

### Demostración en 20 segundos

<p align="center"><a href="demostracion.gif"><img src="demostracion.gif" width="440" alt="Se pide a Codex revisar las cifras y referencias de un informe adjunto. Se consulta la tabla del artículo y se corrige en Word el resultado global del 71 % al 58 %."></a></p>

[Abrir el GIF](demostracion.gif) · [Consultar la tabla por edad](tabla-2.csv) · [Ver la solución en PDF](Ejercicio-Monteluz.pdf)

El GIF recrea la prueba. Para repetirla también tienes el [párrafo del informe](informe.md), la [bibliografía](referencias.bib) y los [identificadores del artículo](articulo.tsv).

<a name="instalar-las-tres-skills"></a>

## Instalación

Para instalar las tres skills juntas, abre la carpeta del proyecto en Codex o Claude Code y pídele que ejecute este comando. Necesitas Git y Node.js 20 o posterior.

~~~bash
npx CarlosPinto91/EpiSkills instalar citas
~~~

Abre una sesión nueva en el proyecto. Los scripts del ejercicio requieren Python 3.10 o posterior. Esta instalación puntual prepara las dos aplicaciones y conserva tus cambios locales sin activar actualizaciones automáticas.

## Autoría y licencia

- [**Yoojin Nam**](https://github.com/Aperivue/medsci-skills/blob/912ef1f02f6f9e14f83f79f5502785d02df78b1c/CONTRIBUTORS.md#maintainer) creó y mantiene [MedSci Skills](https://github.com/Aperivue/medsci-skills/tree/912ef1f02f6f9e14f83f79f5502785d02df78b1c). Las tres skills proceden de la [versión 7.0.0](https://github.com/Aperivue/medsci-skills/blob/912ef1f02f6f9e14f83f79f5502785d02df78b1c/CITATION.cff), con [licencia MIT de Aperivue](../../../skills/verify-refs/LICENSE.txt).
- [**Carlos Andrés Pinto Díaz**](https://github.com/CarlosPinto91) preparó el informe de Monteluz y la demostración en español para EpiSkills. La [guía de Citely](https://citely.ai/posts/how-to-check-if-an-ai-generated-citation-is-real-2026-guide) orientó la revisión de las referencias.
- [**Codex**](https://github.com/codex) colaboró en el cotejo de las cifras y en la preparación de la demostración.
