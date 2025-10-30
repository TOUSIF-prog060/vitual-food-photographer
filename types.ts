
export interface Dish {
  name: string;
  description: string;
}

export enum ImageStyle {
  Rustic = 'Rustic/Dark',
  Modern = 'Bright/Modern',
  Social = 'Social Media',
}

export interface ImageResult {
  imageUrl: string;
  mimeType: string;
  loading: boolean;
  error?: string;
}
