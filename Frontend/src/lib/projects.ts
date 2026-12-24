import axios from "axios";

let stringstart:string;
if(import.meta.env.VITE_NODE_ENV === "development") {
    stringstart = "http://localhost:4000/";
} else {
    stringstart = import.meta.env.VITE_BACKEND;
}
let uri:string = stringstart + "api/v1/projects"

let cache: Project[] | null = null;
let lastFetch = 0;

const CACHE_DURATION = 3600 * 1000;

export async function getProjects() {
    if (cache !== null && Date.now() - lastFetch < CACHE_DURATION) {
        return cache;
    }
    var list:Project[] = await axios.get<Project[]>(uri).then((res) => res.data);
    var srclist:string[] = Array.from(list, (x:any) => import.meta.env.VITE_BACKEND + "api/v1/imgs/"+ x.img);
    cache = list.map((project, idx) => ({
        ...project,
        src: srclist[idx],
    }));
    // cache.reverse();
    lastFetch = Date.now();

    return cache;
}