# Web Edu - Estudio Legal

Sitio web profesional para estudio jurídico especializado en reclamos de cobertura para cirugías maxilofaciales, ortognáticas y mentoplastia contra obras sociales y prepagas en Buenos Aires.

## 🚀 Tecnologías

- **Next.js 16** con App Router
- **React 19**
- **TypeScript**
- **Tailwind CSS 4**
- **Framer Motion** para animaciones
- **Lucide React** para iconos

## 📋 Características

### Páginas implementadas:
- ✅ **Inicio** - Landing principal con todas las secciones
- ✅ **Servicios** - Detalle de servicios legales especializados
- ✅ **Blog** - Listado de artículos educativos
- ✅ **Blog/[slug]** - Artículos individuales
- ✅ **Contacto** - Formulario de contacto completo
- ✅ **Gracias** - Página de confirmación post-envío
- ✅ **Aviso Legal** - Información legal
- ✅ **Política de Privacidad** - GDPR/Ley 25.326 compliant

### Componentes transversales:
- ✅ Header con navegación responsive
- ✅ Footer completo con links y datos
- ✅ Botón flotante de WhatsApp
- ✅ Animaciones suaves con scroll

### SEO:
- ✅ Metadatos optimizados por página
- ✅ URLs limpias y semánticas
- ✅ Estructura H1-H6 correcta
- ✅ Mobile-first responsive design

## 🛠️ Instalación y uso

### Instalar dependencias:
```bash
npm install
```

### Ejecutar en desarrollo:
```bash
npm run dev
```

La aplicación estará disponible en [http://localhost:3000](http://localhost:3000)

### Build para producción:
```bash
npm run build
npm start
```

## 📝 Personalización

### Datos a actualizar:

1. **Información del estudio** en:
   - `/components/Header.tsx` - Logo y nombre
   - `/components/Footer.tsx` - Datos de contacto, matrícula
   - `/app/page.tsx` - Nombre del abogado y experiencia
   - `/app/aviso-legal/page.tsx` - Información legal completa
   - `/app/politica-privacidad/page.tsx` - Datos del responsable

2. **Datos de contacto**:
   - `/components/WhatsAppButton.tsx` - Número de WhatsApp
   - `/components/Footer.tsx` - Email, teléfono, dirección
   - `/app/contacto/page.tsx` - Todos los datos de contacto

3. **Imágenes**:
   - Agregar imágenes en `/public/`
   - Reemplazar placeholder del abogado en página de inicio
   - Agregar imágenes para artículos del blog

4. **Integración de formulario**:
   - En `/app/contacto/page.tsx` agregar integración con servicio de email (Resend, SendGrid, etc.)

5. **Google Maps**:
   - En `/app/contacto/page.tsx` reemplazar placeholder con iframe de Google Maps

## 🎨 Paleta de colores

- **Primario**: Azul profundo (#1e3a8a - blue-900)
- **Secundario**: Azul (#3b82f6 - blue-500)
- **Acento**: Ámbar (#f59e0b - amber-500)
- **Fondo**: Blanco y grises claros

## 📱 Responsive Design

El sitio está optimizado para:
- 📱 Mobile (320px - 768px)
- 📱 Tablet (768px - 1024px)
- 💻 Desktop (1024px+)

## 🔧 Scripts disponibles

- `npm run dev` - Desarrollo
- `npm run build` - Build producción
- `npm start` - Servidor producción
- `npm run lint` - Verificar código

## 📄 Estructura del proyecto

```
web-edu/
├── app/
│   ├── page.tsx              # Página de inicio
│   ├── layout.tsx            # Layout principal
│   ├── globals.css           # Estilos globales
│   ├── servicios/
│   │   └── page.tsx
│   ├── blog/
│   │   ├── page.tsx
│   │   └── [slug]/
│   │       └── page.tsx
│   ├── contacto/
│   │   └── page.tsx
│   ├── gracias/
│   │   └── page.tsx
│   ├── aviso-legal/
│   │   └── page.tsx
│   └── politica-privacidad/
│       └── page.tsx
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── WhatsAppButton.tsx
│   └── FadeIn.tsx
├── lib/
│   └── metadata.ts
├── public/                   # Imágenes y assets estáticos
└── package.json
```

## 🚀 Próximos pasos recomendados

1. ✅ Agregar imágenes profesionales
2. ✅ Configurar servicio de envío de emails
3. ✅ Integrar Google Maps con ubicación real
4. ✅ Agregar Google Analytics o similar
5. ✅ Configurar dominio personalizado
6. ✅ Implementar más artículos del blog
7. ✅ Agregar testimonios reales de clientes

## 📞 Soporte

Para cualquier consulta sobre el código o personalización, revisar la documentación de:
- [Next.js](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)

---

**Desarrollado con Next.js 16 + TypeScript + Tailwind CSS**
