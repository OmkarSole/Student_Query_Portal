
export interface User {
  id: string;
  name: string;
  email: string;
  role: "student" | "professional";
}

export interface Query {
  id: string;
  title: string;
  description: string;
  author: User;
  responses: Answer[];
  status: "answered" | "unanswered";
  tags: string[];
  createdAt: string;
}

export interface Answer {
  id: string;
  content: string;
  author: User;
  createdAt: string;
}
