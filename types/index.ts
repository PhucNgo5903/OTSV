export type ID = string;


export interface Instructor {
id: ID;
name: string;
bio?: string;
avatarUrl?: string;
}


export interface Lesson {
id: ID;
title: string;
durationMinutes?: number;
videoUrl?: string; // could be YouTube or mp4
content?: string; // HTML or markdown
}


export interface QuizQuestion {
id: ID;
question: string;
options: string[];
answerIndex: number; // index of correct option
}


export interface Course {
id: ID;
slug: string;
title: string;
shortDesc: string;
longDesc?: string;
category: string;
level?: 'Beginner' | 'Intermediate' | 'Advanced';
price?: number; // 0 means free
instructor: Instructor;
lessons: Lesson[];
quiz?: QuizQuestion[];
thumbnail?: string;
}