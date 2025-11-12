# 🧭 Daily Strategic Pulse

> Dashboard de inteligencia estratégica asistido por IA para líderes empresariales

Un tablero ejecutivo moderno que integra datos financieros, noticias geopolíticas y análisis estratégico generado por IA, todo en una vista unificada y profesional.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## 🎯 Características

### 📊 Market Overview
- **Datos en tiempo real** de índices bursátiles (S&P 500, NASDAQ, DAX, Nikkei)
- **Commodities**: Oro, Plata, Petróleo
- **Forex**: EUR/USD, USD/MXN y más
- **Crypto**: Bitcoin y principales criptomonedas
- **Gráficas interactivas** con Recharts

### 📰 Global Headlines
- Noticias clasificadas por IA en categorías:
  - Económicas
  - Políticas
  - Tecnológicas
  - Ambientales
- Niveles de relevancia automáticos (Alta, Media, Baja)
- Análisis de sentimiento
- Tags inteligentes generados por IA

### 🧠 Strategic Pulse Briefing
- **Resumen ejecutivo diario** generado por IA
- Análisis de correlaciones entre mercados y eventos
- **Identificación de oportunidades** estratégicas
- **Alertas de riesgo** y volatilidad
- Soporta múltiples proveedores de IA:
  - OpenAI (GPT-4)
  - Anthropic (Claude)
  - **Ollama (local)** - Sin costos de API

### 💼 Executive Workspace
- Agenda del día
- Tareas prioritarias
- Vista previa de correos importantes

### 📄 Generación de PDF
- Informe ejecutivo descargable
- Formato profesional y limpio
- Generación automática diaria

## 🏗️ Arquitectura

```
┌─────────────────────────────────────────────────────────────┐
│                     Docker Compose Stack                     │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Next.js    │  │  PostgreSQL  │  │    Redis     │      │
│  │   App (UI)   │  │   Database   │  │    Cache     │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                               │
│  ┌──────────────┐  ┌──────────────┐                         │
│  │     n8n      │  │    Ollama    │                         │
│  │  Automation  │  │   Local AI   │                         │
│  └──────────────┘  └──────────────┘                         │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

## 🚀 Stack Tecnológico

### Frontend
- **Next.js 14** (App Router)
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **shadcn/ui** - Componentes UI profesionales
- **Recharts** - Gráficas financieras
- **Framer Motion** - Animaciones suaves

### Backend
- **Next.js API Routes** - Backend serverless
- **Prisma ORM** - Type-safe database access
- **PostgreSQL** - Database relacional
- **Redis** - Caché de alta velocidad

### IA Multi-Provider
- **Vercel AI SDK** - Abstracción unificada
- **OpenAI** - GPT-4 (opcional)
- **Anthropic** - Claude (opcional)
- **Ollama** - Modelos locales (default)

### Automatización
- **n8n** - Workflows visuales
- Scheduled jobs para actualización de datos

### Infraestructura
- **Docker & Docker Compose** - Containerización
- **Puppeteer** - PDF generation

## 📦 Instalación Rápida

### Prerrequisitos
- Docker & Docker Compose
- Node.js 18+ (para desarrollo local)
- Git

### 1. Clonar el repositorio
```bash
git clone https://github.com/yourusername/Daily-Strategic-Pulse.git
cd Daily-Strategic-Pulse
```

### 2. Configurar variables de entorno
```bash
cp .env.example .env
```

Edita `.env` con tus configuraciones:
```bash
# AI Provider (ollama, openai, anthropic)
AI_PROVIDER=ollama

# Si usas OpenAI
OPENAI_API_KEY=tu-api-key-aqui
OPENAI_MODEL=gpt-4-turbo-preview

# Si usas Anthropic
ANTHROPIC_API_KEY=tu-api-key-aqui
ANTHROPIC_MODEL=claude-3-5-sonnet-20241022

# APIs de datos (opcional para demo)
ALPHA_VANTAGE_API_KEY=tu-api-key
NEWS_API_KEY=tu-api-key
```

### 3. Iniciar con Docker Compose
```bash
docker-compose up -d
```

Esto iniciará todos los servicios:
- ✅ Next.js App: http://localhost:3005
- ✅ n8n: http://localhost:5678 (admin/admin123)
- ✅ PostgreSQL: localhost:5432
- ✅ Redis: localhost:6379
- ✅ Ollama: http://localhost:11434

### 4. Instalar modelo de Ollama (si usas Ollama)
```bash
docker exec -it strategic-pulse-ollama ollama pull llama3.2
```

Otros modelos recomendados:
```bash
# Para español
ollama pull mistral

