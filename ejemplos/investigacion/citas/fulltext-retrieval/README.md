[Investigación clínica y epidemiológica](../../) / [Verificación de citas y datos](../) / [Full-Text Retrieval](../../../../skills/fulltext-retrieval/)

# Localizar la tabla original del estudio

Con [Full-Text Retrieval](../../../../skills/fulltext-retrieval/), una skill de [Yoojin Nam](https://github.com/Yoojin-nam), comprobé los datos del artículo que cita el informe de Monteluz. Para revisar los resultados por edad necesitaba ver la tabla completa.

[Instalar las tres skills](../#instalar-las-tres-skills) · [Descargar los identificadores](../articulo.tsv)

### Repite la prueba

> Usa fulltext-retrieval con articulo.tsv. Busca el texto completo de acceso abierto y comprueba el título y el DOI. Dime si puedes leer la tabla 2 y qué versión consultaste. Si solo tienes el resumen, deja la revisión pendiente.

El archivo incluye el DOI, el PMID y el título. El descargador por API requiere un correo de contacto para consultar Unpaywall. Si ya tienes una copia autorizada, puedes aportarla directamente.

### Qué ocurrió

Para este ejercicio usamos la versión íntegra en [PubMed Central, PMC1370926](https://pmc.ncbi.nlm.nih.gov/articles/PMC1370926/). Comprobamos con el código de la skill la lectura de la lista de identificadores y la coincidencia del título y el DOI con los del artículo. No se necesitó una descarga automática del PDF para leer la tabla.

El [resumen](https://pubmed.ncbi.nlm.nih.gov/11832527/) aporta el resultado global. Para comprobar los resultados por edad, abre la [tabla 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC1370926/#T2) y busca la columna que compara la intervención sobre el estilo de vida con el placebo.

[Revisar las cifras con Self-Review](../self-review/)
