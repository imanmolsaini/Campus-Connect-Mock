# Campus Connect NZ - Local Development Setup

## Prerequisites

Before you begin, ensure you have the following installed on your machine:

- **Node.js** (version 18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** - [Download here](https://git-scm.com/)
- **VS Code** - [Download here](https://code.visualstudio.com/)

## Step-by-Step Setup Instructions

### 1. Clone or Download the Project

If you have the project files:
```bash
# Navigate to your desired directory
cd /path/to/your/projects

# If you have a git repository
git clone <your-repo-url>
cd campus-connect-nz

# OR if you have project files, extract them to a folder named 'campus-connect-nz'
```

### 2. Open in VS Code

```bash
# Open the project in VS Code
code .

# OR open VS Code and use File > Open Folder to select the project directory
```

### 3. Install Recommended Extensions

When you open the project in VS Code, you'll see a notification to install recommended extensions. Click "Install All" or install them manually:

- Tailwind CSS IntelliSense
- Prettier - Code formatter
- ESLint
- TypeScript and JavaScript Language Features
- Auto Rename Tag
- Path Intellisense

### 4. Install Dependencies

Open the integrated terminal in VS Code (`Ctrl+`` ` or `View > Terminal`) and run:

```bash
npm install
```

This will install all required dependencies including:
- React 18 + TypeScript
- Tailwind CSS
- Supabase client
- React Router
- Lucide React icons
- Vite build tool

### 5. Setup Environment Variables

1. Copy the example environment file:
```bash
cp .env.example .env
```

2. Open `.env` file and update with your Supabase credentials:
```env
VITE_SUPABASE_URL=your_supabase_project_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

### 6. Setup Supabase Database

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project
3. Go to Settings > API to get your URL and anon key
4. Go to SQL Editor and run the database schema (see Database Setup section below)

### 7. Start Development Server

```bash
npm run dev
```

The application will start at `http://localhost:5173`

## Database Setup

Run this SQL in your Supabase SQL Editor:

```sql
-- Create users profile table
CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  bio TEXT,
  year_level TEXT,
  major TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create courses table
CREATE TABLE courses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  faculty TEXT NOT NULL,
  semester TEXT,
  credits INTEGER DEFAULT 15,
  lecturer TEXT,
  description TEXT,
  prerequisites TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create notes table
CREATE TABLE notes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  course_code TEXT NOT NULL,
  note_type TEXT NOT NULL,
  file_path TEXT,
  file_type TEXT,
  uploader_id UUID REFERENCES auth.users(id),
  downloads INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create reviews table
CREATE TABLE reviews (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  reviewer_id UUID REFERENCES auth.users(id),
  review_type TEXT NOT NULL, -- 'lecturer' or 'course'
  target_name TEXT NOT NULL, -- lecturer name or course name
  course_code TEXT NOT NULL,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  review_text TEXT NOT NULL,
  tags TEXT[],
  anonymous BOOLEAN DEFAULT false,
  helpful_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view all profiles" ON profiles FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Anyone can view courses" ON courses FOR SELECT USING (true);

CREATE POLICY "Anyone can view notes" ON notes FOR SELECT USING (true);
CREATE POLICY "Authenticated users can upload notes" ON notes FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Anyone can view reviews" ON reviews FOR SELECT USING (true);
CREATE POLICY "Authenticated users can create reviews" ON reviews FOR INSERT WITH CHECK (auth.role() = 'authenticated');
```

## Available Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint

# Type checking
npm run type-check
```

## Project Structure

```
campus-connect-nz/
├── src/
│   ├── components/          # Reusable UI components
│   ├── contexts/           # React context providers
│   ├── pages/              # Page components
│   ├── lib/                # Utilities and configurations
│   └── types/              # TypeScript type definitions
├── public/                 # Static assets
├── .vscode/               # VS Code settings and extensions
└── README.md              # Project documentation
```

## Testing the Application

1. **Register**: Use an email ending with `@autuni.ac.nz`
2. **Verify Email**: Check your email for verification link
3. **Login**: Access the dashboard and explore features
4. **Upload Notes**: Test the file upload functionality
5. **Write Reviews**: Test the review system

## Troubleshooting

### Common Issues:

1. **Port already in use**: Change port in `vite.config.ts` or kill the process using port 5173
2. **Environment variables not loading**: Restart the dev server after updating `.env`
3. **Supabase connection issues**: Verify your URL and API key are correct
4. **TypeScript errors**: Run `npm run type-check` to see detailed errors

### Getting Help:

- Check the browser console for errors
- Verify all dependencies are installed: `npm install`
- Ensure Node.js version is 18 or higher: `node --version`
- Check Supabase project status and credentials

## Next Steps

Once you have the basic setup running:

1. Customize the branding and colors in `tailwind.config.js`
2. Add more course data in Supabase
3. Implement file upload functionality
4. Add more features from your development plan
5. Deploy to production when ready

Happy coding! 🚀