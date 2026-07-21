export interface User {
  id: string;
  name: string;
  userName: string;
}

export interface Note {
  id: string;
  owner: User;
  collaborators: User[];
  createdDateTime: string;
  title: string;
  body: string;
}
