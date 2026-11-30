/* ============ TEMAS 5-8 ============ */
window.TOPICS_B = [
{
  id:"recursividad", num:"TP 4", icon:"🌀", titulo:"Recursividad",
  resumen:"Definición y condiciones del subprograma recursivo, recursividad directa e indirecta, recursividad vs. iteración, recursión infinita, método de las tres preguntas y pila de activación.",
  slides:["Diapositiva de 'preguntas iniciales' del mazo Pitch de Recursividad","TP4 completo de la cátedra"],
  links:["https://pitch.com/v/programacin-i---recursividad-kg3ski/bd37e472-e740-48fd-bb8f-632cc5f86cd7"],
  simple:`
  <p><strong>La idea en una frase:</strong> un subprograma que se llama a sí mismo para resolver una versión <em>más chica</em> del mismo problema, hasta llegar a un caso tan fácil que se resuelve sin llamarse.</p>
  <p><strong>¿Para qué sirve?</strong> Cuando un problema tiene la misma forma en pequeño que en grande. Por ejemplo, el factorial: <code>n! = n · (n-1)!</code> — para calcular el factorial de 5 necesitás el factorial de 4, para el de 4 el de 3... hasta el factorial de 1, que ya sabés que es 1 (¡ahí frenás!). Ese "caso fácil" es la <strong>condición de corte</strong>. Si no existe, o nunca se alcanza, caés en una <strong>recursión infinita</strong> (bucle infinito).</p>
  <p><strong>Las tres condiciones</strong> para que un subprograma sea recursivo (y funcione):</p>
  <ul>
    <li>Se llama a sí mismo.</li>
    <li>Tiene una o varias condiciones de corte que se alcanzan de forma segura.</li>
    <li>En cada llamada el problema se reduce de tamaño.</li>
  </ul>
  <p><strong>¿Cómo me fío de que anda?</strong> Con el <em>método de las tres preguntas</em>: ¿hay caso base y funciona? ¿cada llamada es de un caso más pequeño? ¿la solución es correcta para los casos no-base?</p>
  <p><strong>¿Qué pasa adentro de la máquina?</strong> Cada llamada se "apila" en la <strong>pila de activación</strong>: cada llamada guarda su frame (datos locales + en qué línea iba). Como es una pila, lo último que entró es lo primero que se resuelve; cuando una llamada termina, se libera su frame y el control vuelve al que la llamó. Por eso la recursión consume más memoria y tiempo que un bucle: cada llamada tiene su costo. <strong>Directa</strong> es cuando la función se llama a sí misma; <strong>indirecta</strong>, cuando f llama a g, que eventualmente vuelve a llamar a f.</p>
  <p><strong>¿Recursión o iteración?</strong> Toda solución recursiva puede escribirse iterativamente. Si las dos son igual de fáciles, ganá la iterativa (más rápida y menos memoria). Pero hay problemas con naturaleza recursiva (árboles, listas, Hanoi) donde la versión recursiva es mucho más clara.</p>`,
  tecnica:`
  <p><strong>Definición.</strong> Técnica de resolución de problemas que consiste en reducir un problema complejo en subproblemas del mismo formato que el original, cuya repetida división conduce a casos sencillos explícitamente resueltos; la posterior recomposición reconstruye la solución del problema inicial. Es aplicable cuando el problema puede dividirse en problemas más pequeños con el mismo formato que el original y el desmenuzamiento conduce a un caso sencillo de solución conocida — la <strong>condición de corte</strong> — desde el cual se recorre el camino inverso. Si la condición de corte no se alcanza, el algoritmo cae en un bucle infinito. (Aho, 1988: herramienta que permite expresar soluciones a problemas evolutivos, donde un módulo puede invocarse a sí mismo.)</p>
  <p><strong>Subprograma recursivo.</strong> Cumple tres condiciones: (1) se llama a sí mismo; (2) tiene una o varias condiciones de corte que se alcanzan de forma segura para todos los problemas iniciales admisibles; (3) en cada llamada se hace una reducción del problema principal a uno de menor tamaño. El cuerpo del subalgoritmo invoca al propio subalgoritmo para resolver "una versión más pequeña" del problema, y existe un caso (o varios) resolvible directamente sin llamada recursiva.</p>
  <p><strong>Método de las tres preguntas.</strong> Verificación intuitiva de un algoritmo recursivo: <em>Caso-Base</em> — ¿existe una salida no recursiva y el subalgoritmo funciona correctamente para ella?; <em>Más-pequeño</em> — ¿cada llamada recursiva se refiere a un caso más pequeño del problema original?; <em>Caso-General</em> — ¿es correcta la solución en los casos no base? Se corresponde con el <strong>principio de inducción</strong> matemático: se supone verificada la propiedad para N-1, se demuestra para N, y basta comprobarla para un N pequeño (N=1) para que valga para cualquier N.</p>
  <p><strong>Tipos.</strong> <em>Directa:</em> el subprograma contiene una sentencia que se invoca a sí mismo. <em>Indirecta:</em> f invoca a g, que a su vez invoca (eventualmente) de nuevo a f.</p>
  <p><strong>Recursividad vs. iteración.</strong> La iteración usa una estructura <em>repetitiva</em>; la recursión, una estructura de <em>selección</em>. Ambas implican repetición, pero la recursión invoca repetidamente al mecanismo de llamadas a funciones, con tiempo suplementario por llamada y memoria extra; existe un límite de llamadas dependiente de la memoria — superarlo produce <strong>desbordamiento (overflow)</strong>. La iteración ocurre dentro de una misma función, sin esas operaciones suplementarias. Toda función recursiva puede transformarse en iterativa, a veces usando estructuras alternativas (pilas) para almacenar cálculos parciales y valores de variables locales. Criterio de elección: usar recursión cuando conduce a soluciones más legibles y el problema posee naturaleza recursiva; sustituirla por iteración cuando el consumo de tiempo y memoria es decisivo, y en particular cuando distintas llamadas recursivas producen los mismos cálculos.</p>
  <p><strong>Pila de activación.</strong> Estructura con tope y fondo; cada elemento es código más datos; solo puede extraerse el del tope. Al comenzar el programa se crea la pila y se apila el frame del programa principal, que guarda los datos declarados y el <strong>contador de programa</strong> (la línea en ejecución). Cada invocación a un procedimiento o función asigna un nuevo frame que permanece en la pila hasta terminar su ejecución; entonces se libera y el módulo invocante retoma el control. Es también la causa de la recursión infinita: llamadas recursivas sucesivas sin alcanzarse la condición de corte agotan la pila.</p>`,
  pseudo:`
<p>Esquema general y ejemplos canónicos (factorial del TP, potencia, Fibonacci):</p>
<pre>
// --- Esquema general de todo algoritmo recursivo (según la cátedra) ---
SI condición_de_terminación ENTONCES     // caso base
    tomar acción final y terminar
SINO
    tomar acción que se acerque a la solución
    llamada_recursiva(...)               // problema más pequeño
FIN_SI

// --- Factorial (Pascal de la cátedra) ---
FUNCIÓN factorial(num : ENTERO) : ENTERO   // function factorial(num: integer): integer;
INICIO
    SI num = 1 ENTONCES
        factorial ← 1            // caso base: aseguramos que tenga salida siempre
    SINO
        factorial ← num * factorial(num - 1)   // caso general: se reduce
    FIN_SI
FIN

// Traza de factorial(4) — qué se apila:
//   factorial(4) → 4 * factorial(3)
//     factorial(3) → 3 * factorial(2)
//       factorial(2) → 2 * factorial(1)
//         factorial(1) → 1            ← caso base: se alcanza el tope
// se desapila en orden inverso: 1 → 2 → 6 → 24

// --- Potencia b^n (ejercicio del TP) ---
//   b^n = 1           si n = 0      (caso base)
//   b^n = b · b^(n-1) si n > 0      (caso general)
FUNCIÓN potencia(b, n : ENTERO) : ENTERO
INICIO
    SI n = 0 ENTONCES DEVOLVER 1
    SINO DEVOLVER b * potencia(b, n - 1) FIN_SI
FIN

// --- Suma de los primeros n naturales ---
FUNCIÓN sumatoria(n : ENTERO) : ENTERO
INICIO
    SI n = 0 ENTONCES DEVOLVER 0
    SINO DEVOLVER n + sumatoria(n - 1) FIN_SI
FIN
</pre>
<p class="muted">Para la traza del oral: dibujá la pila bajando (llamadas) y subiendo (retornos). El resultado se reconstruye en el camino inverso, desde el caso base.</p>`
},
{
  id:"ordenacion", num:"TP 5", icon:"🔢", titulo:"Ordenación y Búsqueda",
  resumen:"Conceptos de clave y orden, métodos directos (inserción, selección, burbuja) e indirectos (Shell, QuickSort), análisis de eficiencia (peor/mejor/promedio), búsqueda secuencial y binaria.",
  slides:["Diapositiva de 'preguntas iniciales' del mazo Pitch de Ordenamiento y Búsqueda","TP5 completo de la cátedra"],
  links:["https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww/d088f42f-5e4e-441f-bd19-f3f246d2c958"],
  simple:`
  <p><strong>Ordenar</strong> es acomodar un conjunto de datos según un criterio (creciente, decreciente, alfabético) con respecto a un campo elegido: la <strong>clave</strong>. Ejemplo cotidiano: la guía telefónica, ordenada alfabéticamente por nombre.</p>
  <p><strong>No existe "el mejor método"</strong>: depende de la estructura de los datos, de cuántos elementos sean y de si ya vienen más o menos ordenados. Por eso conviene conocer varios:</p>
  <ul>
    <li><strong>Inserción directa:</strong> como ordenar cartas de la baraja en la mano — tomás cada elemento y lo insertás en su lugar correcto dentro de la parte ya ordenada.</li>
    <li><strong>Selección directa:</strong> en cada pasada buscás el más chico de lo que queda desordenado y lo intercambiás con la primera posición libre. En cada pasada, un elemento queda en su lugar definitivo.</li>
    <li><strong>Burbuja (intercambio directo):</strong> comparás elementos vecinos y los intercambiás si están mal ordenados; en cada pasada el más grande "flota" hasta su posición (como una burbuja). Con la mejora de "si una pasada no cambia nada, ya terminé", es más rápido.</li>
    <li><strong>Shell (indirecto):</strong> mejora la inserción comparando elementos que están a saltos de distancia (K = n/2, luego n/4... hasta llegar a 1); cuando el salto es 1, ya está casi ordenado y la inserción trabaja poco.</li>
    <li><strong>QuickSort (indirecto, recursivo):</strong> elegís un <em>pivote</em>, ponés los menores a un lado y los mayores al otro, y repetís recursivamente con cada mitad. Es el más rápido; la elección del pivote es crítica (si las particiones quedan desbalanceadas, empeora).</li>
  </ul>
  <p><strong>Búsqueda:</strong> la <em>secuencial</em> recorre la lista elemento a elemento hasta encontrar (o no) el valor — sirve para cualquier lista, pero es lenta. La <em>binaria</em> exige la lista <strong>ordenada</strong>: mirá el elemento del medio, decidí en qué mitad está el buscado, y repetí dividiendo el espacio a la mitad cada vez — es logarítmica, muchísimo más eficiente.</p>
  <p><strong>Cómo se comparan:</strong> contando comparaciones (C) y movimientos (M) según el tamaño n, en el peor caso (aleatorio), el mejor caso (ya ordenado) y el caso promedio.</p>`,
  tecnica:`
  <p><strong>Conceptos.</strong> La ordenación dispone un conjunto de datos en algún orden respecto de uno de sus campos: la <strong>clave</strong>. Una lista está en orden ascendente por la clave k si <code>i &lt; j implica k[i] ≤ k[j]</code>. No existe el "mejor" método: depende de la estructura de los datos y del número de elementos.</p>
  <p><strong>Clasificación de los métodos.</strong> (1) Según la estructura: <em>ordenación interna</em> (los elementos caben en memoria principal; ej.: arrays) / <em>externa</em> (datos en almacenamiento externo; ej.: archivos). (2) Según el número de elementos: <em>métodos directos</em> (trabajan sobre la totalidad de los elementos durante todo el proceso; eficientes para n &lt; 100) / <em>indirectos</em> (dividen el total en grupos y procesan por grupos). (3) <em>Estabilidad:</em> un método es estable si el orden relativo de dos ítems con la misma clave no se altera. (4) <em>Método base:</em> economía de memoria — las permutaciones deben hacerse <em>in situ</em>, dentro del propio array. Las tres categorías de base: inserción, selección e intercambio.</p>
  <p><strong>Análisis.</strong> Eficiencia medida por el número de comparaciones C y movimientos M, en función de n. Tres estados: <em>peor caso</em> (ítems desordenados aleatoriamente), <em>mejor caso</em> (ya ordenados, nada por hacer) y <em>caso promedio</em> (promedio de ambos).</p>
  <p><strong>Inserción directa.</strong> Análogo a ordenar cartas por orden alfabético: insertar cada elemento en su posición correcta de una lista ya ordenada. La secuencia se divide en destino (a1…a(i-1), ordenada) y origen (ai…an): desde i=2 se toma xi de la secuencia origen y se inserta en el sitio apropiado de la destino, comparándolo con los anteriores aj y desplazándolos a la derecha mientras aj &gt; xi. Dos condiciones de terminación: encontrar un aj con clave menor que xi, o alcanzar el extremo izquierdo. Peor caso: comparaciones tantas como elementos; mejor caso: una comparación por pasada y 2 movimientos fijos (ya ordenado).</p>
  <p><strong>Selección directa.</strong> En la pasada i: seleccionar el ítem de clave mínima entre los n−i+1 desordenados e intercambiarlo con el i-ésimo. Se necesitan n−1 pasadas. Peor caso: (n−1)+(n−2)+…+2+1 comparaciones y 3(n−1) movimientos (3 por intercambio). Mejor caso: mismas comparaciones, 3 fijos por pasada.</p>
  <p><strong>Intercambio directo (burbuja).</strong> Se comparan pares de ítems adyacentes (desde j=n hasta i) e intercambian si no están en orden; en cada pasada un ítem queda en su posición — las claves mayores "ascienden como burbujas". Peor caso: n(n−1)/2 comparaciones y 3n(n−1)/2 movimientos. Mejor caso: comparaciones n−i por pasada, 0 movimientos. Mejoras admitidas: (1) controlar si hubo cambio en una pasada — se necesita una pasada completa sin intercambios para terminar; (2) alternancia de la dirección de dos pasadas consecutivas (ítems grandes y pequeños llegan antes a su posición).</p>
  <p><strong>Método Shell.</strong> Inserción con <em>incrementos decrecientes</em>: ordena subgrupos de elementos separados K unidades (el <em>intervalo</em>), con inserción directa en cada subgrupo; se reduce K (típicamente a la mitad, comenzando con N/2) hasta llegar a 1, momento en que todo el arreglo se ordena con inserción directa. Los t incrementos h1…ht cumplen ht = 1 y h(i+1) &lt; hi; <em>el último incremento debe ser 1</em>. Su análisis de eficiencia es un problema aún no resuelto.</p>
  <p><strong>QuickSort (C. A. Hoare).</strong> El más eficiente y veloz de los métodos de ordenación interna; mejora del intercambio directo basado en que los intercambios a distancias largas son más efectivos. Algoritmo: elegir un <strong>pivote</strong>; reubicar los demás elementos a cada lado (menores / mayores); la lista queda en dos sublistas; repetir <em>recursivamente</em> mientras cada sublista tenga más de un elemento. La elección del pivote determina el balance de las particiones: (1) primer elemento — bien con entrada aleatoria, deficiente (O(n²)) si está ordenada o parcialmente ordenada; (2) pivote aleatorio — más seguro, pero generar números aleatorios de calidad es costoso; (3) <em>mediana de 3</em> — T[i], T[j] y T[(i+j) div 2]: evita eficientemente el peor caso. Eficiencia logarítmica: el número de pasadas es del orden de log n.</p>
  <p><strong>Búsqueda.</strong> Operación que localiza un elemento dentro de una estructura de datos; el valor buscado es la clave. <em>Secuencial o lineal:</em> recorrer la lista elemento a elemento desde el primero, comparando con la clave, hasta encontrarlo o inspeccionar toda la lista; devuelve la posición o un indicador de fracaso (-1). Como la lista no está ordenada, hay igual probabilidad de encontrar el valor en el primer o en el último elemento: consumo excesivo de tiempo. <em>Binaria o dicotómica:</em> aplica "divide y vencerás" — examina el elemento central; si no es el buscado, determina en qué mitad está según sea mayor o menor, y repite con esa sublista hasta agotarla (sublista de longitud uno). Muy eficiente (orden <strong>logarítmico</strong> frente al <strong>lineal</strong> de la secuencial) pero con condición excluyente: la lista debe estar ordenada, lo que a veces agrega el esfuerzo previo de ordenar. Existe un tercer método (hash o por conversión de claves) para registros y archivos, fuera de los objetivos del curso.</p>`,
  pseudo:`
<p>Codificación de los cinco métodos y las dos búsquedas (pseudocódigo según los procedimientos Pascal de la cátedra):</p>
<pre>
// --- INSERCIÓN DIRECTA ---
PROCEDIMIENTO insercion(VAR a : VECTOR; prim, ult : ENTERO)
VARIABLES i, j, x
INICIO
    PARA i DESDE prim+1 HASTA ult HACER
        x ← a[i] ;  j ← i-1              // x es el elemento a insertar
        MIENTRAS (j ≥ prim) Y (x < a[j]) HACER
            a[j+1] ← a[j]                // desplazar a la derecha
            j ← j - 1
        FIN_MIENTRAS
        a[j+1] ← x                       // insertar en su hueco
    FIN_PARA
FIN

// --- SELECCIÓN DIRECTA ---
PARA actual DESDE 1 HASTA n-1 HACER
    mas_pequeno ← actual
    PARA j DESDE actual+1 HASTA n HACER
        SI a[j] < a[mas_pequeno] ENTONCES mas_pequeno ← j FIN_SI
    FIN_PARA
    INTERCAMBIAR(a[actual], a[mas_pequeno])   // 3 movimientos
FIN_PARA

// --- INTERCAMBIO DIRECTO (BURBUJA) ---
PARA i DESDE n HASTA 2 (decreciente) HACER
    PARA j DESDE 1 HASTA i-1 HACER
        SI a[j] > a[j+1] ENTONCES        // comparar adyacentes
            INTERCAMBIAR(a[j], a[j+1])   // la burbuja asciende
        FIN_SI
    FIN_PARA
FIN_PARA

// --- SHELL (inserción con incrementos decrecientes) ---
h ← 1 ;  REPETIR h ← 3*h + 1 HASTA h > n
REPETIR
    h ← h DIV 3                          // reducir el intervalo
    PARA i DESDE h HASTA n-1 HACER
        v ← a[i] ;  j ← i
        MIENTRAS (j ≥ h) Y (a[j-h] > v) HACER
            a[j] ← a[j-h] ;  j ← j - h   // inserción con salto h
        FIN_MIENTRAS
        a[j] ← v
    FIN_PARA
HASTA h = 1                              // el último incremento es 1

// --- QUICKSORT (recursivo, pivote mediana de 3 / elemento central) ---
PROCEDIMIENTO quicksort(l, h : ENTERO)
    SI l ≥ h ENTONCES SALIR FIN_SI       // sublista de 1: caso base
    i ← l ;  j ← h ;  mid ← (l + h) DIV 2
    MIENTRAS i ≤ j HACER
        MIENTRAS a[i] < a[mid] HACER i ← i + 1 FIN_MIENTRAS
        MIENTRAS a[j] > a[mid] HACER j ← j - 1 FIN_MIENTRAS
        SI i ≤ j ENTONCES INTERCAMBIAR(a[i], a[j]); i ← i+1; j ← j-1 FIN_SI
    FIN_MIENTRAS
    SI l ≤ j ENTONCES quicksort(l, j) FIN_SI   // recursión en cada sublista
    SI i ≤ h ENTONCES quicksort(i, h) FIN_SI
FIN

// --- BÚSQUEDA SECUENCIAL (devuelve posición o -1) ---
FUNCIÓN buscar(a, t, n) : ENTERO         // t: clave buscada, n: tamaño
    PARA i DESDE 1 HASTA n HACER
        SI a[i] = t ENTONCES DEVOLVER i FIN_SI
    FIN_PARA
    DEVOLVER -1                          // sin éxito
FIN

// --- BÚSQUEDA BINARIA (requiere arreglo ORDENADO) ---
FUNCIÓN busquedaBinaria(a, t, n) : ENTERO
    inf ← 1 ;  sup ← n
    MIENTRAS inf ≤ sup HACER
        medio ← (inf + sup) DIV 2
        SI a[medio] = t ENTONCES DEVOLVER medio
        SINO SI a[medio] < t ENTONCES inf ← medio + 1
             SINO sup ← medio - 1 FIN_SI FIN_SI
    FIN_MIENTRAS
    DEVOLVER -1
FIN
</pre>
<p class="muted">Tabla mental de eficiencia (peor caso): inserción/burbuja/selección ≈ n² comparaciones; Shell y QuickSort ≈ n·log n. Burbuja con bandera de cambio se detiene si una pasada no intercambia.</p>`
},
{
  id:"archivos", num:"TP 6", icon:"💾", titulo:"Archivos",
  resumen:"Almacenamiento externo, concepto de archivo, tipos de acceso y de flujo, archivos de texto vs. binarios, secuenciales y de acceso aleatorio, y sintaxis Pascal: assign, reset, rewrite, append, seek, EOF.",
  slides:["Diapositiva de 'preguntas iniciales' del mazo Pitch de Archivos","TP6 completo de la cátedra"],
  links:["https://pitch.com/v/programacin-i---archivos-inhbhc/be0cbde1-8ea0-4a3f-bda6-997ea3e3a080"],
  simple:`
  <p><strong>¿Por qué archivos?</strong> Todo lo que guardás en variables vive en la RAM... y la RAM es <em>volátil</em>: cuando el programa termina o apagás la máquina, se pierde. Para guardar datos de forma permanente hay que ir al <strong>almacenamiento secundario</strong> (discos, pendrives, CD): es más lento que la RAM (mucho: la RAM es unas 100.000 veces más rápida — nanosegundos vs. milisegundos), pero conserva la información.</p>
  <p><strong>¿Qué es un archivo?</strong> Una colección de elementos <em>todos del mismo tipo</em> (es homogénea, como un arreglo) guardada en un dispositivo secundario. Es además <strong>dinámica</strong>: su tamaño no se conoce en tiempo de compilación y puede variar durante la ejecución — "potencialmente infinita", limitada solo por el espacio del medio físico.</p>
  <p><strong>Cómo se clasifican:</strong></p>
  <ul>
    <li>Por el <em>flujo de datos</em>: de entrada (se lee), de salida (se escribe), de entrada/salida (ambos).</li>
    <li>Por el <em>contenido de cada byte</em>: de <strong>texto</strong> (solo ciertos valores; hay bytes especiales como el fin de archivo) o <strong>binarios</strong> (cualquier valor; para guardar enteros, reales, imágenes...).</li>
    <li>Por el <em>acceso</em>: <strong>secuenciales</strong> (como las cintas: para llegar al registro n hay que pasar por los n-1 anteriores) o de <strong>acceso aleatorio/directo</strong> (se salta a cualquier registro por su posición — tan rápido como lo permita el disco).</li>
    <li>Por la <em>longitud de registro</em>: variable, constante (típico de binarios con registros record) o mixta.</li>
  </ul>
  <p><strong>El ciclo de vida siempre es el mismo:</strong> vincular el archivo físico con un nombre lógico dentro del programa (<code>assignfile</code>) → abrir (<code>reset</code> para leer, <code>rewrite</code> para escribir desde cero, <code>append</code> para agregar al final) → leer/escribir → cerrar (<code>CloseFile</code>). Con <code>seek</code> se mueve el puntero a cualquier registro; <code>EOF</code> avisa si se llegó al final.</p>
  <p><strong>Texto vs. binario, en criollo:</strong> en un archivo de texto cada línea lleva una marca de fin de línea automática (y su significado depende del sistema operativo); en un binario no existen líneas: los bytes se copian tal cual desde la memoria al disco, por eso es más rápido y el contenido solo "cobra sentido" cuando el programa lo lee e interpreta.</p>`,
  tecnica:`
  <p><strong>Motivación.</strong> Array, registros y conjuntos tienen cardinalidad finita y son estructuras <em>internas</em> (memoria principal). La memoria es volátil aunque de acceso muy rápido; para conservar datos se recurre al <strong>almacenamiento externo/secundario</strong> (discos rígidos, cintas, CD, pendrives), más lento en el acceso: el tiempo de acceso a RAM es del orden de nanosegundos (10⁻⁹ s) y al disco rígido, de milisegundos (10⁻³ s) — aproximadamente 100.000 veces más lento. Los discos acceden por dos coordenadas físicas (posición radial de la cabeza + rotación del disco); las cintas solo tienen una coordenada, lo que dio origen al acceso secuencial.</p>
  <p><strong>Definición.</strong> Un <strong>archivo</strong> es una estructura de datos que guarda en un dispositivo de almacenamiento secundario una colección de elementos todos del mismo tipo (colección de registros semejantes). Es estructuralmente homogénea y <em>dinámica</em>: su tamaño no se conoce en tiempo de compilación y puede variar durante la ejecución — su cardinalidad es "potencialmente infinita", limitada solo por el espacio físico. Se organizan como <em>secuencias de datos mediante concatenación</em>. Pascal se apoya en el sistema operativo para enviar y recibir información: el programa referencia <em>indirectamente</em> al archivo físico mediante un <strong>archivo lógico</strong>, y antes de trabajar debe establecerse el enlace entre ambos.</p>
  <p><strong>Tipos de acceso.</strong> (1) Según la dirección del flujo: de entrada, de salida, de entrada/salida. (2) Según los valores permitidos a cada byte: de <em>texto</em> (solo ciertos rangos; bytes con significado especial, p. ej. 0x1A marca fin de archivo — en modo texto no se lee más allá de ese byte) / <em>binarios</em> (todos los valores; el fin se detecta por otro mecanismo, típicamente guardando la longitud). (3) Según el acceso: <em>secuenciales</em> (imitan las cintas magnéticas) / <em>de acceso aleatorio</em> (lecturas y escrituras en cualquier punto). (4) Según la longitud de registro: variable (cada byte como registro, marcas de fin — p. ej., retorno de línea en textos), constante (registros de tamaño fijo; en Pascal, tipo record) o mixta. Combinaciones típicas: texto secuencial de registro variable (archivos de texto) y acceso aleatorio binario de registro constante (bases de datos).</p>
  <p><strong>Operaciones básicas.</strong> Vincular el archivo físico con el nombre lógico; abrir para procesamiento; cerrar; leer (inspeccionar la secuencia); escribir (construir, agregar o modificar la secuencia).</p>
  <p><strong>Archivos secuenciales.</strong> La información solo puede leerse y escribirse desde el principio. Características: (1) la escritura de nuevos datos siempre se hace al final; (2) para leer una zona concreta hay que avanzar — si está antes de la zona actual, reposicionar el puntero al principio; (3) solo pueden abrirse para lectura <em>o</em> escritura, nunca ambos a la vez. Es una sucesión de registros almacenados consecutivamente: para acceder al registro n es obligatorio pasar por los n−1 anteriores. El último registro contiene una <strong>marca de fin de archivo</strong>, detectable con la función <code>EOF</code>. Este tipo se corresponde con los archivos de texto.</p>
  <p><strong>Archivos de acceso aleatorio (organización directa).</strong> El orden físico no se corresponde con el lógico: los datos se acceden directamente mediante su posición relativa. Ventajas: lectura/escritura de registros en cualquier orden y posición; acceso muy rápido. Inconvenientes: hay que programar la relación contenido–posición y pueden existir huecos libres entre registros. Los binarios son más rápidos que los de texto porque la imagen binaria de cada registro se copia directamente de memoria a disco (en texto todo se convierte hacia/desde ASCII, lo que insume tiempo). Pascal soporta el <em>archivo de registros</em>: abierto el archivo, se lee o escribe un registro o se posiciona en cualquiera de ellos mediante el <strong>puntero de archivo</strong> (al abrir, apunta al registro 0). Toda lectura o escritura mueve el puntero al registro siguiente; <code>seek()</code> lo mueve a la posición solicitada.</p>
  <p><strong>Texto vs. binario.</strong> Los archivos de texto contienen líneas con marca de fin de línea agregada automáticamente (p. ej., al usar writeln); los binarios no están divididos en líneas. La marca de fin de línea depende del S.O. (DOS/Windows/OS-2: retorno de carro + avance de línea, x'0D0A'). Al leer texto, el fin de línea del S.O. se convierte en indicador de fin de cadena; al escribir, se emite el carácter apropiado — manejo transparente al usuario. En un binario no hay conversiones: los caracteres de fin de línea se leerían como cualquier otro carácter, y las únicas marcas presentes son las que el programador codifica. Un binario puede contener texto, pero este no se considera dividido en líneas; solo al leerlo el programa cobran sus datos significado.</p>
  <p><strong>Sintaxis Pascal (Lazarus).</strong> Declaración: <code>variable_x: TextFile</code> (texto) o <code>variable_x: File of record_cualquiera</code> (binario). Vinculación: <code>assignfile(fd,'prueba.txt')</code> (con path). Apertura: <code>reset(fd)</code> para lectura, <code>rewrite(fd)</code> para escritura, <code>append(fd)</code> para agregar/editar. Cierre: <code>CloseFile(fd)</code>. Escritura: texto → <code>write/writeln(fd, …)</code>; binario → <code>write(fd, registro)</code>. Lectura: texto → <code>read/readln</code>; binario → <code>read(fd, registro)</code>. Utilidades: <code>FilePos</code> (posición del puntero), <code>EOF</code> (marca de fin), <code>seek(fd,3)</code> (posiciona el puntero — el cuarto registro), <code>Erase</code> (borra), <code>DeleteFile</code> (elimina por nombre), <code>FileSize</code> (tamaño en bytes), <code>Truncate</code> (trunca a un tamaño).</p>`,
  pseudo:`
<p>Ciclo completo de trabajo con archivos de texto y binarios (según la sintaxis de la cátedra):</p>
<pre>
// --- Declaración ---
VARIABLES
    fd : TEXTO                     // fd: TextFile;          archivo de texto
    fb : ARCHIVO DE tRegistro      // fb: File of tRegistro; archivo binario

// --- TEXTO: mostrar en pantalla el contenido de un archivo ---
assignfile(fd, 'TEXTO.TXT')        // 1) vincular archivo físico ↔ nombre lógico
reset(fd)                          // 2) abrir para LECTURA
MIENTRAS NO eof(fd) HACER          // 3) leer hasta la marca de fin de archivo
    readln(fd, linea)
    ESCRIBIR(linea)
FIN_MIENTRAS
CloseFile(fd)                      // 4) cerrar

// --- TEXTO: escritura ---
rewrite(fd)                        // abrir para escritura (desde cero)
writeln(fd, 'texto de prueba')     // escribe una línea CON fin de línea
append(fd)                         // abrir para AGREGAR al final
writeln(fd, 'otra línea')
CloseFile(fd)

// --- BINARIO: grabar registros ---
TIPO tVenta = REGISTRO fecha; monto; nroTarjeta; cuotas; local FIN
VAR  fb : ARCHIVO DE tVenta ;  v : tVenta
INICIO
    assignfile(fb, 'ventas.dat')
    rewrite(fb)                    // crear archivo binario
    PARA cada venta HACER
        write(fb, v)               // escribe el registro completo
    FIN_PARA
    CloseFile(fb)

    // --- BINARIO: lectura secuencial ---
    reset(fb)
    MIENTRAS NO eof(fb) HACER
        read(fb, v)                // lee un registro; el puntero avanza solo
        procesar(v)
    FIN_MIENTRAS

    // --- BINARIO: acceso aleatorio ---
    seek(fb, 3)                    // saltar al 4º registro (índice 3)
    read(fb, v)                    // leerlo directamente
    pos ← FilePos(fb)              // posición actual del puntero
    tam ← FileSize(fb)             // tamaño en bytes
    CloseFile(fb)
FIN
</pre>
<p class="muted">Regla mnemónica: <code>reset</code> = leer, <code>rewrite</code> = crear/escribir desde cero, <code>append</code> = agregar al final; y todo archivo que se abre, se cierra con <code>CloseFile</code>.</p>`
},
{
  id:"voraces", num:"Diaz.", icon:"🤑", titulo:"Algoritmos Voraces (Gredy)",
  resumen:"Esquema voraz para problemas de optimización: candidatos, solución factible, función de selección, compleabilidad y optimalidad. Ejemplos: cambio de monedas y problema de la mochila (fraccionaria).",
  slides:["Presentación 'Algoritmos Voraces' (18 diapositivas, completa)"],
  links:[],
  simple:`
  <p><strong>La idea en una frase:</strong> resolver el problema "de a un paso", eligiendo en cada paso <em>lo que parece mejor en ese momento</em>, sin arrepentirse ni mirar el futuro. De ahí lo de "voraz": se come la mejor opción disponible ya, sin pensar en las consecuencias.</p>
  <p><strong>Se usa para problemas de optimización</strong>, que tienen tres ingredientes: una entrada de n <em>candidatos</em> (las monedas disponibles, los objetos para la mochila...), una <em>solución factible</em> (un subconjunto de candidatos que cumple las restricciones) y una <em>solución óptima</em> (la factible que maximiza o minimiza la función objetivo).</p>
  <p><strong>Cómo trabaja, paso a paso:</strong></p>
  <ul>
    <li>Arranca con el conjunto de escogidos vacío.</li>
    <li>En cada paso intenta agregar "el mejor" de los no escogidos, usando una <strong>función de selección</strong> con algún criterio (que puede coincidir o no con la función objetivo).</li>
    <li>Se fija si el conjunto sigue siendo <em>completable</em> (que pudiéramos llegar a una solución agregando más candidatos). Si no lo es, rechaza el último candidato y no lo vuelve a considerar; si lo es, lo incorpora para siempre.</li>
    <li>Termina cuando el conjunto es una <em>solución</em>. El algoritmo es <strong>correcto</strong> solo si esa solución es siempre óptima — ¡y esta es la trampa!: a veces el voraz devuelve una solución buena pero no la mejor.</li>
  </ul>
  <p><strong>Ejemplo del cambio de monedas:</strong> para devolver un importe con la menor cantidad de monedas, la función de selección es "tomá siempre la moneda de mayor valor que entre". <strong>Ejemplo de la mochila:</strong> podés llevar objetos fraccionables; de las tres estrategias posibles (mayor beneficio total, menor peso, o mejor <em>beneficio por unidad de peso</em>), la óptima es la tercera. Las otras dos también son voraces... pero no óptimas: el ejemplo perfecto de que "ser voraz" no alcanza, hay que ser voraz <em>con el criterio correcto</em>.</p>`,
  tecnica:`
  <p><strong>El esquema voraz.</strong> Uno de los esquemas más simples y utilizados; típicamente empleado para problemas de <strong>optimización</strong>, caracterizados por: una entrada de tamaño n que son los <em>candidatos</em> a formar parte de la solución; un subconjunto de esos n candidatos que satisface ciertas restricciones, llamado <em>solución factible</em>; y la necesidad de obtener la solución factible que maximice o minimice una cierta <em>función objetivo</em>: la <em>solución óptima</em>. Ejemplos: secuencia óptima de procesamiento de tareas, camino mínimo en un grafo, problema de la mochila, mínimo número de monedas para un cambio.</p>
  <p><strong>Funcionamiento.</strong> El esquema procede por pasos: inicialmente el conjunto de candidatos escogidos es vacío; en cada paso se intenta añadir a los escogidos "el mejor" de los no escogidos — <em>sin pensar en el futuro</em> — mediante una <strong>función de selección</strong> basada en algún criterio de optimización (puede ser o no la función objetivo). Tras cada paso se verifica si el conjunto seleccionado es <strong>completable</strong> (si añadiendo más candidatos puede llegarse a una solución); si no es completable, se rechaza el último candidato elegido y no se vuelve a considerar; si lo es, se incorpora y permanece siempre. Tras cada incorporación se comprueba si el conjunto resultante es una <em>solución</em>; el algoritmo termina al obtener una solución. <strong>El algoritmo es correcto si la solución encontrada es siempre óptima.</strong></p>
  <p><strong>Problema del cambio en monedas.</strong> Devolver una cantidad de pesos con el menor número de monedas, dados un conjunto de tipos de monedas válidas (con cantidad suficiente) y un importe a devolver. Sus elementos voraces: <em>candidatos</em> — cada moneda de los diferentes tipos usables; <em>solución</em> — un conjunto de monedas cuyo valor total es igual al importe; <em>completable</em> — la suma de las monedas escogidas no supera el importe; <em>función de selección</em> — elegir si es posible la moneda de mayor valor entre las candidatas; <em>función objetivo</em> — minimizar el número total de monedas usadas.</p>
  <p><strong>Problema de la mochila (fraccionaria).</strong> n objetos fraccionables y una mochila de capacidad C; el objeto i tiene peso pᵢ y, si se mete una fracción xᵢ (0 ≤ xᵢ ≤ 1), se obtiene beneficio bᵢ·xᵢ. El peso total no puede superar C y se busca maximizar el beneficio total. La pregunta clave es cuál es el mejor candidato (mejor función de selección): <em>primera estrategia</em> — elegir el objeto de mayor beneficio total: la mochila se llena muy rápidamente con poco beneficio; <em>segunda</em> — elegir el que menos la llene (menor peso): puede elegirse un objeto de poco beneficio solo porque pesa poco; <em>tercera</em> — tomar siempre el objeto de mayor <strong>beneficio por unidad de peso</strong>: esta es la óptima. Los algoritmos resultantes de las dos primeras estrategias también son voraces, pero <em>no calculan la solución óptima</em>.</p>`,
  pseudo:`
<p>Esquema genérico voraz (de las diapositivas) y sus dos aplicaciones canónicas:</p>
<pre>
// --- ESQUEMA GENÉRICO VORAZ (de las diapositivas de la cátedra) ---
FUNCIÓN voraz(C : CONJUNTO) : CONJUNTO    // C: todos los candidatos
VARIABLES
    S : CONJUNTO        // S: conjunto donde se construye la solución
    x : candidato
INICIO
    S ← ∅
    MIENTRAS (NO solución(S)) Y (C ≠ ∅) HACER
        x ← elemento de C que maximiza seleccionar(x)   // función de selección
        C ← C - {x}                                     // se retira de candidatos
        SI completable(S ∪ {x}) ENTONCES
            S ← S ∪ {x}                                 // se incorpora para siempre
        FIN_SI
        // si no es completable: rechazado, no se reconsidera
    FIN_MIENTRAS
    SI solución(S) ENTONCES DEVOLVER S
    SINO DEVOLVER "no hay solución" FIN_SI
FIN
// Correcto ⟺ la solución encontrada es SIEMPRE óptima

// --- CAMBIO EN MONEDAS (M25, M10, M5, M1) ---
FUNCIÓN cambia(importe : NATURAL; valor : VECTOR[moneda] DE NATURAL) : VECTOR[moneda]
VARIABLES cambio : VECTOR[moneda] DE NATURAL
INICIO
    PARA TODO mon EN moneda HACER cambio[mon] ← 0 FIN_PARA
    PARA mon DESDE M25 HASTA M1 HACER          // de mayor a menor denominación
        MIENTRAS valor[mon] ≤ importe HACER
            cambio[mon] ← cambio[mon] + 1       // tomar la moneda "vorazmente"
            importe ← importe - valor[mon]
        FIN_MIENTRAS
    FIN_PARA
    DEVOLVER cambio
FIN

// --- MOCHILA FRACCIONARIA: estrategia óptima = beneficio por unidad de peso ---
FUNCIÓN mochila(C : REAL; p, b : VECTOR[1..n] DE REAL) : VECTOR[1..n] DE REAL
VARIABLES x : VECTOR[1..n] DE REAL   // fracción de cada objeto metida
INICIO
    PARA i DESDE 1 HASTA n HACER x[i] ← 0 FIN_PARA
    pesoLibre ← C
    // función de selección: maximizar b[i]/p[i]
    MIENTRAS (queda objeto sin considerar) Y (pesoLibre > 0) HACER
        i ← objeto de mayor b[i]/p[i] no considerado
        SI p[i] ≤ pesoLibre ENTONCES
            x[i] ← 1 ;  pesoLibre ← pesoLibre - p[i]   // entra entero
        SINO
            x[i] ← pesoLibre / p[i] ;  pesoLibre ← 0   // entra una fracción
        FIN_SI
    FIN_MIENTRAS
    DEVOLVER x        // beneficio total = Σ b[i]·x[i]
FIN
</pre>
<p class="muted">Idea para el oral: la diferencia entre las estrategias de la mochila demuestra que la clave del esquema voraz no es "ser voraz", sino <em>elegir bien la función de selección</em> que garantiza optimalidad.</p>`
}
];
