[EpiSkills](../../) / [Investigación clínica y epidemiológica](../../ejemplos/investigacion/) / [Verificación de citas y datos](../../ejemplos/investigacion/citas/)

# Full-Text Retrieval

Una skill de [Yoojin Nam](https://github.com/Yoojin-nam) para buscar artículos de acceso abierto a partir de una lista de DOI. Guarda los PDF que encuentra y registra los que quedan pendientes. Puedes añadir el PMID y el título para facilitar la identificación del artículo.

**[Probarla con el artículo citado en el informe de Monteluz](../../ejemplos/investigacion/citas/fulltext-retrieval/)** · [Ver el ejercicio completo](../../ejemplos/investigacion/citas/ejemplo/) · [Leer las instrucciones originales](SKILL.md)

## Dónde buscar el dato que necesitas

| Si tienes… | Qué puedes revisar |
| --- | --- |
| [El DOI y el PMID](../../ejemplos/investigacion/citas/articulo.tsv) | Comprueba que el título y los identificadores coincidan con los de la bibliografía. |
| [El resumen en PubMed](https://pubmed.ncbi.nlm.nih.gov/11832527/) | Localiza el resultado global y comprueba qué grupos aparecen en el resumen. |
| [El artículo completo en PubMed Central](https://pmc.ncbi.nlm.nih.gov/articles/PMC1370926/#T2) | En la tabla 2 puedes comparar la estimación global con las de cada grupo de edad. |

En la prueba de Monteluz comprobé los identificadores y leí la versión en línea de PubMed Central. Si no encuentras una copia abierta, puedes aportar una a la que tengas acceso autorizado.

## Instalación

Para instalar solo Full-Text Retrieval, abre la carpeta del proyecto en Codex o Claude Code y pídele que ejecute este comando. Necesitas Node.js 20 o posterior y Git.

~~~bash
npx CarlosPinto91/EpiSkills instalar fulltext-retrieval
~~~

Abre una sesión nueva en el proyecto. Esta instalación prepara las dos aplicaciones sin activar actualizaciones automáticas. Los scripts del ejercicio usan Python 3.10 o posterior. Para consultar Unpaywall necesitas un correo de contacto. La conversión de PDF a Markdown es opcional y tiene [requisitos adicionales](SKILL.md).

[Instalar juntas las tres skills de verificación](../../ejemplos/investigacion/citas/#instalar-las-tres-skills) · [Descargar Full-Text Retrieval en ZIP](../../descargas/fulltext-retrieval.zip?raw=true)

## Autoría y licencia

- [**Yoojin Nam**](https://github.com/Aperivue/medsci-skills/blob/912ef1f02f6f9e14f83f79f5502785d02df78b1c/CONTRIBUTORS.md#maintainer) creó y mantiene MedSci Skills. EpiSkills conserva las instrucciones, el código y los recursos de [Full-Text Retrieval en la versión 7.0.0](https://github.com/Aperivue/medsci-skills/tree/912ef1f02f6f9e14f83f79f5502785d02df78b1c/skills/fulltext-retrieval), con [licencia MIT de Aperivue](LICENSE.txt). Las pruebas de desarrollo están en el proyecto original.
- [**Carlos Andrés Pinto Díaz**](https://github.com/CarlosPinto91) preparó la guía en español y el [ejemplo de Monteluz](../../ejemplos/investigacion/citas/fulltext-retrieval/) para EpiSkills.
