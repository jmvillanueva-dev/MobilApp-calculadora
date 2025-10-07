# 📱 MobileApp Calculadora

Una aplicación de **calculadora moderna** desarrollada con **React Native**, **TypeScript** y **Expo**, inspirada en el estilo de las calculadoras móviles actuales.  
Este proyecto demuestra un enfoque limpio, modular y con atención a los detalles de **UX/UI**.

---

## 🚀 Características principales

- 🧮 **Operaciones básicas**: suma, resta, multiplicación y división.  
- 💡 **Interfaz minimalista** y moderna con estilo oscuro.  
- 🎨 **Sistema de colores** centralizado en `constants/theme.ts`.  
- 🔁 **Gestión del estado** de la calculadora en `utils/calculatorLogic.ts`.  
- ⚡ **Retroalimentación háptica** con `expo-haptics`.  
- 📱 **Diseño adaptable** tipo app móvil.  

---

## 🧩 Estructura del proyecto

```
jmvillanueva-dev-mobilapp-calculadora/
├── app/
│   ├── _layout.tsx
│   └── index.tsx
├── components/
│   └── FAB.tsx
├── constants/
│   └── theme.ts
├── utils/
│   └── calculatorLogic.ts
├── package.json
└── tsconfig.json
```

---

## ⚙️ Instalación y ejecución

1. Clona el repositorio:
   ```bash
   git clone https://github.com/jmvillanueva-dev/MobilApp-calculadora.git
   cd MobilApp-calculadora
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Inicia la aplicación con Expo:
   ```bash
   npx expo start
   ```

Puedes ejecutar la app en:
- 📱 Dispositivo físico con **Expo Go**.  
- 💻 Emulador Android o iOS.  
- 🌐 Navegador web.

---

## 🧠 Lógica de la calculadora

La lógica principal se encuentra en [`utils/calculatorLogic.ts`](./utils/calculatorLogic.ts) e implementa la gestión del estado a través de un modelo basado en `CalculatorState`.  
Esto permite manejar de forma clara las operaciones, teclas especiales (`C`, `+/-`, `del`) y los cambios de estado entre operandos.

---

## 💅 Interfaz y experiencia de usuario

- La interfaz está construida con componentes reutilizables como [`FAB.tsx`](./components/FAB.tsx), un botón flexible con vibración háptica.
- Se emplea `expo-haptics` para dar una **retroalimentación táctil natural**.
- La disposición de los botones imita el diseño clásico de calculadoras móviles.

---

## 🔧 Tecnologías utilizadas

- **React Native (Expo)**
- **TypeScript**
- **Expo Router**
- **Expo Haptics**
- **React Hooks**
- **ESLint + TypeScript strict mode**

---

## 📸 Demo del proyecto

Puedes ver la demo completa en el canal de YouTube:  
🎥 *[Demo - MobileApp Calculadora](#)* (enlace próximamente)

---

## 📂 Repositorio

🔗 [Repositorio en GitHub](https://github.com/jmvillanueva-dev/MobilApp-calculadora.git)

---

## 👨‍💻 Autor

Desarrollado por **Jhonny Villanueva Montoya**  
📧 [GitHub @jmvillanueva-dev](https://github.com/jmvillanueva-dev)

---

## 🪪 Licencia

Este proyecto se distribuye bajo la licencia **MIT**.  
Consulta el archivo `LICENSE` para más detalles.