# Para análisis más profundo
ollama pull codellama
```

### 5. Acceder a la aplicación
Abre tu navegador en: **http://localhost:3005**

## 🔧 Desarrollo Local

Si prefieres desarrollo sin Docker:

```bash
cd app

# Instalar dependencias
npm install

# Configurar Prisma
npx prisma generate
npx prisma db push

# Iniciar en modo desarrollo
npm run dev
```

Asegúrate de tener PostgreSQL y Redis corriendo localmente.

## 🎨 Personalización

### Configurar proveedor de IA

#### Usar OpenAI
1. Obtén tu API key en https://platform.openai.com
2. En `.env`:
   ```bash
   AI_PROVIDER=openai
   OPENAI_API_KEY=sk-...
   OPENAI_MODEL=gpt-4-turbo-preview
   ```

#### Usar Anthropic (Claude)
1. Obtén tu API key en https://console.anthropic.com
2. En `.env`:
   ```bash
   AI_PROVIDER=anthropic
   ANTHROPIC_API_KEY=sk-ant-...
   ANTHROPIC_MODEL=claude-3-5-sonnet-20241022
   ```

#### Usar Ollama (Local - Sin costos)
1. En `.env`:
   ```bash
   AI_PROVIDER=ollama
   OLLAMA_URL=http://ollama:11434
   OLLAMA_MODEL=llama3.2
   ```

### Cambiar entre proveedores

Puedes cambiar el proveedor en cualquier momento editando `AI_PROVIDER` en `.env` y reiniciando:
```bash
docker-compose restart app
```

## 📊 Workflows n8n

Los workflows de n8n se encuentran en `/n8n/workflows/`. Importa estos archivos en tu instancia de n8n para automatizar:

1. **Recolección de datos financieros** (cada 30 min)
2. **Scraping de noticias** (cada hora)
3. **Generación de briefing diario** (7:00 AM)
4. **Generación de PDF** (8:00 AM)
5. **Envío de email** (opcional)

### Acceder a n8n
- URL: http://localhost:5678
- Usuario: `admin`
- Contraseña: `admin123`

## 🗄️ Base de Datos

### Estructura
Ver el schema completo en `/app/prisma/schema.prisma`

Tablas principales:
- `MarketSnapshot` - Datos históricos de mercado
- `NewsArticle` - Noticias clasificadas
- `StrategyBriefing` - Briefings generados por IA
- `AiConfiguration` - Configuración de proveedores
- `ReportGeneration` - Log de PDFs generados

### Administrar la base de datos
```bash
# Prisma Studio - GUI para la BD
npm run db:studio

# Aplicar cambios al schema
npm run db:push
```

## 🔒 Seguridad

- Las API keys se almacenan en variables de entorno
- Nunca commitees el archivo `.env`
- n8n tiene autenticación básica (cambiar password en producción)
- PostgreSQL y Redis solo accesibles dentro de la red Docker

## 📈 Roadmap

- [ ] Integración con APIs financieras reales (Alpha Vantage, Yahoo Finance)
- [ ] Integración con NewsAPI y GDELT
- [ ] Generación de PDF completa con Puppeteer
- [ ] Panel de configuración de IA en UI
- [ ] Autenticación de usuarios (NextAuth)
- [ ] Modo multi-usuario
- [ ] App móvil (React Native)
- [ ] Alertas por email/Telegram
- [ ] Dashboard personalizable (drag & drop)
- [ ] Análisis de sentimiento en redes sociales

## 🤝 Contribuir

Las contribuciones son bienvenidas!

1. Fork el proyecto
2. Crea tu feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push al branch (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la licencia MIT. Ver `LICENSE` para más detalles.

## 🙏 Agradecimientos

- shadcn/ui por los componentes UI
- Vercel por Next.js
- n8n por la plataforma de automatización
- Ollama por hacer la IA local accesible

## 📧 Contacto

- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

---

**Hecho con ❤️ para líderes empresariales que toman decisiones basadas en datos**
