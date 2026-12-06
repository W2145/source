export interface Book {
    id: string;
    title: string;
    author: string;
    category: string;
    publishedYear: number;
    coverImage: string;
    isAvailable: boolean;
    borrowedBy?: string | null;
}