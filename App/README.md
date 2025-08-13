# Campus Connect NZ 🎓

A modern university platform for AUT students to share notes, review courses, and connect with their academic community.

## Features

- 🔐 **Secure Authentication** - AUT University email verification (@autuni.ac.nz only)
- 📚 **Note Sharing** - Upload and download study materials
- ⭐ **Course Reviews** - Review lecturers and courses anonymously
- 🏫 **Course Directory** - Browse available courses and connect with classmates
- 👤 **User Profiles** - Track your contributions and activity
- 📱 **Responsive Design** - Works perfectly on all devices

## Tech Stack

- **Frontend**: React 18 + TypeScript + Tailwind CSS
- **Backend**: Supabase (PostgreSQL + Auth + Storage)
- **Icons**: Lucide React
- **Build Tool**: Vite

## Quick Start

### Prerequisites

- Node.js 18+ 
- A Supabase account

### 1. Clone and Install

```bash
git clone <repository-url>
cd campus-connect-nz
npm install
```

### 2. Environment Setup

1. Create a new Supabase project at [supabase.com](https://supabase.com)
2. Copy `.env.example` to `.env`
3. Fill in your Supabase credentials:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Database Setup

Run these SQL commands in your Supabase SQL editor:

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

### 4. Start Development Server

```bash
npm run dev
```

Visit `http://localhost:5173` to see the app!

## Usage

### Registration & Login

1. **Sign Up**: Use your AUT University email (@autuni.ac.nz)
2. **Email Verification**: Check your email and click the verification link
3. **Complete Profile**: Add your details and start using the platform

### Features Guide

#### 📚 Sharing Notes
- Go to **Notes** → **Upload Notes**
- Select course, add title and description
- Upload your PDF/DOCX files
- Help fellow students learn!

#### ⭐ Writing Reviews  
- Visit **Reviews** → **Write Review**
- Choose lecturer or course review
- Rate and provide honest feedback
- Post anonymously if preferred

#### 🏫 Browsing Courses
- Explore the **Course Directory**
- Search by course code or lecturer
- View available notes and reviews
- Connect with classmates

## Email Restriction

This platform is **exclusively for AUT University students**. Only emails ending with `@autuni.ac.nz` are accepted during registration and login.

## Project Structure

```
src/
├── components/          # Reusable UI components
├── contexts/           # React context providers (Auth, Toast)
├── pages/              # Page components
├── lib/                # Utilities and configurations
└── types/              # TypeScript type definitions
```

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## Deployment

The app is ready to deploy to platforms like:
- **Vercel** (recommended for frontend)
- **Netlify** 
- **Supabase Hosting**

Make sure to set environment variables in your deployment platform.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## Support

For support or questions:
- Check the documentation
- Create an issue on GitHub
- Contact the development team

## License

This project is licensed under the MIT License.

---

**Built with ❤️ for AUT University students**