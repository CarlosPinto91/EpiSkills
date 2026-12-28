# Bioestadística aplicada al VIH · EpiSkills
# Ejecuta Rscript verificar.R desde esta carpeta. Solo se usan datos simulados.
# Las reglas y los valores esperados corresponden al ejemplo de 2025.

# Ejercicios 1 a 6 · Primera consulta en el plazo de 30 días
bruto <- read.csv("datos/vih.csv", na.strings = "NA", stringsAsFactors = FALSE)

# 1. Contar las filas duplicadas
# ¿Cuántas filas son copias exactas de registros ya presentes en la tabla?
copias <- sum(duplicated(bruto))
personas <- unique(bruto)
stopifnot(!anyDuplicated(personas$id))
c(filas = nrow(bruto), copias = copias,
  personas = nrow(personas))
copias
stopifnot(copias == 12)

# 2. Cerrar la ventana de seguimiento
# ¿Cuántas personas son elegibles tras exigir 30 días de observación desde el
# diagnóstico?
cohorte <- subset(personas, dias_obs >= 30)
n <- nrow(cohorte)
c(elegibles = n, pendientes = nrow(personas) - n)
n
stopifnot(n == 660)

# 3. Auditar los resultados faltantes
# De las personas elegibles, ¿qué porcentaje carece de un resultado verificado?
# Redondea a 1 decimal.
faltan <- sum(is.na(cohorte$visita))
pct_na <- 100 * faltan / n
table(cohorte$apoyo, cohorte$visita, useNA = "ifany")
round(pct_na, 1)
stopifnot(round(pct_na, 1) == 3.0)

# 4. Explorar los extremos
# Si todas las personas sin dato hubieran asistido, ¿qué porcentaje de la cohorte
# se habría vinculado? Usa 1 decimal.
d <- subset(cohorte, !is.na(visita))
x <- sum(d$visita)
limites <- c(minimo = x / n, maximo = (x + faltan) / n)
round(100 * limites, 1)
round(100 * limites["maximo"], 1)
stopifnot(round(100 * limites["maximo"], 1) == 73.3)

# 5. Resumir los tiempos de espera
# Entre quienes tuvieron una consulta en el plazo, ¿cuál fue la mediana de días
# hasta la visita?
dias <- d$dias_visita[d$visita == 1]
stopifnot(!anyNA(dias), all(dias >= 0 & dias <= 30))
quantile(dias, c(0.25, 0.5, 0.75))
IQR(dias)
median(dias)
stopifnot(median(dias) == 9)

# 6. Calcular un intervalo de Wilson
# ¿Cuál es el límite inferior del IC del 95 % para la proporción con visita entre
# los desenlaces conocidos? Exprésalo en porcentaje con 1 decimal.
ic <- prop.test(x, nrow(d), correct = FALSE)$conf.int
round(100 * c(proporcion = mean(d$visita),
              inferior = ic[1], superior = ic[2]), 1)
round(100 * ic[1], 1)
stopifnot(round(100 * ic[1], 1) == 68.9)

# Ejercicios 7 a 12 · Padrón de tratamiento y pruebas de carga viral
# Las fechas ISO se ordenan como texto. Ambos límites se incluyen en el corte.
padron <- read.csv("datos/padron.csv", stringsAsFactors = FALSE)
cv <- read.csv("datos/cv.csv", na.strings = c("", "NA"), stringsAsFactors = FALSE)
inicio <- "2025-01-01"
corte <- "2025-12-31"

# 7. Conservar un estado por persona
# Después de retirar los movimientos posteriores al cierre y conservar el último
# estado por ID, ¿cuántas personas quedan en el padrón, cualquiera que sea su
# estado?
hasta <- subset(padron, fecha <= corte)
orden <- hasta[order(hasta$fecha, decreasing = TRUE), ]
ultimo <- orden[!duplicated(orden$id), ]
stopifnot(!anyDuplicated(ultimo$id))
nrow(ultimo)
stopifnot(nrow(ultimo) == 120)

# 8. Contar personas en TAR activo
# En la tabla depurada ultimo, ¿cuántas personas siguen en TAR activo en este
# centro al cierre de 2025?
activas <- subset(ultimo, estado == "activo")
table(ultimo$estado)
nrow(activas)
stopifnot(nrow(activas) == 96)

# 9. Definir quién necesita control de carga viral
# De las personas activas, ¿cuántas tienen seis meses completos o más en TAR al
# cierre?
elegibles <- subset(activas, meses_tar >= 6)
nrow(elegibles)
stopifnot(nrow(elegibles) == 80)

# 10. Cruzar los registros y calcular la cobertura
# ¿Qué porcentaje de las personas elegibles tiene al menos un resultado de rutina
# válido en 2025? Redondea a un decimal.
validas <- subset(cv, id %in% elegibles$id &
  fecha >= inicio & fecha <= corte &
  tipo == "rutina" & !is.na(copias) & copias >= 0)
con_cv <- unique(validas$id)
cobertura <- 100 * length(con_cv) / nrow(elegibles)
round(cobertura, 1)
stopifnot(nrow(validas) == 72, length(con_cv) == 64, sum(table(validas$id) == 2) == 8)
stopifnot(nrow(elegibles) - length(con_cv) == 16)
stopifnot(round(cobertura, 1) == 80.0)

# 11. Elegir la última carga viral válida
# Conserva la prueba válida más reciente de cada persona. ¿Cuántas tienen menos de
# 1 000 copias/mL en esa prueba?
orden_cv <- validas[order(validas$fecha, decreasing = TRUE), ]
ultima_cv <- orden_cv[!duplicated(orden_cv$id), ]
stopifnot(!anyDuplicated(ultima_cv$id))
suprimidas <- sum(ultima_cv$copias < 1000)
suprimidas
stopifnot(suprimidas == 56)

# 12. Calcular e interpretar la supresión viral
# Entre las personas con carga viral válida, ¿qué porcentaje cumple el criterio de
# supresión en su última medición? Redondea a un decimal.
supresion <- 100 * suprimidas / nrow(ultima_cv)
round(supresion, 1)
stopifnot(round(supresion, 1) == 87.5)

cat("12 comprobaciones correctas. Datos simulados al cierre de 2025.\n")
cat("Personas en TAR activo =", nrow(activas), "\n")
cat("Cobertura de carga viral =", length(con_cv), "/", nrow(elegibles), "=", cobertura, "%\n")
cat("Supresión viral =", suprimidas, "/", nrow(ultima_cv), "=", supresion, "%\n")
