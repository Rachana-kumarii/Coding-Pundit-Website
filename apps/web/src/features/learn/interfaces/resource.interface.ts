export interface LearnResource {
  name: string;
  description: string;
  url: string;
}

export interface LearnResourceGroup {
  id: string;
  title: string;
  description: string;
  resources: LearnResource[];
}
