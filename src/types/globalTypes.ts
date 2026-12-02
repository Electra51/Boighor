export interface IBook {
  _id: string;
  title: string;
  image: string;
  publication_date: string;
  genre: string;
  author: string;
  price: string;
  description: string;
  status: boolean;
  rating?: number;
  comments?: string[];
}

export interface IApiResponse<T> {
  status: boolean;
  data: T;
}

export interface IAddBookPayload {
  title: string;
  author: string;
  image: string;
  genre: string;
  publication_date: string;
  price: string;
  description: string;
}

export interface ICommentPayload {
  comment: string;
}

export interface ICommentResponse {
  comments: string[];
}

export interface IDeleteBookArgs {
  id: string;
  data: IBook;
}

export interface ICommentArgs {
  id: string;
  data: ICommentPayload;
}

export interface IRegisterPayload {
  email: string;
  password: string;
  'confirm-password': string;
}

export interface IRegisterResponse {
  acknowledged: boolean;
  insertedId: string;
}
