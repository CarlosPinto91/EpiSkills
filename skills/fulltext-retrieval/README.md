[EpiSkills](../../) / [Investigación clínica y epidemiológica](../../ejemplos/investigacion/) / [Verificación de citas y datos](../../ejemplos/investigacion/citas/)

# Full-Text Retrieval

Busca copias de acceso abierto de los DOI indicados. Si no encuentra un PDF, registra el pendiente. Puedes aportar una copia autorizada o consultar el texto completo en el sitio del editor o en PubMed Central. Para consultar Unpaywall, el descargador necesita un correo de contacto. La conversión opcional de PDF a Markdown tiene requisitos adicionales.

**[Probar con el informe de Monteluz](../../ejemplos/investigacion/citas/fulltext-retrieval/)** · [Instalar las tres skills](../../ejemplos/investigacion/citas/#instalar-las-tres-skills) · [Instrucciones de la skill](SKILL.md)

## Instalar solo Full-Text Retrieval

Abre la terminal en la carpeta del proyecto con Git y Node.js 20 o posterior. El mismo comando prepara Codex y Claude Code.

~~~bash
npx CarlosPinto91/EpiSkills instalar fulltext-retrieval
~~~

Abre una sesión nueva en el proyecto. Los scripts de este ejercicio usan Python 3.10 o posterior.

## Instrucción de ejemplo

> Lee el DOI y el PMID de articulo.tsv. Busca una copia de acceso abierto. Coteja el título y el DOI, abre la tabla 2 y registra la versión que consultaste. Si solo hay un resumen, deja el dato pendiente.

## Procedencia

[Aperivue, MedSci Skills, revisión 912ef1f](https://github.com/Aperivue/medsci-skills/tree/912ef1f02f6f9e14f83f79f5502785d02df78b1c/skills/fulltext-retrieval) · [Licencia MIT](LICENSE.txt). EpiSkills conserva las instrucciones, el código y los recursos de ejecución. Las pruebas de desarrollo están en el proyecto de origen. La guía en español y el caso ficticio de Monteluz se prepararon para EpiSkills.
