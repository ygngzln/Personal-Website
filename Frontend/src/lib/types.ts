export {}; 

declare global {
  interface Project {
        img: string;
        language: string;
        project?: string | null;
        name: string;
        shortDesc: string;
        longDesc: string;
        techDesc: string;
        gallery: string[];
        src: string;
  }
}
