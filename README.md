# PRISMA Medicina

**Plataforma de Recursos Integrados del Servicio de Medicina de Alajuela**

*Descriptor:* Plataforma de apoyo académico, informativo y administrativo del Servicio de Medicina del Hospital San Rafael de Alajuela.  
*Lema:* Conocimiento, herramientas y gestión en un solo lugar.

Este repositorio contiene la **Fase 1: estructura visual y navegación del prototipo** de la plataforma. Ha sido desarrollado con fines educativos y de demostración.

---

## ⚠️ Aviso de Uso Clínico Obligatorio
> **IMPORTANTE:** PRISMA Medicina es una plataforma independiente de apoyo académico, informativo y administrativo. No sustituye los sistemas institucionales, las fuentes clínicas oficiales ni el criterio profesional. **No debe utilizarse para almacenar información identificable de pacientes.**

---

## 🛠️ Tecnologías Utilizadas
La plataforma está estructurada con las siguientes tecnologías modernas:
* **React** (v19)
* **Vite** (v8)
* **TypeScript** (v6)
* **Tailwind CSS** (v4) - Diseño CSS-first responsivo y adaptado a dispositivos móviles.
* **React Router** (v7) - Sistema de enrutamiento del portal público y privado.
* **Lucide React** - Set de iconos vectoriales consistentes.
* **Bun** (v1.3.14) - Gestor de paquetes y motor de ejecución ultra rápido.

---

## 📁 Estructura del Proyecto
El proyecto está organizado de manera modular para permitir un escalado ordenado en fases posteriores:

```
prisma-medicina/
├── src/
│   ├── types/           # Definición de tipos de TypeScript
│   ├── data/            # Datos ficticios para demostraciones (mockData)
│   ├── context/         # Estados compartidos (Modo Oscuro, Selección de Roles)
│   ├── components/      # Componentes comunes (Avisos, Disclaimer, Toggles)
│   ├── layouts/         # Diseños base (PublicLayout y AppLayout adaptable)
│   ├── pages/
│   │   ├── public/      # Portal público (Inicio, Acerca De, Login, Registro)
│   │   ├── app/         # Portal privado (Dashboard, Cursos, Documentos, Perfil)
│   │   └── admin/       # Panel Administrativo (Gestión de usuarios y avisos)
│   ├── index.css        # Estilos globales y tokens del sistema de diseño
│   └── App.tsx          # Enrutador principal de la plataforma
```

---

## 🚀 Instrucciones de Instalación y Ejecución

Asegúrate de contar con **Bun** instalado en tu sistema. Si no lo tienes, puedes instalarlo siguiendo las instrucciones de [bun.sh](https://bun.sh/).

### 1. Clonar o acceder al proyecto
Accede al directorio del proyecto:
```bash
cd /Users/andresgarcia/.gemini/antigravity-ide/scratch/prisma-medicina
```

### 2. Instalar dependencias
Descarga e instala los paquetes necesarios mediante Bun:
```bash
bun install
```

### 3. Iniciar el servidor de desarrollo
Ejecuta el servidor local de desarrollo:
```bash
bun run dev
```
Abre en tu navegador la dirección que se muestre en pantalla (usualmente `http://localhost:5173`).

### 4. Compilar para producción
Para empaquetar el proyecto optimizado para producción:
```bash
bun run build
```
Los archivos de distribución se generarán en la carpeta `dist/`, listos para ser desplegados en servicios como Cloudflare Pages.

---

## 👥 Funciones Demostrativas
* **Selector de Rol**: En la parte superior derecha de la aplicación privada, verás un selector flotante. Al cambiar el rol (ej. cambiar de *Residente* a *Administrador*), el Dashboard se reestructurará dinámicamente mostrando u ocultando widgets específicos del perfil.
* **Modo Claro y Oscuro**: Un botón en el encabezado permite alternar el tema. El sistema recordará tu preferencia en el almacenamiento local (`localStorage`) y sincronizará los componentes del navegador (como barras de desplazamiento y cuadros de diálogo).
* **Autoevaluación Interactiva**: En la sección de *PRISMA Academia > Autoevaluaciones*, puedes responder un cuestionario real de 3 preguntas de ecografía pulmonar, calificarlo en tiempo real, ver tu nota final y leer la retroalimentación de cada respuesta.

---

## 🌐 Configuración de Ambientes y Variables de Entorno

PRISMA Medicina está preparado para operar en tres entornos bien definidos:
1. **Desarrollo (Development)**: Servidor de ejecución local rápido alimentado por datos mockeados y local storage para una iteración fluida sin consumo de red.
2. **Pruebas (Staging / Testing)**: Entorno idéntico a producción desplegado en ramas no-master de hosting. Permite evaluar flujos completos de Supabase y validar de forma aislada las integraciones antes del lanzamiento oficial.
3. **Producción (Production)**: Entorno principal de la plataforma, conectado a los servidores definitivos de Supabase bajo HTTPS estricto y con auditoría habilitada.

### Variables de configuración

Para gestionar estos entornos, se incluye una plantilla de configuración `.env.example`. Copia este archivo con el nombre `.env` y define los parámetros necesarios:

```bash
cp .env.example .env
```

* **`VITE_SUPABASE_URL`**: URL del endpoint de Supabase (requerido para Fase 2).
* **`VITE_SUPABASE_ANON_KEY`**: Clave pública anónima de la API REST (requerido para Fase 2).
* **`VITE_NODE_ENV`**: Modera el comportamiento y logs de la aplicación.

