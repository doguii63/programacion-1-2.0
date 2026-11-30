/* ============ TEMAS 1-4 ============ */
window.TOPICS_A = [
{
  id:"modular", num:"TP 1", icon:"🧩", titulo:"Programación Estructurada y Modular",
  resumen:"Paradigma estructurado (Böhm y Jacopini, Dijkstra y el GOTO), descomposición 'divide y vencerás', módulos, procedimientos y funciones, reglas de ámbito, datos locales/globales y parámetros por valor y por referencia.",
  slides:["Diapositiva de 'preguntas iniciales' del mazo Pitch de Programación Modular","TP1 completo de la cátedra (UNLPam)"],
  links:["https://pitch.com/v/programacin-i---programacin-modular-qfykbv/fa756096-315a-4bde-a3a1-a14c639e44a2"],
  simple:`
  <p><strong>La idea grande:</strong> cuando un problema es chico, lo resolvés de una sola vez. Pero los problemas reales son enormes, así que la estrategia es <em>dividir para conquistar</em>: partís el problema en subproblemas más chicos y resolvés cada uno por separado.</p>
  <p><strong>Programación estructurada</strong> significa escribir el programa para que se entienda: un solo punto de entrada y un solo punto de salida, sin saltos misteriosos (adiós al <code>GOTO</code>, esa instrucción que hacía que el programa parezca un "plato de fideos" donde no sabías dónde empezaba ni terminaba nada). Solo se usan tres estructuras de control: <strong>secuencia</strong> (una instrucción detrás de otra), <strong>selección</strong> (el if) e <strong>iteración</strong> (los bucles).</p>
  <p><strong>Programación modular</strong> es el paso siguiente: cada subproblema se convierte en un <em>módulo</em>, es decir, un pedazo de código con una tarea bien definida. En los lenguajes, esos módulos son <strong>funciones</strong> y <strong>procedimientos</strong>. Las ventajas: podés trabajar en equipo (cada uno hace sus módulos), hacer mantenimiento (cambiás un módulo sin romper los demás) y reutilizar código (escribís una vez, usás mil veces).</p>
  <p><strong>Para imaginarse la memoria:</strong> los <em>datos locales</em> viven "adentro" de un módulo (nadie más los ve) y los <em>datos globales</em> viven "en todo el programa" (todos los ven, y por eso son peligrosos: cualquiera los puede pisar). Los <strong>parámetros</strong> son el mensajero formal entre módulos: en vez de compartir variables globales, los módulos se pasan información por parámetros.</p>`,
  tecnica:`
  <p><strong>Programación estructurada.</strong> Paradigma orientado a mejorar claridad, calidad y tiempo de desarrollo. Se fundamenta en el <strong>teorema de Böhm y Jacopini</strong>: un programa es <em>propio</em> si (1) tiene un único punto de entrada y uno de salida, descartando saltos incondicionales (<code>GOTO</code>); (2) no posee bucles infinitos; (3) toda acción es alcanzable mediante un camino de ejecución. Solo se admiten tres estructuras de control: secuencia, selección e iteración. Los postulados se reforzaron con el escrito de 1968 de Dijkstra, <em>«La sentencia goto, considerada perjudicial»</em>, y a nivel práctico con lenguajes como ALGOL.</p>
  <p><strong>Abstracción y descomposición.</strong> La abstracción representa los objetos relevantes del dominio del problema; la descomposición se basa en el paradigma <em>"Divide y vencerás"</em>: el problema se descompone en subproblemas, cada uno resuelto por un <strong>subalgoritmo</strong> o módulo.</p>
  <p><strong>Módulos.</strong> Un módulo es un trozo de código (conjunto de instrucciones más definiciones de datos) que realiza una tarea lógica determinada, comunicándose con otros módulos y con el programa principal. Características deseables: pequeños y sencillos, legibles, con estructuras de datos y controles adecuados y datos propios. Ventajas de la modularización: trabajo en equipo, mantenimiento independiente y reutilización de código.</p>
  <p><strong>Reglas de ámbito (alcance).</strong> Los <em>efectos colaterales</em> de los sistemas grandes (identificadores duplicados, modificaciones no previstas) se resuelven con ocultamiento de datos y parámetros. Datos <em>locales</em>: definidos dentro de los módulos. Datos <em>globales</em>: definidos en el programa principal. <em>Ocultamiento</em>: todo dato relevante para un módulo debe ocultarse del resto, protegiendo su integridad. El <em>alcance</em> de un identificador es el bloque donde se lo declara; si se redeclara en un bloque interno, este último queda excluido del alcance de la sección exterior.</p>
  <p><strong>Parámetros.</strong> Variables que transfieren información entre módulos. <em>Formales</em>: los de la definición del módulo; <em>actuales</em>: los de la invocación. La correspondencia puede ser <em>posicional</em> (la que usa Pascal: se emparejan por posición, requiriendo igual cantidad y tipos compatibles) o <em>por nombre explícito</em>. Según la dirección del flujo de datos: de entrada, de salida, o de entrada/salida. En Pascal se implementan como:</p>
  <ul><li><strong>Paso por valor</strong> (entrada): el formal recibe una <em>copia</em> del valor del actual; las modificaciones locales no afectan al llamador.</li>
  <li><strong>Paso por referencia</strong> (entrada/salida): se transfiere la <em>dirección de memoria</em> del actual; la variable se comparte y el módulo puede modificarla directamente.</li></ul>
  <p><strong>Funciones.</strong> Toman argumentos y devuelven un resultado <em>en el nombre de la función</em>; su invocación es una expresión (puede aparecer donde se espere un valor). Sintaxis: <code>function nombre(parámetros): tipoResultado;</code></p>
  <p><strong>Procedimientos.</strong> Subalgoritmo que realiza una tarea específica con 0, 1 o N parámetros; toda entrada y toda devolución de resultados ocurre <em>a través de los parámetros</em>, ya que su nombre no queda asociado a ningún resultado. Sintaxis: <code>procedure nombre(parámetros);</code></p>`,
  pseudo:`
<p>Esquema general de un subalgoritmo y ejemplos clásicos de la cátedra (en notación de los TP, con sintaxis Pascal real en los comentarios):</p>
<pre>
// --- FUNCIÓN: devuelve un resultado a través de su nombre ---
FUNCIÓN suma(a, b : ENTERO) : ENTERO       // function suma(a,b: integer): integer;
    DEVOLVER a + b                          // suma := a + b;
FIN_FUNCIÓN

// Uso: la llamada ES una expresión
ESCRIBIR( suma(3, 5) )      // imprime 8
ESCRIBIR( raiz2(16) )       // función como argumento de otra instrucción

// --- PROCEDIMIENTO: tarea específica; entra/sale por parámetros ---
PROCEDIMIENTO llenar(a : ARREGLO; cant : ENTERO)   // procedure llenar(a: arreglo; cant: integer);
VARIABLES
    i : ENTERO
INICIO
    PARA i DESDE 1 HASTA cant HACER
        a[i] ← 0          // inicializa cada posición del vector
    FIN_PARA
FIN_PROCEDIMIENTO

// --- Paso por VALOR vs paso por REFERENCIA ---
PROCEDIMIENTO porValor(x : ENTERO)      // procedure porValor(x: integer);
INICIO
    x ← x + 10      // modifica la COPIA: el llamador no ve el cambio
FIN

PROCEDIMIENTO porReferencia(VAR x : ENTERO)   // procedure porReferencia(var x: integer);
INICIO
    x ← x + 10      // modifica la variable ORIGINAL compartida
FIN

INICIO {programa principal}
    n ← 5
    porValor(n)        // n sigue valiendo 5
    porReferencia(n)   // n ahora vale 15
FIN
</pre>
<p class="muted">Clave para el oral: la <em>función</em> devuelve su resultado en el nombre y se usa dentro de una expresión; el <em>procedimiento</em> ejecuta una tarea y todos sus resultados viajan por parámetros (por referencia si debe devolverlos).</p>`
},
{
  id:"estructuras", num:"TP 2", icon:"📦", titulo:"Estructuras Fundamentales de Datos",
  resumen:"Tipos de datos, estructuras homogéneas y heterogéneas, estáticas y dinámicas, registros y sus campos, anidamiento, sentencia with, tipos subrango y enumerado, conjuntos y arreglos de registros.",
  slides:["Diapositiva de 'preguntas iniciales' del mazo Pitch de Estructuras Fundamentales de Datos","TP2 completo de la cátedra"],
  links:["https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub/bf6e239f-88bc-4454-a826-8a68ba872f12"],
  simple:`
  <p><strong>¿Qué es un tipo de dato?</strong> Es "la forma" de un dato: qué valores puede tomar y qué se le puede hacer. Un <code>integer</code> puede ser -3, 7, 100... y se le puede sumar, restar, etc. A nivel de máquina todo es solo bits (0 y 1); el lenguaje de alto nivel te ahorra pensar en eso.</p>
  <p><strong>¿Por qué necesitamos estructuras?</strong> Porque los tipos simples guardan <em>un solo valor</em>. ¿Cómo guardás los datos de una persona (nombre, DNI, fecha de nacimiento, legajo)? ¿Y de 100 personas? Para eso existen las <strong>estructuras de datos</strong>: conjuntos de variables relacionadas, organizadas.</p>
  <p>Las estructuras se clasifican según dos preguntas:</p>
  <ul>
    <li>¿Todos los datos son del mismo tipo? → <strong>homogénea</strong> (el arreglo: 20 enteros) o <strong>heterogénea</strong> (el registro: un nombre de texto + un DNI numérico).</li>
    <li>¿El tamaño cambia durante la ejecución? → <strong>estática</strong> (se define en compilación y no cambia: arreglos, registros, conjuntos, archivos) o <strong>dinámica</strong> (crece y decrece en ejecución: el tema del TP de punteros).</li>
  </ul>
  <p><strong>El registro</strong> es como una ficha con casilleros: cada casillero (campo) tiene su tipo. Accedés a cada casillero con el punto: <code>alumno.dni</code>. Un casillero puede contener otra ficha completa (anidamiento): <code>alumno.nacimiento.anio</code>. Se puede asignar un registro entero a otro (si son del mismo tipo), pero <em>no</em> compararlos ni leerlos/escribirlos de una sola vez: eso va campo a campo. El <code>with</code> evita escribir el nombre del registro mil veces.</p>
  <p><strong>Subrango:</strong> recortás un tipo ordinal: "quiero enteros solo de -10 a 100". <strong>Enumerado:</strong> inventás un tipo con una lista de nombres: <code>(lunes, martes, miércoles...)</code>. <strong>Conjunto:</strong> una colección de elementos de un tipo base, sin repetidos y sin orden (como el conjunto matemático): se hace con <code>set of</code>, se escribe entre corchetes <code>[1,3,5]</code>, y admite unión (+), intersección (*), diferencia (-) y pertenencia (in), con máximo 256 elementos.</p>
  <p><strong>Combinando todo:</strong> como un arreglo puede tener elementos de cualquier tipo, puede tener <em>registros</em>: un arreglo de registros es la forma natural de guardar, por ejemplo, 100 estudiantes con todos sus datos.</p>`,
  tecnica:`
  <p><strong>Tipo de dato.</strong> Clase de objeto ligada a un conjunto de operaciones para crearlo y manipularlo. Se caracteriza por: un rango de valores posibles, un conjunto de operaciones realizables y su representación interna (a nivel de máquina, una secuencia de bits). Pascal permite <strong>tipos definidos por el usuario</strong> en la sección <code>type</code>, y <strong>tipos estructurados</strong> que conjugan tipos simples en otros más complejos.</p>
  <p><strong>Estructura de datos.</strong> Conjunto de variables (no necesariamente del mismo tipo) relacionadas entre sí; colección de datos caracterizada por su organización y las operaciones definidas sobre ella. Clasificación:</p>
  <ul>
    <li>Según los tipos que la componen: <strong>homogéneas</strong> (todos del mismo tipo) / <strong>heterogéneas</strong> (de distinto tipo).</li>
    <li>Según la memoria utilizada durante la ejecución: <strong>estáticas</strong> (cantidad de elementos fija; el espacio se define en tiempo de compilación y no varía: arreglos, registros, conjuntos, archivos) / <strong>dinámicas</strong> (el número de componentes y la memoria pueden variar durante la ejecución).</li>
  </ul>
  <p><strong>Registro.</strong> Dato estructurado formado por elementos lógicamente relacionados, del mismo o distinto tipo, llamados <em>campos</em>; un campo puede ser de tipo estándar o de otro tipo registro previamente definido. El acceso a un campo se hace <em>calificando</em>: <code>nombre_variable_registro.nombre_campo</code>. <em>Anidamiento:</em> un campo puede ser a su vez otro registro, exigiendo calificación múltiple (<code>reg.regInterno.campo</code>). <em>Operaciones:</em> sobre cada campo valen las de su tipo; sobre el registro completo solo la <strong>asignación</strong> (entre variables del mismo tipo registro). No se permiten comparaciones entre registros completos (la igualdad se evalúa campo a campo) ni lectura/escritura del registro como un todo. La sentencia <code>with</code> permite nombrar el registro una vez y acceder directamente a sus campos.</p>
  <p><strong>Subrango.</strong> Definido a partir de un tipo ordinal especificando límite inferior y superior constantes; es también ordinal y conserva el orden del tipo patrón (ej.: <code>1..10</code>, <code>'a'..'z'</code>, <code>-10..100</code>). Es compatible con su tipo base y admite las mismas operaciones y funciones predefinidas.</p>
  <p><strong>Enumerado.</strong> Conjunto de valores referenciados por identificadores (constantes simbólicas) que el programador lista en la declaración (ej.: <code>coloresPrimarios = (azul, rojo, verde)</code>). Pascal no permite que una constante simbólica aparezca en dos tipos enumerados distintos. Solo admite <strong>asignación y comparación</strong> — no hay E/S sobre enumerados; su fin es dar claridad al código. Funciones predefinidas: las ordinales (<code>ord</code>, <code>succ</code>, <code>pred</code>).</p>
  <p><strong>Conjunto.</strong> Dato estructurado homogéneo cuyas variables almacenan una colección de elementos de un <strong>tipo base ordinal de no más de 256 valores</strong> (char, byte o enumerado), sin copias repetidas. Se construye con corchetes, enumerando valores o rangos con <code>..</code>. Operaciones en Pascal: <strong>unión (+)</strong>, <strong>intersección (*)</strong>, <strong>diferencia (-)</strong> — todas devuelven conjunto — y <strong>pertenencia (in)</strong>, que devuelve boolean. Se inicializa típicamente al conjunto vacío <code>[]</code> o al universal. Dos conjuntos son compatibles si sus tipos base lo son.</p>
  <p><strong>Composición de estructuras.</strong> Los elementos de un arreglo pueden ser de cualquier tipo: es posible construir <strong>arreglos de registros</strong> (p. ej., los datos de 100 estudiantes), estructuras anidadas y estructuras como tipos. Los registros pueden ser <strong>parámetros</strong> de subprogramas (por valor o por referencia) e incluso <strong>resultado de una función</strong>, lo que es clave al codificar funciones que cargan datos en una estructura.</p>`,
  pseudo:`
<p>Declaraciones típicas con registro, arreglo de registros, subrango, enumerado y conjunto (pseudocódigo de la cátedra + Pascal):</p>
<pre>
// --- Registro simple ---
TIPO
    registro: tComplejo                  // type Complejo = record
        REAL : re                        //     re, mi: real;
        REAL : mi                        // end;
    fin_registro

VARIABLES  x : tComplejo

x.re ← 8.5        // calificación: variable.campo

// --- Registro anidado: doble calificación ---
alumno.nacimiento.anio ← 2004

// --- Asignación completa (válida, mismo tipo) ---
alumno2 ← alumno1
// Comparar alumno1 = alumno2  →  NO es válido: comparar campo a campo

// --- Sentencia with ---
CON alumno HACER                    // with alumno do
    nombre ← "Ana"                  // begin
    dni    ← 38456123               //   nombre := 'Ana'; dni := 38456123;
    promedio ← 8.7                  // end;
FIN_CON

// --- Subrango y enumerado ---
TIPO
    tSubrangoEj = -10 .. 100                            // type tSubrangoEj = -10..100;
    tDias      = (lunes, martes, miercoles, jueves, viernes)
    tFinde     = (sabado, domingo)

// --- Conjunto: set of, máximo 256 elementos, tipo base ordinal ---
TIPO
    meses = CONJUNTO DE tMes        // meses = set of mes;
VARIABLES
    Periodo, Cuatrimestre : meses

Periodo      ← [ ]                 // conjunto vacío
Posicion     ← [3, 5, 6, 8]
Cuatrimestre ← [abril..julio]      // rango con ..

// Operaciones de conjuntos
Union       ← Periodo + Cuatrimestre      // unión (+)
Inter       ← Periodo * Cuatrimestre      // intersección (*)
Dif         ← Periodo - Cuatrimestre      // diferencia (-)
SI dato IN Cuatrimestre ENTONCES ...      // pertenencia (in) → boolean

// --- Arreglo de registros: 100 estudiantes ---
TIPO
    registro: tEstudiante
        CADENA : nombre ;  ENTERO : dni ;  REAL : promedio
    fin_registro
    tVector = ARREGLO [1..100] DE tEstudiante
VARIABLES
    estudiantes : tVector
INICIO
    PARA i DESDE 1 HASTA 100 HACER
        LEER(estudiantes[i].nombre, estudiantes[i].dni, estudiantes[i].promedio)
    FIN_PARA
FIN
</pre>
<p class="muted">Trampa de examen: la asignación de registros completos es válida, pero <code>if reg1 = reg2</code> no existe en Pascal — la igualdad se evalúa campo a campo.</p>`
},
{
  id:"punteros", num:"TP 3", icon:"👉", titulo:"Tipos Dinámicos de Datos — Punteros",
  resumen:"Estructuras dinámicas vs estáticas, el tipo puntero, generación (new) y destrucción (dispose) de variables dinámicas, el valor nil, operador @ y punteros a registros y arreglos.",
  slides:["Diapositiva de 'preguntas iniciales' del mazo Pitch de Punteros (Tipos dinámicos de datos)","TP de Tipos Dinámicos de Datos de la cátedra"],
  links:["https://pitch.com/v/programacin-i---punteros-b6t963/386fd16d-42fa-4034-b8d2-29ca7b71d6e2"],
  simple:`
  <p><strong>El problema:</strong> las estructuras estáticas (arreglos, registros) tienen tamaño fijo decidido <em>antes</em> de ejecutar el programa. Pero muchos problemas necesitan estructuras que crecen y encogen <em>mientras</em> el programa corre.</p>
  <p><strong>La solución:</strong> pedir memoria recién cuando se la necesita, durante la ejecución (<em>asignación dinámica de memoria</em>). ¿Y cómo encuentra el programa esa memoria que pidió prestada? Con un <strong>puntero</strong>: una variable especial cuyo valor no es un número ni una letra, sino la <em>dirección de memoria</em> donde vive otro dato. Es como la diferencia entre "la casa" y "la dirección escrita en un papel": el papel no es la casa, pero te dice dónde encontrarla.</p>
  <p><strong>Conceptos clave, en criollo:</strong></p>
  <ul>
    <li>El puntero y el dato apuntado son <em>dos variables distintas</em> con valores distintos.</li>
    <li>Un puntero solo puede apuntar a datos de <em>un solo tipo</em>, el que se declaró (un puntero a caracteres nunca apuntará a enteros). Esto ayuda al compilador a saber cuánta memoria reservar y a mantener la consistencia de tipos.</li>
    <li><code>new(p)</code> = "conseguime memoria para un dato nuevo y guardá su dirección en p". <code>dispose(p)</code> = "ya no lo necesito, liberá esa memoria" (y el puntero queda indefinido).</li>
    <li><code>nil</code> = el puntero que "no apunta a nada". Sirve para cualquier tipo de puntero y se usa para marcar, por ejemplo, el final de una lista.</li>
    <li>El operador <code>@</code> consigue la dirección de una variable ya declarada, sin necesidad de new.</li>
    <li>Sobre punteros casi no hay operaciones: solo <em>asignación</em> y <em>comparación de igualdad</em>. No se pueden leer ni escribir punteros por teclado.</li>
  </ul>
  <p><strong>Punteros a estructuras:</strong> apuntar a un registro o arreglo grande evita copiarlo entero (ahorra memoria y tiempo); con el <code>^</code> se accede al contenido y con el punto se llega a los campos: <code>pDestino^.x := 8;</code></p>`,
  tecnica:`
  <p><strong>Estructuras estáticas vs dinámicas.</strong> Array, registro y conjunto son estructuras <em>fundamentales</em>: sus campos de valores y su representación en memoria quedan fijados durante toda la existencia del programa (variables estáticas). Las <strong>estructuras dinámicas</strong> cambian durante la ejecución; sus componentes son, en cierto modo, estáticos (de tipos fundamentales). Como no es posible asignar una cantidad fija de memoria a una estructura definida recursivamente, se utiliza <strong>asignación dinámica de memoria</strong>: la memoria para cada componente se asigna cuando el componente se crea durante la ejecución. El compilador asigna memoria fija solo para <em>mantener la dirección</em> del componente asignado dinámicamente, no para el componente en sí. Esto obliga a una distinción notacional clara entre <strong>datos y referencias a datos</strong>.</p>
  <p><strong>Definición.</strong> Un <strong>puntero</strong> es una variable que sirve para señalar la posición de memoria en que se encuentra otro dato, almacenando como valor la dirección de ese dato. El tipo puntero es un tipo <em>simple</em>. Notación: <code>type Tp = ↑T</code> — "Tp es puntero a T"; se dice que <strong>Tp está ligado a T</strong>. Esta ligadura (solo puede señalar objetos del tipo declarado) distingue a los punteros de alto nivel de las direcciones del ensamblador y mejora la seguridad mediante redundancia notacional; permite además al compilador conocer cuánta memoria reservar o liberar para el dato apuntado.</p>
  <p><strong>Propiedades.</strong> Una variable puntero ocupa una cantidad de memoria fija, independiente del tipo del dato señalado. Si <code>apCar</code> es de tipo <code>^char</code>, el dato señalado se denota <code>apCar^</code> y es de tipo char. Los valores iniciales del puntero son indefinidos y, además, los objetos señalados <em>ni siquiera existen</em> inicialmente: no hay espacio reservado para ellos. El valor almacenado (una dirección) es dependiente de la arquitectura. No es posible leer ni escribir punteros por teclado; la única operación permitida entre punteros es la <strong>igualdad</strong> (más la asignación).</p>
  <p><strong>Generación y destrucción.</strong> El procedimiento intrínseco <code>new(p)</code>, con p de tipo Tp: crea (asigna memoria para) una variable de tipo T, genera un puntero que referencia esa nueva variable y asigna ese puntero a p; la variable referenciada se denota <code>p↑</code> y es una variable dinámica de tipo T. El procedimiento estándar <code>dispose(p)</code>: libera la memoria asociada a la variable referida (dejándola disponible para otros fines) y deja indefinido el valor del puntero. Principio general: una variable dinámica se crea solo cuando es necesaria y se destruye cuando cumplió su cometido.</p>
  <p><strong>Operaciones.</strong> Sobre el <em>dato apuntado</em>: todas las válidas para su tipo (asignación, lectura, escritura…). Sobre el <em>puntero</em>: asignación y comparación por igualdad. El operador unario <code>@</code> obtiene la dirección de memoria de una variable de programa, permitiendo que un puntero apunte a ella sin invocar a new. La constante predefinida <strong>nil</strong> representa el puntero anulado: es común a cualquier tipo de puntero, pues solo indica que el puntero no apunta a ningún dato.</p>
  <p><strong>Punteros a estructuras y arreglos.</strong> Como los punteros son objetos de tipo simple permiten: la asignación de objetos no simples en un solo paso y la definición de funciones cuyo resultado no es simple. Se usan para punteros a registros o arreglos cuando las estructuras son muy grandes y copiarlas resulta costoso a nivel memoria.</p>`,
  pseudo:`
<p>Declaración, creación, uso y destrucción de variables dinámicas (pseudocódigo de la cátedra + Pascal):</p>
<pre>
// --- Declaración: el circunflejo indica "puntero a" ---
TIPO
    tApuntChar = PUNTERO A CARACTER      // type tApuntChar = ^char;
    ptrint     = PUNTERO A ENTERO        // ptrint = ^integer;
    celda = REGISTRO ... FIN             // record ...
    ptrcelda  = PUNTERO A celda          // ptrcelda = ^celda;

VARIABLES  apCar : tApuntChar

// --- new: crear la variable dinámica ---
new(apCar)        // 1) reserva memoria para un char
                  // 2) apCar queda apuntando a esa celda nueva

// --- Acceso al dato apuntado: puntero^ ---
apCar^ ← 'A'          // apCar^ := 'A';   (el dato es de tipo char)
ESCRIBIR(apCar^)      // operaciones válidas: las del tipo apuntado

// --- Operaciones sobre el PUNTERO (solo estas) ---
q ← p                 // asignación de direcciones (ambos apuntan a lo mismo)
SI p = q ENTONCES ... // comparación de igualdad: única comparación permitida

// --- @: dirección de una variable ya existente (sin new) ---
pEntero ← @contador   // pEntero := @contador;  apunta a una variable declarada

// --- nil: puntero anulado, común a todo tipo de puntero ---
p ← nil               // no apunta a ningún dato

// --- dispose: destruir la variable dinámica ---
dispose(p)            // libera la memoria del dato apuntado
                      // y deja indefinido el valor del puntero

// --- Puntero a registro ---
TIPO  tPunto = REGISTRO  REAL : x ; REAL : y  FIN
      tApPunto = PUNTERO A tPunto
VARIABLES  origen : tPunto ;  pDestino : tApPunto
INICIO
    origen.x ← 7 ;  origen.y ← 8.5     // registro estático
    new(pDestino)
    pDestino^.x ← 8                    // campos del registro dinámico
    pDestino^.y ← 18.4
FIN
</pre>
<p class="muted">Orden mental para el oral: <code>new</code> crea → <code>p^</code> usa → <code>dispose</code> libera; y <code>nil</code> = "no apunta a nada".</p>`
},
{
  id:"listas", num:"TP 3+", icon:"🔗", titulo:"Estructuras Enlazadas: Listas, Pilas y Colas",
  resumen:"Nodos autorreferenciados, listas simples, dobles y circulares, operaciones (insertar, eliminar, recorrer, buscar), pilas LIFO y colas FIFO, implementación estática y dinámica.",
  slides:["Diapositivas del PPT 'Estructuras dinámicas: listas' (listas simples, pilas, colas)","Capítulo 4 'Estructuras Enlazadas' de Programación y Algoritmia (O. R. Bruno)"],
  links:[],
  simple:`
  <p><strong>Del arreglo a la lista:</strong> un arreglo guarda sus elementos en posiciones <em>contiguas</em> de memoria y accedés a cada uno con un índice (estructura <em>indexada</em>). Una <strong>estructura enlazada</strong> rompe eso: los elementos pueden estar <em>dispersos</em> por la memoria, y cada uno "sabe" dónde está el siguiente. Cada elemento es un <strong>nodo</strong> con dos partes: la <em>información</em> y el <em>enlace</em> (la dirección del siguiente nodo). Un puntero especial llamado <code>inicio</code> apunta al primer nodo, y el último nodo apunta a <code>nil</code>. Si <code>inicio</code> apunta a nil, la lista está vacía.</p>
  <p><strong>¿Por qué son tan prácticas?</strong> Por el "enlace dinámico": para insertar o eliminar un valor no hay que mover media memoria como en un arreglo; solo se pide/libera memoria y se rehacen los enlaces de los nodos involucrados. Además el tamaño no está limitado (solo por la memoria disponible) y no se desperdicia espacio. La desventaja: cada nodo gasta memoria extra en el enlace, y para llegar a un nodo hay que recorrer desde el inicio (no hay acceso directo por índice).</p>
  <p><strong>Variedades:</strong> la lista <em>simple</em> avanza en una sola dirección; la <em>doble</em> tiene enlaces al siguiente <em>y</em> al anterior (se puede recorrer en ambos sentidos); la <em>circular</em> hace que el último apunte al primero (se la puede recorrer "en ronda").</p>
  <p><strong>Pila:</strong> estructura donde se agrega y se saca <em>por un solo extremo</em> (la cima), con filosofía <strong>LIFO</strong> — el último que entra es el primero que sale, como una pila de platos. Es la estructura detrás de la <em>pila de activación</em> de la recursividad y del control de llamadas a subprogramas. <strong>Cola:</strong> se inserta por un extremo y se elimina por el otro, filosofía <strong>FIFO</strong> — el primero que entra es el primero que sale, como la fila del banco. Se pueden implementar con memoria estática (arreglos circulares) o dinámica (listas enlazadas).</p>`,
  tecnica:`
  <p><strong>Estructuras indexadas vs. enlazadas.</strong> En una tabla (estructura <em>indexada</em>) las posiciones de memoria son contiguas: el primer elemento lógico coincide con el primero físico y el siguiente lógico se obtiene incrementando el índice; requiere fijar una capacidad máxima en la declaración, con riesgo de quedarse corta o desperdiciar posiciones. En una <strong>estructura enlazada</strong> el primer elemento lógico puede no coincidir con el primero físico y el siguiente lógico no está necesariamente en la posición contigua: cada posición contiene un registro (<strong>nodo</strong>) con al menos dos campos — la información y un indicador que referencia dónde está el siguiente. La estructura necesita además conocer la posición del primer elemento.</p>
  <p><strong>Asignación dinámica.</strong> Una estructura con asignación dinámica es un conjunto homogéneo de elementos que no ocupan posiciones contiguas, pueden aparecer dispersos manteniendo un orden lógico, y se instancian y liberan en tiempo de ejecución. La secuencia se define <em>recursivamente</em>: la secuencia vacía es una secuencia, y un elemento concatenado a una secuencia es otra secuencia; por eso el nodo se define como un <strong>tipo autorreferenciado</strong>: <code>TPNodo = apuntador a Nodo;  Nodo = &lt;dato: TipoInfo; sig: TPNodo&gt;</code> — el campo <code>sig</code> apunta a una estructura de su mismo tipo. El último nodo contiene NULO en <code>sig</code>. Beneficios: no se desaprovecha espacio y el tamaño no está limitado; desventaja: cada elemento destina recursos a referenciar al siguiente.</p>
  <p><strong>Punteros (del capítulo).</strong> Los valores de un tipo apuntador son direcciones de memoria o NULO; no hay literales para punteros. La acción <em>Nuevo</em> reserva espacio para una variable de tipo T y asigna su dirección al puntero (la variable creada es <em>anónima</em>, solo accesible por la dirección); <em>Destruir</em> libera ese espacio, y es buena práctica asignar NULO al puntero después. Diferenciar <code>p↑ ← q↑</code> (iguala <em>contenidos</em>) de <code>p ← q</code> (q y p pasan a apuntar a la <em>misma dirección</em>). Un puntero cuya dirección fue liberada sin reasignarlo es un <strong>apuntador colgante</strong>: acceder a él es un error del programador. Operaciones sobre listas: crearla, recorrerla (parcial o totalmente), insertar en distintos lugares y con criterio variado, localizar un elemento y borrar elementos.</p>
  <p><strong>Pila.</strong> Colección (posiblemente vacía) de elementos de un mismo tipo con inserción y eliminación por un solo extremo; estructura <strong>LIFO</strong> (<em>Last-In, First-Out</em>): los elementos se eliminan en orden inverso al que fueron colocados. Su <strong>signatura</strong> (nombre, parámetros y resultado de cada operación) incluye: <code>PilaVacia</code> (constructora), <code>Apilar</code> y <code>Desapilar</code> (modificadoras), <code>EsPilaVacia</code> y <code>Cima</code> (de consulta; con precondición de pila no vacía). Aplicaciones: implementación de la recursión y del control de flujo de ejecución de programas con subprogramas (cada subprograma se ejecuta completamente antes de retornar al punto de llamada). El extremo operativo se denomina <em>tope</em> o <em>cima</em>.</p>
  <p><strong>Cola.</strong> Lista lineal en la que insertar y eliminar se realizan en <em>extremos diferentes</em>; filosofía <strong>FIFO</strong> (<em>First-In, First-Out</em>). Ejemplos: cola de automóviles en una gasolinera, clientes en una ventanilla, programas en espera de ser ejecutados. Representación: memoria estática (arreglos de tamaño fijo con frente fijo o movible, o representación circular) o memoria dinámica (listas enlazadas).</p>`,
  pseudo:`
<p>Operaciones fundamentales sobre listas simples, pilas y colas (según los algoritmos de la cátedra):</p>
<pre>
// --- Nodo autorreferenciado ---
TIPO
    TPNodo = PUNTERO A Nodo          // type ptr = ^nodo;
    Nodo   = REGISTRO                // nodo = record
        dato : TipoInfo              //     dato: integer;
        sig  : TPNodo                //     sig : ptr;
    FIN_REGISTRO                     // end;

VARIABLES  cabeza, auxiliar : TPNodo
cabeza ← nil        // lista vacía: inicio apunta a nulo

// --- RECORRER la lista ---
auxiliar ← cabeza
MIENTRAS auxiliar ≠ nil HACER         // mientras auxiliar <> nil do
    ESCRIBIR(auxiliar^.dato)
    auxiliar ← auxiliar^.sig          // avanzar al siguiente nodo
FIN_MIENTRAS

// --- INSERTAR AL PRINCIPIO (el nuevo nodo se vuelve la cabeza) ---
// insertar el 2 en la lista 5 → 8
CREAR(auxiliar)                        // new(auxiliar): memoria para el nuevo nodo
auxiliar^.dato ← elemento
auxiliar^.sig  ← cabeza                // el nuevo apunta al que era primero
cabeza ← auxiliar                      // actualizar cabeza

// --- INSERTAR AL FINAL ---
CREAR(auxiliar)
auxiliar^.dato ← elemento
auxiliar^.sig ← nil
SI cabeza = nil ENTONCES
    cabeza ← auxiliar                  // la lista estaba vacía
SINO
    actual ← cabeza
    MIENTRAS actual^.sig ≠ nil HACER   // avanzar hasta el último nodo
        actual ← actual^.sig
    FIN_MIENTRAS
    actual^.sig ← auxiliar             // el último apunta al nuevo
FIN_SI

// --- ELIMINAR un elemento (con punteros anterior y actual) ---
anterior ← cabeza ;  actual ← cabeza
MIENTRAS actual ≠ nil Y actual^.dato ≠ elemento HACER
    anterior ← actual
    actual   ← actual^.sig
FIN_MIENTRAS
SI actual ≠ nil ENTONCES               // lo encontró
    SI actual = cabeza ENTONCES
        cabeza ← actual^.sig           // caso 1: es el primero
    SINO
        anterior^.sig ← actual^.sig    // caso 2: puentea el nodo
    FIN_SI
    DESTRUIR(actual)                   // liberar la memoria del nodo
FIN_SI

// --- PILA (LIFO: todo por el tope) ---
PROCEDIMIENTO apilar(VAR tope : TPNodo; elemento : TipoInfo)
    CREAR(nuevo) ;  nuevo^.dato ← elemento
    nuevo^.sig ← tope ;  tope ← nuevo
FIN

FUNCION desapilar(VAR tope : TPNodo) : TipoInfo
    valor ← tope^.dato
    aux ← tope ;  tope ← tope^.sig     // baja el tope
    DESTRUIR(aux)
    DEVOLVER valor
FIN

// --- COLA (FIFO: insertar por un extremo, eliminar por el otro) ---
PROCEDIMIENTO encolar(VAR frente, final : TPNodo; elemento : TipoInfo)
    CREAR(nuevo) ;  nuevo^.dato ← elemento ;  nuevo^.sig ← nil
    SI frente = nil ENTONCES frente ← nuevo        // cola vacía
    SINO final^.sig ← nuevo FIN_SI
    final ← nuevo
FIN
</pre>
<p class="muted">Dibujo mental: en la inserción al principio, primero el nuevo "mira" al viejo primero (<code>aux^.sig ← cabeza</code>) y después la cabeza "mira" al nuevo. Al revés, se pierde la lista.</p>`
}
];
