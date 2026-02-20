export interface ISidebar {
  [key: string]: ISidebarItem[];
}

export interface ISidebarItem {
  name: string;
  url: string;
  icon: React.ReactNode;
}

export interface ISidebarHeader {
  children?: React.ReactNode;
}
