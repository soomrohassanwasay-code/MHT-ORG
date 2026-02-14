
export interface Cause {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  isUrgent?: boolean;
}

export interface FocusArea {
  title: string;
  description: string;
  icon: string;
}

export interface NavigationLink {
  label: string;
  path: string;
  children?: NavigationLink[];
}
