# Encuesta de la clase — Laboratorio 2

Programación Integrativa de Componentes Web · Unidad 2: React.

## Ejecución

Node.js 22.12+ (rama 22) o 24+. Ejecutar en la raíz:

```bash
npm install
npm run lint
npm run build
npm run dev
```

Abrir la URL que indica Vite (habitualmente http://localhost:5173).

## Cambios

- 03-08: eventos onChange en radios y textarea; onClick para borrar.
- 03-09: useState y progreso derivado; texto vacío o espacios no cuentan.
- 03-10: App es dueño de answers; checked/value bajan y onAnswer sube. Actualización inmutable con spread.
- 03-11: Panel genera su identificador con useId y conserva su nombre accesible.
- 03-12/13: comprobaciones manuales con Elements y React Developer Tools pendientes.

Se conservan las preguntas, estilos y tres paneles originales. No hay rutas ni map. Registro y Administración siguen siendo formularios visuales, sin funcionalidad nuevas.

## Pruebas manuales pendientes

1. Al iniciar: 0 de 3, botón deshabilitado.
2. Elegir una opción en cada pregunta y escribir texto: 3 de 3.
3. Cambiar una opción: sigue en 3 de 3. Vaciar el texto: 2 de 3.
4. Borrar: radios desmarcados, texto vacío, 0 de 3 y botón deshabilitado.
5. En Elements > Accessibility, comprobar los nombres Registro, Preguntas y Administración.
6. En Components, seleccionar App y desplegar State con las tres respuestas. Revisar las props de ChoiceOption.
7. Comprobar consola, lint y build. Tomar las dos capturas reales solicitadas.

## Declaración de uso de IA

Se uzo la ia para la creacion de css y tambien puedo explicar mi codigo 
