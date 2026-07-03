// Kullanıcı Tipi
export interface User {
  id: string;
  username: string;
  email: string;
  password: string;
  name: string | null;
  bio: string | null;
  country: string | null;
  avatar: string | null;
  createdAt: string;
  updatedAt?: string;
}

// Video Tipi
export interface Video {
  id: string;
  title: string;
  url: string;
  thumbnail: string | null;
  publicId: string;
  views: number;
  userId: string;
  createdAt: string;
  updatedAt?: string;
  user?: User;
}

// Takip Tipi
export interface Follow {
  id: string;
  followerId: string;
  followingId: string;
  createdAt: string;
  follower?: User;
  following?: User;
}

// Story Tipi
export interface Story {
  id: string;
  url: string;
  publicId: string;
  expiresAt: string;
  userId: string;
  createdAt: string;
  user?: User;
}

// Like Tipi
export interface Like {
  id: string;
  userId: string;
  videoId: string;
  createdAt: string;
  user?: User;
  video?: Video;
}

// Comment Tipi
export interface Comment {
  id: string;
  content: string;
  userId: string;
  videoId: string;
  createdAt: string;
  user?: User;
  video?: Video;
}