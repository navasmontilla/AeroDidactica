<p align="center">
  <img src="docs/img/aerodidactica-logo.svg" width="440"
       alt="AeroDidáctica — simulador académico de flujo. Unizar.">
</p>

Simulador de flujo alrededor de cuerpos bidimensionales, pensado para la docencia de Mecánica de Fluidos y Aerodinámica. Se ejecuta íntegramente en el navegador, sin instalación ni servidor, y permite modificar en tiempo real la geometría, el ángulo de ataque, el número de Reynolds o de Mach y la resolución de la malla, viendo cómo responde el flujo.

**[▶ Abrir el simulador](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html)**

**[🎓 Guía rápida del estudiante (PDF, 6 páginas)](https://navasmontilla.github.io/AeroDidactica/AeroDidactica-guia-rapida.pdf)**

**[📄 Memoria técnica (PDF)](https://navasmontilla.github.io/AeroDidactica/AeroDidactica-memoria.pdf)**

![La herramienta completa: campo de velocidad con líneas de corriente y partículas, distribución de presiones sobre el perfil, gráfica de Cp, perfil de capa límite y coeficiente de fricción, y el panel de controles](docs/img/captura-completa.png)

*NACA 2412 a 8° con pared sin deslizamiento, puntos de remanso y perfil de capa límite. El ángulo, la velocidad, la viscosidad, el Mach y la malla actúan en caliente; cambiar de solver o de geometría reinicia el flujo.*

Resuelve las ecuaciones de **Navier-Stokes incompresibles**, las de **Euler compresibles** o el **flujo potencial** sobre una malla de tipo O **conforme**, ajustada exactamente a la superficie del cuerpo.

## Qué permite hacer

- **En español y en inglés.** Un botón cambia el idioma de toda la herramienta, incluidos los datos descargados.
- **Tres modelos de flujo.** Navier-Stokes incompresible, Euler compresible o flujo potencial sobre la misma malla, y pared con o sin deslizamiento.
- **Seis geometrías.** Perfil NACA de 4 dígitos, perfil de Joukowski, placa plana de espesor variable, perfil supersónico en diamante, cilindro y proyectil, cada una con sus parámetros propios.
- **Ver el flujo.** Líneas de corriente, partículas, trazador pasivo inyectado con el ratón y mapas de velocidad, presión, presión total, vorticidad, Mach local, schlieren numérico o compresión-expansión p∇·v.
- **Medir.** Distribución de Cp sobre el cuerpo, perfil de capa límite y punto de separación, puntos de remanso detectados automáticamente, circulación frente a Kutta-Joukowski, momento de cabeceo respecto al cuarto de cuerda y centro de presiones, polar Cl-α, series temporales con una sonda, balance en volumen de control, ecuación de Bernoulli a lo largo de líneas de corriente, corte lineal de cualquier variable a lo largo de un segmento y arranque impulsivo con el vórtice de arranque frente a la función de Wagner.
- **Cilindro giratorio.** Efecto Magnus con giro ΩR/U∞ entre −3 y 3: sustentación, par y potencia de giro en Navier-Stokes, circulación impuesta en potencial, y la supresión de la calle de Kármán.
- **Disco actuador** (solvers de Euler y potencial). Teoría de cantidad de movimiento de una hélice o una turbina: empuje y potencia, teorema de Froude, rendimiento propulsivo y límite de Betz, con el volumen de control y Bernoulli para los balances integrales. En Euler es una placa permeable con salto de presión, calculada sobre la malla; en potencial, el modelo ideal, con la estela limitada por dos láminas de vorticidad libres, que reproduce el límite de Betz, con una vista de hasta 100 diámetros y un volumen de control en forma de tubo de corriente para los balances de clase.
- **Transformación de Joukowski.** El círculo del plano z y el perfil del plano ζ, con el mismo flujo en los dos: se arrastra el centro del círculo y el perfil cambia al momento. Incluye la condición de Kutta y la solución exacta junto a la de cada solver.
- **Ala finita.** Línea sustentadora de Prandtl con los datos del perfil calculado: alargamiento, estrechamiento y torsión, ángulo inducido, resistencia inducida y eficiencia.
- **Cálculo rápido.** Solvers en C compilados a WebAssembly, unas catorce veces más rápidos por celda en Euler que la versión en JavaScript, con Euler en un hilo aparte y mallas de hasta 512 × 204 celdas.
- **Recorrer regímenes.** Desde la estela adherida y la calle de Kármán hasta el Mach crítico, la onda de choque en el extradós y la onda de proa supersónica.
- **Llevarse el resultado.** Figuras en PNG, datos en CSV, el campo completo en VTK para ParaView y un enlace que reproduce exactamente el caso.

![NACA 2412 a M = 0,85: zona supersónica y onda de choque en el extradós](docs/img/captura-euler.png)

*Régimen transónico: la zona amarilla es supersónica y la caída brusca de Cp marca la onda de choque.*

## Documentación

| Página | Contenido |
|---|---|
| [1. Modelos matemáticos y numéricos](docs/01-modelo.md) | Ecuaciones, generación de malla, discretización, condiciones de contorno, núcleo en C |
| [2. Guía de uso](docs/02-uso.md) | Controles, visualizaciones, herramientas de análisis y las 44 actividades docentes con su enlace |
| [3. Casos de validación](docs/03-validacion.md) | Comparación con la bibliografía y con solución analítica, orden de convergencia, gráficas |
| [4. Limitaciones y trabajo futuro](docs/04-limitaciones.md) | Qué no modela, errores conocidos, mejoras pendientes |

## Instalación

Ninguna. Se abre `aerodidactica.html` en un navegador de escritorio.

Este repositorio se publica con GitHub Pages desde la rama `main` y la carpeta raíz, de modo que el simulador queda accesible en `https://navasmontilla.github.io/AeroDidactica/aerodidactica.html` sin ningún otro paso.

## Compilar el núcleo

No hace falta para usar la página, que ya lo lleva dentro. Si se modifica `fuentes/nucleo.c` (los solvers de Navier-Stokes y Euler en C) o `fuentes/puente.js` (su conexión con la página), `sh fuentes/compila.sh` lo compila con clang y lo incrusta en `aerodidactica.html`. Después conviene ejecutar `validacion/regresion/equivalencia.js`, que lo compara con la versión de referencia en JavaScript.

## Estado de la validación

Resumen de lo contrastado con datos publicados, con el detalle en la [página de validación](docs/03-validacion.md):

| Caso | Acuerdo |
|---|---|
| Cilindro, Navier-Stokes, Re = 20 a 100 | bueno (Cd dentro del rango publicado; St un 3 % bajo) |
| Placa plana frente a Blasius, Re = 2000 | muy bueno (perfiles colapsan; arrastre de fricción +3,4 %) |
| NACA 0012, Navier-Stokes, Re = 1000 | bueno (Cl y Cd a pocos puntos porcentuales) |
| Cilindro, Euler supersónico, M = 2 y 3 | muy bueno en la presión de remanso (< 0,5 %); sin carbunclo; onda de proa un 7 % por delante de la correlación de Billig |
| NACA 0012, Euler transónico, M = 0,8 | bueno en las ocho mallas (Cl +0,6 % y Cd +3,3 % en la 192 × 68; −0,8 % y 0 % en la 384 × 136) |
| Posición del choque transónico | convergencia interna verificada; comparación cualitativa |
| Euler subsónico (paradoja de d'Alembert) | deficiente en las mallas habituales (arrastre espurio de 0,003 en la 128 × 51); por debajo de 0,001 en las finas |
| Pared con deslizamiento, Navier-Stokes | razonable tras corregir el término de curvatura |
| Cilindro, flujo potencial | exacto (Cl y Cd nulos a precisión de máquina; error de Cp en la pared del 0,05 % en la malla media, orden 1,2–1,5) |
| Perfiles, flujo potencial | muy bueno (pendiente de sustentación a 0,4–1,6 % de la teoría; α₀ a 0,07°) |
| Perfil de Joukowski, flujo potencial | excelente (Cl a menos del 0,1 % de la solución exacta desde la malla 128 × 46, con espesor y curvatura) |
| Ala finita | exacta en el ala elíptica; a 0,02 % en C_L y 0,07 % en C_D,i de un cálculo independiente en otras 100 alas |
| Diamante supersónico, M = 1,5 – 3 | excelente (ángulo del choque a 0,3° del diagrama θ-β-M; Cl y Cd a 0,5 % de choque-expansión) |
| Proyectil supersónico | bueno (Cp de remanso a 0,5–1,7 % de Rayleigh-Pitot; onda de proa coherente con Billig; 3 % de entropía numérica en la pared) |
| Arranque impulsivo, NACA 0012 | muy bueno (Cl(t) dentro del 1–2,3 % de Wagner; circulación total conservada al 0,3 %) |
| Volumen de control, balance de fuerzas | muy bueno en sustentación (0,2 % frente a la pared); el arrastre de perfiles fuselados, un 5–15 % alto por cancelación numérica |
| Volumen de control, balance de energía | coherente en los tres modelos de flujo: el residuo de Navier-Stokes es disipación numérica (baja con la malla); en Euler transónico se cumple Oswatitsch al 9 % |
| Bernoulli a lo largo de líneas de corriente | muy bueno (pérdida de presión total en choques normal y oblicuo a 0,4 % y 0,05 % de la teoría) |
| Corte lineal | muy bueno (cilindro potencial: velocidad a 0,5 % de la exacta junto a la pared; choque oblicuo del diamante: posición exacta y salto de presión a 0,3 % de la teoría) |
| Cilindro giratorio (efecto Magnus) | muy bueno en sustentación (Re = 100: Cl y Cd a menos del 0,5 % de Kang et al.; Re = 200 y 1000: a un 2–4 %); giro que apaga la estela como en la bibliografía; arrastre a giro alto sin referencia concluyente |
| Disco actuador | excelente en hélice (velocidad en el disco a menos del 0,2 % de la teoría compresible de Rankine-Froude) y en turbina hasta C_T ≈ 0,6 (< 1 %); en turbina muy cargada frena menos el fluido (3,6 % cerca del óptimo de Betz), por la mezcla numérica de la estela; el volumen de control recupera el empuje dentro del 2 % |
| Disco actuador en flujo potencial | excelente: converge a la teoría de Rankine-Froude en todo el rango (≤ 0,03 %), reproduce el máximo de Betz, y un cálculo independiente lo confirma; el volumen de control recupera empuje y potencia dentro del 0,1 %, y el tubo de corriente muestra la convergencia a los balances de clase al alejar las caras |

Todos los casos pueden repetirse con los scripts de [`validacion/`](validacion), que abren la propia página en un navegador sin interfaz; los resultados están en [`datos/`](datos).

## Advertencia

Es una herramienta **didáctica**. El flujo es bidimensional y laminar, sin modelo de turbulencia, y con mallas gruesas la viscosidad numérica no es despreciable. Los coeficientes que ofrece son orientativos y no deben usarse como datos de diseño.

## Autoría

<img src="docs/img/logo-eupt.png" alt="Escuela Universitaria Politécnica de Teruel" height="52"> &nbsp;&nbsp; <img src="docs/img/logo-dctmf.png" alt="Departamento de Ciencia y Tecnología de Materiales y Fluidos" height="52">

A. Navas Montilla · P. Vallés Oliván

Departamento de Ciencia y Tecnología de Materiales y Fluidos · Escuela Universitaria Politécnica de Teruel · Universidad de Zaragoza

## Licencia

- **Código** (el simulador `aerodidactica.html`, `fuentes/`, `validacion/` y los scripts `.py`): [GNU General Public License v3.0](LICENSE) (`GPL-3.0-only`).
- **Documentación** (la carpeta `docs/`, los datos de `datos/`, la memoria técnica, la guía rápida del estudiante y la presentación): [Creative Commons Atribución-CompartirIgual 4.0 Internacional](LICENSE-docs.txt) (`CC-BY-SA-4.0`).

En la práctica, cualquiera puede usar, copiar, traducir y modificar AeroDidáctica, también con fines comerciales, si cita a los autores y distribuye las versiones modificadas con la misma licencia; en el caso del código, junto con su código fuente. Las figuras y los datos que cada usuario obtiene con el simulador son suyos.

**No están cubiertos por estas licencias** los logotipos de la Universidad de Zaragoza, de la Escuela Universitaria Politécnica de Teruel y del Departamento de Ciencia y Tecnología de Materiales y Fluidos, que pertenecen a sus titulares: una versión modificada no debe usarlos sin su permiso. La tipografía Barlow tiene su propia licencia, la SIL Open Font License 1.1.

El software se ofrece **sin garantía de ningún tipo**. Para citarlo, ver [`CITATION.cff`](CITATION.cff).

## Uso de IA generativa

AeroDidáctica se ha desarrollado con **Claude Opus 5.5** (Anthropic), un modelo de inteligencia artificial generativa, que se ha utilizado en la programación del simulador, la preparación y ejecución de los casos de validación, el análisis de resultados y la redacción de la documentación, la memoria y las presentaciones.

Los autores han guiado el desarrollo de forma muy exhaustiva en todas sus fases: han fijado los objetivos docentes, los modelos físicos y los métodos numéricos, han decidido qué casos validar y frente a qué referencias, han planteado las actividades y han revisado los resultados y los textos. Asumen la responsabilidad sobre su contenido.

Además, la herramienta y su documentación se han sometido a una **validación cruzada externa** con otra herramienta de IA, independiente de la utilizada en el desarrollo, que auditó el código, los métodos, la validación publicada y la documentación. Sus hallazgos se comprobaron uno a uno, se corrigieron los errores confirmados y se repitió después la validación completa. Una segunda pasada, sobre la versión corregida, encontró cuatro errores más y varias fragilidades, tratados del mismo modo ([errores corregidos](docs/04-limitaciones.md)).
