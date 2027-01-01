[EpiSkills](../../../) / [Investigación clínica y epidemiológica](../) / Verificación de citas y datos

# ¿A quién corresponde el 71 % del informe sobre diabetes?

Preparé un informe en Word sobre prevención de la diabetes tipo 2. En el párrafo de resultados escribí que la intervención sobre el estilo de vida redujo un **71 %** la incidencia frente al placebo en todo el grupo. El artículo que cité sí incluye ese porcentaje. ¿Lo interpreté bien?

El Instituto de Salud Pública de Monteluz es ficticio. El error en el borrador es intencional. El artículo y los datos son reales.

**[Descargar el borrador en Word](informe.docx?raw=true)** · [Ver la demostración](#demostración-en-28-segundos) · [Descargar el ejercicio completo](Practica-Monteluz.zip?raw=true)

## Repite la prueba en Codex o Claude Code

Abre una carpeta de proyecto y adjunta `informe.docx` al chat. Si trabajas en la terminal, guarda el documento en esa carpeta e indica su nombre. Esta es la instrucción que aparece en el GIF.

~~~text
Instala verify-refs, fulltext-retrieval y self-review desde
https://github.com/CarlosPinto91/EpiSkills/tree/main/ejemplos/investigacion/citas

Verifica la cita del informe adjunto. ¿El 71 % corresponde a todos los participantes o a un subgrupo?
~~~

Para comprobar la respuesta, pídele que te muestre la fila y la columna de la tabla original. Si solo puede consultar el resumen, deja la cifra pendiente de revisión.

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

| Población | Reducción relativa de la incidencia | IC del 95 % |
| --- | ---: | ---: |
| Todos los participantes | 58 % | 48 a 66 % |
| Participantes de 60 años o más | 71 % | 51 a 83 % |

Cambié el porcentaje del análisis global al **58 %**. Conservé el **71 %** en la fila de los participantes de 60 años o más. En el [informe con control de cambios](Informe-Monteluz.docx?raw=true) puedes aceptar o rechazar la corrección desde **Revisar** en Word.

La última palabra siempre la tiene el epidemiólogo o el salubrista.

## Demostración en 28 segundos

<p align="center"><a href="demostracion.gif"><img src="demostracion.gif" width="440" alt="En Codex se adjunta un informe y se pide instalar las skills y revisar la cita. Se consulta la tabla del artículo y se corrige en Word el resultado global del 71 % al 58 %."></a></p>

El GIF recrea la conversación. Para repetir la comprobación técnica están disponibles el [párrafo del informe](informe.md), la [bibliografía](referencias.bib), los [identificadores del artículo](articulo.tsv), la [extracción de la tabla 2](tabla-2.csv) y la [solución en PDF](Ejercicio-Monteluz.pdf).

La [guía de Citely](https://citely.ai/posts/how-to-check-if-an-ai-generated-citation-is-real-2026-guide) orientó la verificación bibliográfica. Las tres skills proceden de [MedSci Skills, de Aperivue](https://github.com/Aperivue/medsci-skills/tree/912ef1f02f6f9e14f83f79f5502785d02df78b1c). Cada carpeta incluye la licencia MIT. Carlos Andrés Pinto Díaz preparó el ejercicio de Monteluz para EpiSkills.
