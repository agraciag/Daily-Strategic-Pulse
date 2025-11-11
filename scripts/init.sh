#!/bin/bash

echo "🧭 Daily Strategic Pulse - Initialization Script"
echo "================================================"
echo ""

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker and try again."
    exit 1
fi

echo "✅ Docker is running"
echo ""

# Check if .env exists
if [ ! -f ".env" ]; then
    echo "📝 Creating .env file from template..."
    cp .env.example .env
    echo "✅ .env file created. Please edit it with your configuration."
    echo ""
    echo "⚠️  Important: Configure at least the AI_PROVIDER setting"
    echo ""
    read -p "Press enter to continue after editing .env..."
fi

echo "🐳 Starting Docker Compose services..."
docker-compose up -d

echo ""
echo "⏳ Waiting for services to be ready..."
sleep 10

# Check if Ollama container is running
if docker ps | grep -q strategic-pulse-ollama; then
    echo ""
    echo "🤖 Ollama container is running"

    # Check AI_PROVIDER from .env
    if grep -q "AI_PROVIDER=ollama" .env 2>/dev/null; then
        echo "📥 Pulling Ollama model (this may take a few minutes)..."

        # Get model from .env or use default
        MODEL=$(grep OLLAMA_MODEL .env | cut -d '=' -f2 | tr -d ' ' | head -1)
        if [ -z "$MODEL" ]; then
            MODEL="llama3.2"
        fi

        echo "   Pulling model: $MODEL"
        docker exec strategic-pulse-ollama ollama pull $MODEL

        if [ $? -eq 0 ]; then
            echo "✅ Ollama model pulled successfully"
        else
            echo "⚠️  Failed to pull Ollama model. You can do it manually later:"
            echo "   docker exec -it strategic-pulse-ollama ollama pull $MODEL"
        fi
    fi
fi

echo ""
echo "📦 Installing app dependencies..."
cd app && npm install
cd ..

echo ""
echo "🗄️  Setting up database..."
cd app && npx prisma generate && npx prisma db push
cd ..

echo ""
echo "================================================"
echo "✅ Initialization complete!"
echo ""
echo "🌐 Services running:"
echo "   • Dashboard:    http://localhost:3000"
echo "   • n8n:          http://localhost:5678 (admin/admin123)"
echo "   • PostgreSQL:   localhost:5432"
echo "   • Redis:        localhost:6379"
echo "   • Ollama:       http://localhost:11434"
echo ""
echo "📖 Next steps:"
echo "   1. Open http://localhost:3000 in your browser"
echo "   2. Configure n8n workflows at http://localhost:5678"
echo "   3. Review the README.md for more information"
echo ""
echo "🛑 To stop all services:"
echo "   docker-compose down"
echo ""
