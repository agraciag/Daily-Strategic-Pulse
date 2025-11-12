# ⚡ Quick Start - Daily Strategic Pulse

**Para retomar el proyecto AHORA MISMO:**

```bash
# 1. Ir al proyecto
cd /mnt/d/dev_projects/Daily-Strategic-Pulse

# 2. Actualizar código (tiene los últimos fixes)
git pull origin claude/strategic-pulse-dashboard-011CV2TZ39phokR6fmAFzQdX

# 3. Iniciar todos los servicios
docker compose up -d

# 4. Esperar 10-15 segundos y verificar
docker compose ps

# 5. Abrir en navegador
# http://localhost:3000
```

## ✅ Debe mostrar:

```
NAME                    STATUS
strategic-pulse-app     Up
strategic-pulse-db      Up (healthy)
strategic-pulse-redis   Up (healthy)
strategic-pulse-n8n     Up
```

## 🔍 Si algo falla:

```bash
# Ver logs del servicio problemático
docker compose logs -f app

# Reiniciar desde cero
docker compose down
docker compose up -d --build
```

## 📚 Más información:

- **Reporte completo:** `SESSION_20251112_0937.md`
- **Próxima sesión:** `NEXT_SESSION_PROMPT.md`
- **Estado actual:** `PROJECT_STATUS.md`
- **Instalación:** `INSTALL.md`
- **Features:** `README.md`

---

**Todo el código está commiteado y pusheado. Solo necesitas hacer pull e iniciar los servicios.** 🚀
