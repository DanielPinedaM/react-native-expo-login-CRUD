# 🛑 Antes de Empezar

Se que es un texto largo, pero agradezco muchisimo tu tiempo leyendo, porque esto va permitir demostrarte mis conocimientos. Trate de ser lo mas consiso posible, pero es complejo resumir demasiado temas que son muy tecnicos.

En programación no existe una respuesta correcta o incorrecta, siempre existen diferentes formas de resolver el mismo problema. Esto es una justificación basado en mis conocimientos.

Muchas gracias por tu tiempo

# Sustentacion de ¿Porque Use Estas Tecnologias (Librerias) Frontend y no Otras?

Esta no es la lista completa de todas tecnologias. Es la lista de las librerias mas importantes:

- **Native Wind:** React Native no permite usar Tailwind directamente, toca usar Native Wind. Use Native Wind porque tiene clases de utilidad (utility classes), esto significa que si tienes conocimiento en CSS, cada clase de CSS tiene su equuivalente en Tailwind. Ejemplo: En CSS se escribe `display: flex ` y en Tailwind se escribe `<View className="flex">`

- **CSS:** No hace falta usar Sass, porque CSS ya tiene
  - [CSS Nesting](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Nesting) el codigo de CSS se puede anidar de forma nativa. Ejemplo:

```CSS
.parent {
  color: blue;

  .child {
    color: red;
  }
}
```

- [CSS custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/--*). Ejemplo:

```CSS
:root {
  --spacing: 16px;
}

.button {
  padding: var(--spacing);
}
```

Estas son 2 de las principales razones por las que se decide usar Sass y no CSS, pero en versiones mas nuevas de CSS, se empezo a implementar funciones que antes solamente estaban en Sass

