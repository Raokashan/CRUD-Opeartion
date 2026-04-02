-- DropForeignKey (optional, agar table drop kar rahe ho)
ALTER TABLE "_StudentCourses" DROP CONSTRAINT IF EXISTS "_StudentCourses_A_fkey";
ALTER TABLE "_StudentCourses" DROP CONSTRAINT IF EXISTS "_StudentCourses_B_fkey";

-- Drop the join table
DROP TABLE IF EXISTS "_StudentCourses";

-- Add 'code' column to Course, with default for existing rows
ALTER TABLE "Course"
ADD COLUMN IF NOT EXISTS "code" TEXT NOT NULL DEFAULT 'UNKNOWN';

-- Add 'courseCode' column to Student (optional)
ALTER TABLE "Student"
ADD COLUMN IF NOT EXISTS "courseCode" TEXT;

-- Create unique index for Course.code
CREATE UNIQUE INDEX IF NOT EXISTS "Course_code_key" ON "Course"("code");
