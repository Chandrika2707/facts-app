# Cinema Secrets

A modern web application that allows users to sign in with Google OAuth and discover amazing facts about their favorite movies using OpenAI's API. Features a sleek dark theme with glassmorphism effects and smooth animations.

## Features

- 🔐 Google OAuth authentication
- 🎬 Favorite movie input for first-time users
- 🤖 AI-generated movie facts using OpenAI
- 🔄 Auto-generate new facts on page refresh
- 👤 User profile display (name, email, photo)
- 🚪 Logout functionality
- 🛡️ Route protection and redirects
- 🎨 Modern dark theme with glassmorphism effects
- ✨ Smooth animations and hover effects

## Tech Stack

- **Frontend**: Next.js 15 with TypeScript
- **Styling**: Tailwind CSS with custom animations
- **Authentication**: NextAuth.js with Google OAuth
- **Database**: PostgreSQL with Prisma ORM
- **AI**: OpenAI GPT-3.5-turbo for movie facts
- **Deployment**: Ready for Vercel

## Prerequisites

Before running this application, you need:

1. **Node.js** (v18 or higher)
2. **PostgreSQL** database
3. **Google OAuth** credentials
4. **OpenAI API** key

## Quick Start

### 1. Clone the Repository

```bash
git clone <your-github-repo-url>
cd facts-app
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/facts_app?schema=public"

# NextAuth.js
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# Google OAuth
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# OpenAI
OPENAI_API_KEY="your-openai-api-key"
```

**Note**: You can use the provided setup script to create a basic `.env` file:
```bash
npm run setup
```

### 4. Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google+ API
4. Go to "Credentials" and create OAuth 2.0 Client ID
5. Add authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback/google` (for development)
   - `https://yourdomain.com/api/auth/callback/google` (for production)
6. Copy the Client ID and Client Secret to your `.env` file

### 5. OpenAI API Setup

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Create an account and get your API key
3. Add the API key to your `.env` file

### 6. Database Setup

1. Create a PostgreSQL database named `facts_app`
2. Update the `DATABASE_URL` in your `.env` file with your database credentials
3. Run the Prisma migrations:

```bash
npx prisma migrate dev --name init
```

4. Generate the Prisma client:

```bash
npx prisma generate
```

### 7. Run the Application

```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

## Alternative Setup (Using Setup Script)

If you prefer a guided setup, you can use the provided setup script:

```bash
npm run setup
```

This will:
- Create a `.env` file with placeholder values
- Generate a random `NEXTAUTH_SECRET`
- Provide instructions for the remaining setup steps

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/     # NextAuth.js API routes
│   │   ├── movie-fact/             # OpenAI movie fact generation
│   │   └── user/movie/             # User favorite movie API
│   ├── dashboard/                  # Main dashboard page
│   ├── login/                      # Login page
│   ├── movie-setup/                # First-time user movie input
│   ├── layout.tsx                  # Root layout with SessionProvider
│   └── page.tsx                    # Home page with redirects
├── components/
│   └── SessionProvider.tsx         # NextAuth session provider
└── lib/
    ├── auth.ts                     # NextAuth configuration
    ├── openai.ts                   # OpenAI integration
    └── prisma.ts                   # Prisma client
```

## API Endpoints

- `GET /api/auth/[...nextauth]` - NextAuth.js authentication
- `POST /api/user/movie` - Save user's favorite movie
- `GET /api/movie-fact` - Generate new movie fact

## User Flow

1. **First Visit**: User is redirected to login page
2. **Login**: User signs in with Google OAuth
3. **Movie Setup**: First-time users enter their favorite movie
4. **Dashboard**: Users see their profile and movie facts (auto-generated on page load)
5. **Refresh**: Users can refresh the page to get new facts
6. **Logout**: Users can sign out and are redirected to login

## Database Schema

The application uses the following Prisma models:

- `User` - User information including favorite movie
- `Account` - OAuth account information
- `Session` - User sessions
- `VerificationToken` - Email verification tokens

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Environment Variables for Production

Make sure to update these for production:

- `NEXTAUTH_URL` - Your production domain
- `GOOGLE_CLIENT_ID` - Production OAuth credentials
- `GOOGLE_CLIENT_SECRET` - Production OAuth credentials
- `DATABASE_URL` - Production database URL

## Development Notes

- The application uses NextAuth.js for authentication with Google OAuth
- Prisma is used as the ORM for database operations
- OpenAI GPT-3.5-turbo generates movie facts
- Tailwind CSS provides responsive styling
- TypeScript ensures type safety throughout the application

## Testing

To test the application:

1. Start the development server: `npm run dev`
2. Navigate to `http://localhost:3000`
3. Sign in with Google
4. Enter your favorite movie (first-time users)
5. View your dashboard with auto-generated movie facts
6. Refresh the page to get new facts
7. Test logout functionality

## Troubleshooting

### Common Issues

1. **Database Connection**: Ensure PostgreSQL is running and credentials are correct
2. **Google OAuth**: Verify redirect URIs match your domain
3. **OpenAI API**: Check API key is valid and has credits
4. **Environment Variables**: Ensure all required variables are set

### Logs

Check the browser console and terminal for error messages. The application includes comprehensive error handling and logging.

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add some feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## License

This project is created for educational purposes as part of a coding exercise.

## Support

If you encounter any issues or have questions:

1. Check the [Troubleshooting](#troubleshooting) section
2. Review the console logs for error messages
3. Ensure all environment variables are properly set
4. Verify your database connection and API credentials

---

**Happy coding! 🎬✨**