# 🔍 Estado del Proyecto - Quick Reference

**Última actualización:** 2025-11-12 09:37
**Branch activo:** `claude/strategic-pulse-dashboard-011CV2TZ39phokR6fmAFzQdX`
**Estado:** ✅ Core completo, pendiente verificación de deployment

---

## ⚡ Comandos Rápidos

```bash
# Ir al proyecto
cd /mnt/d/dev_projects/Daily-Strategic-Pulse

# Actualizar código
git pull origin claude/strategic-pulse-dashboard-011CV2TZ39phokR6fmAFzQdX

# Iniciar servicios
docker compose up -d

# Ver estado
docker compose ps

# Ver logs
docker compose logs -f app

# Detener todo
docker compose down

# Verificar Ollama
curl http://localhost:11434/api/tags

# Probar API
curl -X POST http://localhost:3000/api/briefing/generate
```

---

## 📁 Estructura Simplificada

```
Daily-Strategic-Pulse/
├── 📄 docker-compose.yml       # 4 servicios (app, db, redis, n8n)
├── 📄 Dockerfile               # Build de Next.js app
├── 📄 .env.example             # Configuración template
├── 📄 README.md                # Docs principal
├── 📄 INSTALL.md               # Guía instalación
├── 📁 app/                     # Next.js 14 application
│   ├── 📁 src/
│   │   ├── 📁 app/             # Routes & pages
│   │   ├── 📁 components/      # UI components
│   │   ├── 📁 lib/             # Utilities & services
│   │   └── 📁 types/           # TypeScript types
│   └── 📁 prisma/              # Database schema
├── 📁 n8n/workflows/           # Automation templates
└── 📁 scripts/                 # Init scripts
```

---

## 🎨 Componentes Principales

| Componente | Ubicación | Estado |
|-----------|-----------|---------|
| Dashboard Header | `/app/src/components/dashboard/header.tsx` | ✅ |
| Market Overview | `/app/src/components/dashboard/market-overview.tsx` | ✅ |
| Global Headlines | `/app/src/components/dashboard/global-headlines.tsx` | ✅ |
| Strategic Briefing | `/app/src/components/dashboard/strategic-briefing.tsx` | ✅ |
| Executive Workspace | `/app/src/components/dashboard/executive-workspace.tsx` | ✅ |
| Footer | `/app/src/components/dashboard/footer.tsx` | ✅ |

---

## 🔧 Configuración IA

**Provider actual:** Ollama (local)
**Ubicación:** Host machine en puerto 11434
**Modelo:** llama3.2

**Cambiar provider:** Editar en `.env`:
```bash
AI_PROVIDER=ollama          # o openai, anthropic
OLLAMA_URL=http://host.docker.internal:11434
OLLAMA_MODEL=llama3.2       # o mistral, codellama
```

---

## 🐳 Servicios Docker

| Servicio | Puerto | Estado | Comando Verificar |
|----------|--------|--------|-------------------|
| App | 3000 | ⚠️ Verificar | `curl http://localhost:3000` |
| PostgreSQL | 5432 | ✅ Running | `docker compose ps postgres` |
| Redis | 6379 | ✅ Running | `docker compose ps redis` |
| n8n | 5678 | ⚠️ Verificar | `curl http://localhost:5678` |
| Ollama | 11434 | ✅ Host | `curl http://localhost:11434/api/tags` |

---

## 📊 Tareas Pendientes

### Crítico (para funcionar)
- [ ] Verificar que app container esté UP
- [ ] Confirmar acceso a http://localhost:3000
- [ ] Probar generación de briefing con IA

### Importante (features core)
- [ ] Integrar Alpha Vantage API (datos mercados reales)
- [ ] Integrar NewsAPI (noticias reales)
- [ ] Activar Redis cache
- [ ] Implementar generación PDF con Puppeteer

### Mejoras (nice to have)
- [ ] Panel de configuración UI
- [ ] Autenticación usuarios
- [ ] Tests automatizados
- [ ] CI/CD pipeline
- [ ] Deployment a producción

---

## 🔥 Hot Files (modificados recientemente)

1. `docker-compose.yml` - Ollama comentado, usa host machine
2. `Dockerfile` - Prisma generate después de copy
3. `app/package.json` - Removido postinstall script

---

## 🚨 Troubleshooting

**Problema:** Container no inicia
**Solución:** `docker compose logs -f [servicio]`

**Problema:** Puerto ocupado
**Solución:** `docker compose down` y cambiar puerto en docker-compose.yml

**Problema:** Git working directory error
**Solución:** `cd /mnt/d/dev_projects/Daily-Strategic-Pulse`

**Problema:** Ollama no conecta
**Solución:** Verificar que Ollama host esté corriendo: `ollama list`

---

## 📞 Links Útiles

- **Dashboard:** http://localhost:3000
- **n8n:** http://localhost:5678 (admin/admin123)
- **Repo:** https://github.com/agraciag/Daily-Strategic-Pulse
- **Docs completos:** `/SESSION_20251112_0937.md`

---

**Status:** 🟡 Ready to verify deployment
**Next:** Run `docker compose up -d` and test
