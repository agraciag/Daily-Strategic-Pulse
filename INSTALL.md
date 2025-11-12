# 📦 Guía de Instalación Detallada

## Requisitos del Sistema

### Mínimos
- **CPU**: 2 cores
- **RAM**: 4 GB
- **Disco**: 10 GB libres
- **SO**: Linux, macOS, Windows con WSL2

### Recomendados
- **CPU**: 4+ cores
- **RAM**: 8 GB+ (16 GB si usas Ollama con modelos grandes)
- **Disco**: 20 GB+ libres (modelos de IA ocupan espacio)
- **GPU**: NVIDIA GPU con CUDA (opcional, para Ollama acelerado)

## Software Necesario

1. **Docker Desktop**
   - macOS/Windows: https://www.docker.com/products/docker-desktop
   - Linux: Instalar Docker Engine y Docker Compose

2. **Node.js 18+** (opcional, solo para desarrollo sin Docker)
   - https://nodejs.org

3. **Git**
   - https://git-scm.com/downloads

## Instalación Paso a Paso

### Opción 1: Instalación Automática (Recomendado)

```bash
# 1. Clonar repositorio
git clone https://github.com/yourusername/Daily-Strategic-Pulse.git
cd Daily-Strategic-Pulse

# 2. Dar permisos al script
chmod +x scripts/init.sh

# 3. Ejecutar script de inicialización
./scripts/init.sh
```

El script automáticamente:
- ✅ Verifica que Docker esté corriendo
- ✅ Crea el archivo .env desde la plantilla
- ✅ Inicia todos los servicios con Docker Compose
- ✅ Instala dependencias de Node.js
- ✅ Configura la base de datos con Prisma
- ✅ Descarga el modelo de Ollama (si aplica)

### Opción 2: Instalación Manual

#### Paso 1: Clonar repositorio
```bash
git clone https://github.com/yourusername/Daily-Strategic-Pulse.git
cd Daily-Strategic-Pulse
```

#### Paso 2: Configurar variables de entorno
```bash
cp .env.example .env
```

Edita `.env` con tus preferencias:

**Para usar Ollama (Local - Gratis)**
```bash
AI_PROVIDER=ollama
OLLAMA_URL=http://ollama:11434
OLLAMA_MODEL=llama3.2
```

**Para usar OpenAI**
```bash
AI_PROVIDER=openai
OPENAI_API_KEY=sk-tu-clave-aqui
OPENAI_MODEL=gpt-4-turbo-preview
```

**Para usar Anthropic**
```bash
AI_PROVIDER=anthropic
ANTHROPIC_API_KEY=sk-ant-tu-clave-aqui
ANTHROPIC_MODEL=claude-3-5-sonnet-20241022
```

#### Paso 3: Iniciar servicios
```bash
docker-compose up -d
```

Espera a que todos los contenedores estén corriendo:
```bash
docker-compose ps
```

#### Paso 4: Configurar base de datos
```bash
cd app
npm install
npx prisma generate
npx prisma db push
cd ..
```

#### Paso 5: Instalar modelo de Ollama (si usas Ollama)
```bash
# Modelo recomendado para español
docker exec -it strategic-pulse-ollama ollama pull llama3.2

# Alternativa: Mistral (mejor para español)
docker exec -it strategic-pulse-ollama ollama pull mistral
```

#### Paso 6: Verificar instalación
Abre tu navegador en: http://localhost:3005

## Configuración de n8n

### Paso 1: Acceder a n8n
- URL: http://localhost:5678
- Usuario: `admin`
- Contraseña: `admin123` (⚠️ cambiar en producción)

### Paso 2: Importar workflows
1. En n8n, haz clic en **"Workflows"** → **"Import from File"**
2. Selecciona `/n8n/workflows/daily-briefing-workflow.json`
3. Activa el workflow

### Paso 3: Configurar credenciales (si usas APIs externas)
Si planeas usar APIs de noticias o finanzas:
1. Ve a **"Credentials"** en n8n
2. Añade tus API keys para:
   - Alpha Vantage (datos financieros)
   - NewsAPI (noticias)
   - OpenAI/Anthropic (si no usas Ollama)

