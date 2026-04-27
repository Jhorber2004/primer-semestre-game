// ============================================================
// dialogs.js — Todos los diálogos del juego centralizados
// Cada NPC tiene su array de líneas { speaker, text }
// ============================================================

export const dialogs = {

  // ── HISTORIA PRINCIPAL ────────────────────────────────────

  capitulo1_docente: [
    { speaker: 'Dr. Morales', text: 'Bienvenidos al primer semestre de Programación. Soy el Dr. Morales.' },
    { speaker: 'Dr. Morales', text: 'Antes de sentarse... díganme paso a paso cómo lavarían sus manos.' },
    { speaker: 'Alex',        text: '¿Lavar las manos? Eso es fácil, ¿no? Abres el grifo, te enjabonas...' },
    { speaker: 'Dr. Morales', text: '¿Y el jabón lo abriste antes o después del grifo? ¿Los pasos importan?' },
    { speaker: 'Alex',        text: 'Ah... el orden sí importa. Si enjuagas antes de enjabonar, no funciona.' },
    { speaker: 'Dr. Morales', text: 'Exacto. Eso que acaban de describir se llama ALGORITMO. Bienvenidos.' },
  ],

  // ── MINI HISTORIAS: PERSONAJES ESCONDIDOS ─────────────────

  don_fausto: [
    { speaker: 'Don Fausto', text: 'Muchacho, ¿me ayudas? Nunca recuerdo cuántas sillas hay en cada aula.' },
    { speaker: 'Alex',       text: 'Podría anotarlo... pero si cambian de lugar las sillas se daña todo.' },
    { speaker: 'Don Fausto', text: 'Exacto. Necesito guardar el número de forma que pueda cambiarlo fácil.' },
    { speaker: 'Alex',       text: 'En programación eso se llama VARIABLE. Es como una caja con etiqueta.' },
    { speaker: 'Alex',       text: 'La etiqueta es el nombre: "aula_A". El contenido es el valor: 30.' },
    { speaker: 'Alex',       text: 'Si mueves sillas, solo cambias el 30 por 28. El nombre "aula_A" queda igual.' },
    { speaker: 'Don Fausto', text: '¡Ah! O sea que la variable guarda el dato pero yo puedo cambiarlo cuando quiera.' },
    { speaker: 'Don Fausto', text: 'Gracias, muchacho. Ojalá los profesores explicaran así de claro.' },
  ],

  mishel: [
    { speaker: 'Mishel',  text: 'Ugh. Este sistema acepta mi nombre donde debería ir la edad y todo se rompe.' },
    { speaker: 'Alex',    text: '¿Cómo así? ¿Qué pasó exactamente?' },
    { speaker: 'Mishel',  text: 'Puse "Mishel" en el campo edad y el cálculo del promedio dio un error raro.' },
    { speaker: 'Alex',    text: 'Es que los datos no son todos iguales. Hay TIPOS DE DATOS.' },
    { speaker: 'Alex',    text: 'Un nombre es texto (String). Una edad es número entero (Integer).' },
    { speaker: 'Alex',    text: 'Un promedio es decimal (Float). Y algo como "está activo" es verdadero o falso (Boolean).' },
    { speaker: 'Mishel',  text: 'O sea que si mezclo tipos, el programa no sabe cómo operar con ese dato.' },
    { speaker: 'Alex',    text: 'Exacto. Cada tipo tiene operaciones distintas. Por eso el sistema falló.' },
    { speaker: 'Mishel',  text: 'Ya entendí. Los tipos de datos son como categorías con reglas propias.' },
  ],

  tito: [
    { speaker: 'Tito',  text: '...' },
    { speaker: 'Alex',  text: '¿Estás bien?' },
    { speaker: 'Tito',  text: 'Tercer semestre intentando aprobar Programación. Ya perdí la cuenta.' },
    { speaker: 'Alex',  text: '¿Qué te pasa en la materia?' },
    { speaker: 'Tito',  text: 'El profe me hace repetir el mismo ejercicio hasta que lo haga bien. Sin excepción.' },
    { speaker: 'Tito',  text: 'A veces lo repito 20 veces. Es agotador. Mi vida es un bucle.' },
    { speaker: 'Alex',  text: 'Espera... ¡Eso ES un bucle! En programación, un bucle repite algo...' },
    { speaker: 'Alex',  text: '...MIENTRAS una condición no se cumpla. Cuando la cumples, el bucle termina.' },
    { speaker: 'Tito',  text: 'Entonces yo soy el bucle. La condición es: aprobar el ejercicio.' },
    { speaker: 'Alex',  text: 'Técnicamente sí. Y cuando apruebes, el bucle termina para siempre.' },
    { speaker: 'Tito',  text: '...Esto me motivó más que tres semanas de teoría.' },
  ],

};