- **React Native Reusables (RNR):** React Native Reusables (RNR) es para React Native y su equivalente en la web es shad cn. Puedes tener shad cn en la web (Next js o Vite) y en movil React Native Reusables, asi tus componentes (codigo) de UI son similares, ademas es compatible con Native Wind. No uso elementos nativos porque seria _reinventar la rueda_. Usar una libreia de UI me permite abstraer logica, la libreria ya se encarga de crear los componentes y de manejar los estados, yo solo tengo que usar los componentes de UI, usar estilos nativos implica tener que "programar a mano" una libreria de UI. Otra razon de porque la uso es porque es lo mas balanceado que hay entre una libreria que es totalmente Headless y una libreria de UI muy opinionada, es decir, por ejemplo modificar los estilos de [Material UI](https://mui.com/) se puede, pero es complejo y si usas una libreria totalmente Headless como Headless UI https://headlessui.com/ vas a enfrentarte con el problema de tener que escribir muchos estilos manualmente. React Native Reusables (RNR) es un punto medio: Tiene estilos por defecto pero permite editarlos facilmente usando Native Wind

- Expo File-based routing: Es similar al [Next.js app router](https://nextjs.org/docs/app/api-reference/file-conventions/page), permite organizar las rutas (navegacion) basado en el sistema de archivos

* TypeScript: Es el estandar de facto actual para todas las aplicaciones en backend y frontend modernas, permite saber los tipos de datos de los estados y las prios, si usara JavaScript tendria que "adivinar" los tipos de datos

* React Hook Form: Es mas facil hacer validaciones y manejar formularios con React Hook Form porque abstrae la logica de los formularios que normalmente escribirias manualmente usando solo formularios controlados con `use state`.

* **`expo-image-picker`:** Esta libreria si la use, pero esto lo explico mas detallado en "# ¿Que no hice por falta de tiempo?"

- `expo-secure-store` y AsyncStorage. Esto lo explico mejor en el titulo "## 5. El JWT token se genera en frontend y no en backend"

- **zustand:** Es un manejador global de estado, el codigo es mas simple que el de Redux y `useContext`. En Zustand creas una funcion, la exportas y usas el estado global donde lo necesites, no tienes que crear un `provider` de `useContext()` ni un `reducer` de Redux.

# ¿Como arrancar proyecto?:

Usar:

- los scripts (comandos) del package.json

- Node.js version 24.18.0. Usar una version diferente puede dar errores

## ¿Como usar CSS y Native Wind?

Esto es mala practica:
Tener en un mismo componente CSS y Native Wind porque los estilos se sobrescriben devido a la [especificidad de CSS](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Specificity)

Lo correcto es CSS para estilos globales en css\global.css y Native Wind para estilos de componentes.

# Funcionalidades Extra que hice y que NO estan definidas en la prueba

## 1. Use Axios

- No use fetch porque no tiene interceptors

- No use react query porque agrega complejidad. Sin embargo, si necesitas cachear las peticiones HTTP, es una muy buena opcion, pero para estea prueba no es necesario

La razon de usar Axios es la siguiente:

Use interceptors para estandarizar el formato de respuesta de la API, hice que todas los endpoints sin importar si son Internal APIs (Servicio interno / First-Party) o External APIs (Servicio externo / Third-Party) siempre respondan con este contrato (tipo de dato):

```TS
export interface ApiResponse<T = unknown> {
  success: boolean;
  status: number;
  message: string;
  data: T;
}
```

Separe las responsabilidades de los interceptos:

- ✅ **interceptor de peticion HTTP exitosa:** `core\http\interceptors\success-response.interceptor.ts`

- ❌ **interceptor de peticion HTTP erronea:** `core\http\interceptors\error-response.interceptor.ts`

Hice que el error "se traga". Esto significa que NO tienes que escribir try catch para llamar la API, en su lugar usar if (success)

Ejemplo basico:

**ANTES**

```TSX
 useEffect(() => {
    const loadUsers = async () => {
      try { // estas repitiendo codigo (try catch) en cada endpoint que uses
        const response = await axios.get('https://randomuser.me/api/0.8/?results=10');

        setUsers(
          // ...
        );
      } catch (error) { // error puede ser cualquier tipo de dato, no se sabe exactamente que es
        console.error(error);
      }
    };

    loadUsers();
}, []);
```

**DESPUES de refactorizar**

```TSX
 useEffect(() => {
    const loadUsers = async () => {
      const { success, status, message, data } = await httpClient.get('https://randomuser.me/api/0.8/?results=10');

      if (!success) { // aqui estoy usando early return pattern
        console.error('❌ [Users.tsx] loadUsers: ', { status, message });

        return;
      }

      setUsers(
        // ...
      );
    };

    loadUsers();
  }, []);
```

**Razon:**
Cuando escribes `try catch (error)`, ese `error` puede ser "lo que sea", porque error en TypeScript no tiene un tipo de dato extrictor, puede ser `unknown`, pero en realidad nunca sabes con sertesa total que es `error`

En cambio con la interface ApiResponse estas seguro de que toda la respuesta HTTP siempre esta tipada y todos los enpoints siempre siguen un estandar

Ademas, evitas llegar la app de `try catch` el codigo. Es mas limpio usando `if (success)` con early return

**Aclaracion:**
Esto no es totalmente estricto, try catch puede ser una buena alternativa como solucion rapida, y funciona, porque hace parte del lenguajde de programacion JavaScript, no quiere decir estrictamente que try catch este mal , quiere decir que try catch se puede mejorar usando `interface ApiResponse`

## 2. Error Handling: Interceptor de Axios con manejo global de errores

Permite que tengas un manejo global de errores, es decir, escribes una sola vez el codigo y se aplica a toda la app, no tienes que estar validando en cada una de las peticoione shttp lo mismo, en vez de validar un unauthenticated en cada una de las peticiones HTTP, lo haces una sola vez en el interceptor

Hice los siguientes handler de errores que corresponden a los principales HTTP status:

- **core\http\handlers\forbidden-error.handler.ts**

- **core\http\handlers\not-found-error.handler.ts**

- **core\http\handlers\server-error.handler.ts**

- **core\http\handlers\too-many-requests-error.handler.ts**

- **core\http\handlers\unauthenticated-error.handler.ts**

## 3. Loader global

Esta en `core\http\interceptors\loader.interceptor.ts`

Es muy comun llenar de use state booleanos la aplicacion para mostrar y ocultar icono de cargando

Yo hice un loader interceptor global con un contador. Esto significa que hay un interceptor encargado de contar el numero de peticiones HTTP activas, cuando las peticiopnes htttp >= 0 entonces si se muestra el loader, caso contratio no hay peticiones HTTP entonces se oculta el loader

La razon de usar un contador y no un use state booleano es que el use state booleano se vuelve complejo de usar cuando tienes varias peticiones en paralelo como por ejemoplo con un promsie all, tener el contador te garantiza contar las peticiones sin estar pensando en tonde tienes que hacer el us estate true o false para ocultar y mostrar loader

**Aclaracion**
Esto tiene una limitacion.

El icono de loader funciona, siempre se muestra cuando hay peticiones HTTP activas, el problema es que el icono de cargando bloquea la UI porque tiene un position fixed, por eso es que por ejemplo cuando entras a YouTube ves skeleton en vez de un icono de carga

## 4. Early return

Basicamente hace que no tenga que anidar un if else else if, en vez de eso uso if (condicion) return

Aplique este patron al consumir la api en la funcion `loadUsers`

## 5. Feature architecture

Separe las funcionalidades por Features en vez de meter todo en la carpeta components

Revisa [esta imagen](https://x.com/midudev/status/1774813205937664190) que lo explica mejor

## 6. El JWT token se genera en frontend y no en backend

El JWT expira despues de 1 hora, es un valor arbitrario, no quise darle muchas "vueltas" a este asunto

`expo-secure-store` sirve para guardar el Token JWT y cifrar los datos. Es para datos sensibles

El JWT lo genero en el frontend usando la libreria [jose](https://www.npmjs.com/package/jose) en `features\auth\jwt.service.ts`, esto en una app de produccion real es mala practica porque es suceptible a ataques "hackeo", lo hago de forma intencional, lo correcto seria que el JWT lo genere el backend

En cambio AsyncStorage lo uso en `features\users\users-cache.storage.ts` para la Cache offline de lectura, porque los usuarios son datos que NO son sensibles. Los datos de https://randomuser.me/api/0.8/?results=1 son datos que son publicos, estan expuestos en un endpoint y se listan en el frontend y no son datos sensibles

El JWT guarda la key `username` del endpoint y con [jose](https://www.npmjs.com/package/jose) valido que el JWT sea valido

La secret key del JWT esta quemada en frontend, en la constante JWT_SECRET_KEY en el archivo `features\auth\jwt.service.ts` esto tampoco deberia de suceder porque como esta en frontend un "hacker" puede acceder al JWT, la secret key deberia estar en backend y el JWT nunca deberia decodificarse en frontend, a pesar de que estos son malas practicas lo hago de forma intencional para poder controlar en el frontend la proteccion de rutas y la autenticacion

**Rutas/pantallas protegidas y persistencia de sesión entre reinicios de la app**: Persistencia de sesión entre reinicios de la app, SOLAMENTE cuando se da click en el boton cerrar sesion en `app\Users.tsx` es que el usuario se desloguea, y se borra el JWT, si el usuario cierra la app y la vuelve a abrir, entonces la session no se cierra. Ademas si el tiempo del JWT expira, tambien el usuario se desloguea

Debido a que solo existe un endpoint https://randomuser.me/api/0.8/?results=1 que lista usuarios. Estoy limitado, no puedo consultar otro endpint para que me devuelva un booleano que me responda si el usuario esta logueado o no

Esto es lo que hago en los interceptors globales para manehar errores error.handler.ts explicados en "## 2. Error Handling: Interceptor de Axios con manejo global de errores"

Lo correcto es generar el JWT en backend y que el token se guarde en una cookie HTTP onlie true en backend

El token no deberia guardarse en storage ni enviarse por headers Authorization: `Bearer ${token}` porque eso hace que sea propenso a ataque XSS (Cross-Site Scripting)

**Aclaracion**
No quiere decir que usar token por headers este mal. Funciona, muchos frontend en movil y web lo hacen porque es una alternativa mas rapida

## 7. Usar ruta absoluta y no relativa para los import.

Al importar componentes use el import alias del tsconfig.json:

```TS
    "paths": {
      "@/*": [
        "./*"
      ]
    }
```

**Ejemplo:**

```TS
import { useAuthStore } from "@/features/auth/auth.store";
```

## 8. .nvmrc

En la carpeta raiz del proyecto hay un archivo .nvmrc que si tienes instalado fnm o nvm, automaticamente va a cambiar la version de Node.js a 24.18.0

# ¿Que no hice por falta de tiempo?

Voy a responder a esto:

- "Priorización: qué se dejó fuera y por qué, ante una limitación real de tiempo."

- "qué quedó pendiente por falta de tiempo"

Debido a la falta de tiempo, tuve que priorizar los "requisitos obligatorios" de la prueba, en vez de "intentar hacer de todo"

1. Hice una maquetacion minimalista, priorice funcionalidad por encima de hacer que "las cosas se vean bonitas". Opino de que agrega mas valor a la prueba hacer "que las cosas funcionen" a maquetar. Esto no quiere decir que maquetar no sea importante, si lo es, para la experiencia de usuario (UI / UX), una app poco intuitiva hace que sea complejo su uso para el usuario final.

2. Configurar variables de entorno para pruebas, produccion y local host (desarrollo). El endpoint https://randomuser.me/api/0.8/?results=100 esta quemado directamente en los componentes. Lo correcto seria separar los environments

3. **Paginacion:** `features\users\components\UsersPagination.tsx`
   Si hice que la paginacion funcione. Lo que quiero dejar claro es otro aspecto.

**¿Porque paginacion y no infinite scroll?:**
Para poder simplificar, no tengo mucho tiempo, entonces es mas rapido usar paginacion que infinite scroll

Cuando se hace una operacion CRUD de los usuarios y despues de da click en los botones de siguiente o anterior de la paginacion, se setean lo usuarios de la API, es decir, que los cambios del CRUD se "pierden". Esto es intencional, lo hago por facilidad, quise demostrar de que si se hacer paginacion pero por el tiempo no hice que los datos del CRUD se conserven al dar click en los botones anterior y siguiente

Es decir, si editas un usuario y despues das click en los botones anterior o siguiente, entonces pierdes la informacion del usuario editado

Lo correcto seria que se mantengan los cambios del CRUD o directamente en una APP de produccion consumir endpoints para poder hacer el CRUD y verdaderamente editar la informacion en base de datos

4. Usar [Zood](https://zod.dev/), es una libreria de validaciones, se puede usar en backend y frontend, esto signifca que puedes tener codigo similar de frontend y backend usando zod. Hubiera sido muy bueno usarlo porque simplifica las validaciones con React Hook Form

[Aqui hay un tutorial que explica como usar React Hook Form con Zod](https://youtu.be/mM0pOieFTOw?si=UXqp-pIEPC09fA6O)

5. `expo-notifications`: No lo use para simplificar, no tenia mucho tiempo y no tenia manera de probar las Notificaciones push, es mas rapido usar solo la libreria de UI (React Native Reusables)

6. Si use expo-image-picker, especificamente en el componente que esta despues de lohiearse, lo hice para tomarse una foto y mostrar la foto. No hice que la imagen fuera parte del CRUD de uusarios, porque eso agrega complejidad. Quise cumplir con el requisito de acceder a la galeria pero sin agregarle mas complejidad. Es decir que no estoy cumpliendo con requisito extrictamente "seleccionar una desde la galería para asociarla a un usuario". Si accedo a la camara pero no la asocio con el usuario porque tendria que escribir logica para ello y probablemnete no me iba a dar el tiempo

No implemente Geolocalización porque es mas complejo, necesito una solucion rapida y demostrar mis conocimientos por eso elegi Cámara/galería porque es mas rapido

7. No hice lo que esta escrito aqui porque debido al tiempo:

```TXT
Bonus (opcionales)
• Implementar la segunda opción de funcionalidad nativa (la que no se eligió en el punto 3).
• Sincronización de cambios pendientes al recuperar conexión (no solo cache de lectura).
• Notificación local del sistema ante un evento relevante (ej. al recuperar la conexión).
• Autenticación biométrica (Face ID / huella) para reingresar a la app.
• Mapa interactivo (react-native-maps) si se trabajó geolocalización.
• Animaciones con Reanimated / Gesture Handler.
• Tests unitarios o de componentes.
• Build con EAS (Expo Application Services) o generación de APK/IPA.
• Dark mode.
```

8. El endpoint `https://randomuser.me/api/0.8/?results=10` devuelve muchas keys (campos), por eso hice el CRUD unicamente de las keys `first`, `last` y `username`. Mas haya de editar todos los campos, quiero demostrarte de que se hacer el CRUD en frontend

9. Para la validacion del JWT use la libreria [jose](https://www.npmjs.com/package/jose), no implemente el atributo sha256. Basicamente, por facilidad, quise demostrar de que se el concepto de JWT pero sin "complicarme". Esto lo explique de forma mas detallada en "## 5. El JWT token se genera en frontend y no en backend"

10. APK
    En el packaje json estan los comandos

```json|
    "android": "expo start --android",
    "ios": "expo start --ios",
    "web": "expo start --web"
```

pero no pude generar la APK
