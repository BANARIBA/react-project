import { Document } from 'mongoose';

export type IProject = Document & {
  project_name: string;
  client_name: string;
  description: string;
};
