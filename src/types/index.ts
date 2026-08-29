export enum UserRole {
  Admin = "ADMIN",
  ContentManager = "CONTENT_MANAGER",
  Instructor = "INSTRUCTOR",
  Student = "STUDENT",
}

export interface User {
  id: number | string;
  documentId?: string;
  username: string;
  email: string;
  role: UserRole;
}

export interface Lesson {
  id: number | string;
  documentId?: string;
  title: string;
  content?: string | null;
  videoUrl?: string | null;
  hasVideo?: boolean;
  position: number;
  completed?: boolean;
}

export interface Course {
  id: number | string;
  documentId?: string;
  slug: string;
  title: string;
  description: string;
  coverImageUrl?: string | null;
  instructor?: Pick<User, "id" | "username"> | null;
  lessons?: Lesson[];
  lessonCount?: number;
  completedLessons?: number;
  progress?: number;
  enrolled?: boolean;
  publishedAt?: string | null;
}

export interface Enrollment {
  id: number | string;
  course: Course;
  completedLessons: number;
  totalLessons: number;
  progress: number;
}

export interface QuizOption {
  id: number | string;
  text: string;
}
export interface QuizQuestion {
  id: number | string;
  prompt: string;
  options: QuizOption[];
  required?: boolean;
}
export interface Quiz {
  id: number | string;
  title: string;
  courseId?: number | string;
  questions: QuizQuestion[];
}
export interface ManagedQuiz extends Omit<Quiz, "questions"> {
  questions: Array<
    Omit<QuizQuestion, "options"> & {
      options: Array<QuizOption & { isCorrect?: boolean }>;
    }
  >;
}
export interface QuizAnswer {
  questionId: number | string;
  optionId: number | string;
}
export interface QuizResult {
  id: number | string;
  quizTitle: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  submittedAt?: string | null;
}

export type BlogStatus = "draft" | "published";
export interface BlogPost {
  id: number | string;
  documentId?: string;
  slug: string;
  title: string;
  body: string;
  excerpt?: string;
  coverImageUrl?: string | null;
  status: BlogStatus;
  publishedAt?: string | null;
  author?: Pick<User, "id" | "username"> | null;
}

export interface PlatformStats {
  totalUsers: number;
  students: number;
  instructors: number;
  contentManagers: number;
  totalCourses: number;
  totalEnrollments: number;
}

export interface StudentProgress {
  id: number | string;
  student: Pick<User, "id" | "username" | "email">;
  course: Pick<Course, "id" | "title">;
  completedLessons: number;
  totalLessons: number;
  progress: number;
}

export interface CourseLessonProgress {
  completedLessonIds: Array<number | string>;
  completedLessons: number;
  totalLessons: number;
  percentage: number;
}

export interface Paginated<T> {
  data: T[];
  meta?: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}