## Obtener API Keys (Opcional)

### Alpha Vantage (Datos Financieros)
1. Registrarse en: https://www.alphavantage.co/support/#api-key
2. Plan gratuito: 5 requests/minuto, 500 requests/día
3. Añadir a `.env`:
   ```bash
   ALPHA_VANTAGE_API_KEY=tu-clave-aqui
   ```

### NewsAPI (Noticias)
1. Registrarse en: https://newsapi.org/register
2. Plan gratuito: 100 requests/día
3. Añadir a `.env`:
   ```bash
   NEWS_API_KEY=tu-clave-aqui
   ```

### OpenAI (Opcional)
1. Crear cuenta en: https://platform.openai.com
2. Generar API key en: https://platform.openai.com/api-keys
3. Coste aproximado: $0.01-0.03 por briefing
4. Añadir a `.env`:
   ```bash
   OPENAI_API_KEY=sk-...
   ```

### Anthropic Claude (Opcional)
1. Crear cuenta en: https://console.anthropic.com
2. Generar API key
3. Coste aproximado: $0.015-0.075 por briefing
4. Añadir a `.env`:
   ```bash
   ANTHROPIC_API_KEY=sk-ant-...
   ```

## Verificación de la Instalación

### 1. Verificar servicios corriendo
```bash
docker-compose ps
```

Todos los servicios deben estar en estado "Up":
- strategic-pulse-app
- strategic-pulse-db
- strategic-pulse-redis
- strategic-pulse-n8n
- strategic-pulse-ollama

### 2. Verificar logs
```bash
# Ver todos los logs
docker-compose logs -f

# Ver logs de un servicio específico
docker-compose logs -f app
```

### 3. Probar endpoints
```bash
# Generar briefing de prueba
curl -X POST http://localhost:3005/api/briefing/generate
```

### 4. Verificar Ollama (si aplica)
```bash
# Listar modelos instalados
docker exec strategic-pulse-ollama ollama list

# Probar modelo
docker exec -it strategic-pulse-ollama ollama run llama3.2 "Hola, ¿cómo estás?"
```

## Solución de Problemas

### Error: Puerto ya en uso
```bash
# Encontrar qué proceso usa el puerto
sudo lsof -i :3005

# Cambiar puerto en docker-compose.yml
ports:
  - "3006:3000"  # Cambiar 3005 por 3006 si es necesario
```

### Error: Ollama no descarga modelos
```bash
# Verificar espacio en disco
df -h

# Descargar modelo manualmente
docker exec -it strategic-pulse-ollama bash
ollama pull llama3.2
```

### Error: Base de datos no se conecta
```bash
# Reiniciar contenedor de PostgreSQL
docker-compose restart postgres

# Ver logs
docker-compose logs postgres
```

### Error: Out of memory
Si tienes poca RAM, edita `docker-compose.yml` y ajusta los límites:
```yaml
services:
  ollama:
    deploy:
      resources:
        limits:
          memory: 2G  # Reducir de 4G a 2G
```

## Actualizaciones

```bash
# Detener servicios
docker-compose down

# Actualizar código
git pull origin main

# Reconstruir e iniciar
docker-compose up -d --build

# Actualizar base de datos si hay cambios
cd app
npx prisma db push
cd ..
```

## Desinstalación

```bash
# Detener y eliminar contenedores
docker-compose down

# Eliminar volúmenes (⚠️ esto borra TODA la data)
docker-compose down -v

# Eliminar imágenes
docker-compose down --rmi all

# Eliminar directorio
cd ..
rm -rf Daily-Strategic-Pulse
```

## Soporte

Si encuentras problemas:
1. Revisa los logs: `docker-compose logs -f`
2. Consulta el README.md
3. Abre un issue en GitHub
4. Únete a nuestro Discord (próximamente)

---

¿Todo listo? ¡Abre http://localhost:3005 y comienza a usar Daily Strategic Pulse! 🚀
