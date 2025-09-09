#!/bin/bash

# Facts App Environment Setup Script

echo "🎬 Setting up Facts App environment..."

# Check if .env file exists
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cat > .env << EOF
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/facts_app?schema=public"

# NextAuth.js
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="$(openssl rand -base64 32)"

# Google OAuth
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# OpenAI
OPENAI_API_KEY="your-openai-api-key"
EOF
    echo "✅ .env file created with random NEXTAUTH_SECRET"
    echo "⚠️  Please update the other environment variables with your actual values"
else
    echo "⚠️  .env file already exists, skipping creation"
fi

echo ""
echo "🔧 Next steps:"
echo "1. Update .env file with your actual credentials:"
echo "   - DATABASE_URL (PostgreSQL connection string)"
echo "   - GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET (from Google Cloud Console)"
echo "   - OPENAI_API_KEY (from OpenAI Platform)"
echo ""
echo "2. Set up your PostgreSQL database:"
echo "   - Create a database named 'facts_app'"
echo "   - Update DATABASE_URL in .env"
echo ""
echo "3. Run database migrations:"
echo "   npx prisma migrate dev --name init"
echo ""
echo "4. Start the development server:"
echo "   npm run dev"
echo ""
echo "🎉 Happy coding!"
