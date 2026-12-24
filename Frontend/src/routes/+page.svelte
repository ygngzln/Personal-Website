<script lang="ts">
    import {fly} from 'svelte/transition'
    import Sbtn from '../lib/Sbtn.svelte'
    import G from '../assets/github.png'
    import L from '../assets/in.png';
    import Case from '../lib/Case.svelte';
    import { getProjects } from "../lib/projects";
    import { onMount } from 'svelte';
    import DataLoading from '$lib/DataLoading.svelte';

    let projects: any[] = [];
    let loaded = false;

    onMount(async () => {
        projects = (await getProjects()).slice(0, 2);
        loaded = true;
    });
</script>

<div id="image" in:fly={{x:-500, duration: 350}}>
    <span id="title">
        Yigeng Lin
    </span>
    <span id="sub">
        Computer Science @ UC Santa Barbara
    </span>
    <span id="subsub">
        First year currently looking for early internships, hackathons, or research.
    </span>
    <span id="others">
        <Sbtn link="https://github.com/ygngzln" text="GitHub" img={G} />
        <Sbtn link="https://www.linkedin.com/in/yigeng-lin-b12268295/" text="LinkedIn" img={L} />
    </span>
    <hr>
    <div id="frame">
        <div id="projects" class="hometitle">
            <div id="ptitle">
                <span id="ptitletext">Recent projects</span>
            </div>
            {#if loaded}
            <div id="caseFrame">
                {#each projects as x}
                    <Case project={x} openModal={() => {
                        //REDIRECT TO PROJECTS WITH THIS PROJECT OPEN IN MODAL
                    }}/>
                {/each}
                <a href="/Projects">View all projects &rarr; </a>
            </div>
            
            {:else}
                <div id="protection"><DataLoading /></div>
            {/if}
        </div>
        <img src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvW2jXorDcuGUNTFpAegqf0X6FfCi7FLF4WpZ4oyrwqA&s=10"} id="faceImage" alt="Face placeholder"/>
        <div id="abouttext" class="hometitle">
            <a href="/About">More About Me</a>
        </div>
        <div id="image2" class="hometitle">
            <a href="/Pictures">Places and Things</a>
        </div>
    </div>
</div>

<style>
    #image {
        position: relative;
        max-width: 100%;
        text-align: center;
        background-color: #dce7ec;
        color: black;
        display: flex;
        align-items: center;
        flex-direction: column;
        justify-content: center;
        padding: 0.5em 2em 3em 2em;
    }

    #image > hr {
        width: 90%;
        margin: 0.9rem 0 0.5rem 0;
        background: rgb(22, 22, 22);
    }

    #title {
        font-size: 4rem;
        font-family: 'Playfair';
        letter-spacing: 0.05em;
        margin-bottom: 0.3rem;
    }

    #sub {
        margin: 0.2rem 0;
        font-size: 1.4rem;
        color: rgb(58, 58, 58);
        font-family: 'Alice';
    }

    #subsub {
        margin: 0.2rem 0 0.7rem 0;
        font-size: 1.1rem;
        font-weight: bold;
        color: rgb(37, 37, 37);
        font-family: 'Alice';
    }

    #frame {
        width: 89.5%;
        display: grid;
        grid-template-columns: 6fr 5fr 5fr;
        grid-template-rows: 16fr 6fr 6fr 7fr;
        grid-template-areas:
        "p p p"
        "f a a"
        "f a a"
        "i i i";
        height: 55rem;
        gap: 2%;
        margin-top: 1rem;
    }

    .hometitle {
        background-repeat: no-repeat;
        font-family: "Quat";
        border-radius: 15px;
    }

    .hometitle > :global(a) {
        height: 100%;
        width: 100%;
        color: white;
        display: flex;
        justify-content: center;
        text-shadow: 2px -2px 0 #000, -2px 2px 0 #000, 2px 2px 0 #000, -2px -2px 0 #000;
        align-items: center;
        text-decoration: none;
    }

    #caseFrame {
        margin-top: 1rem;
        width: 100%;
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-items: center;
    }

    #caseFrame > a {
        text-decoration: none;
        color: rgb(97, 98, 152);
        font-weight: lighter;
        font-size: 1.15rem;
        transition: all 0.15s linear;
        flex: 2;
        /* text-align: left; */
    }

    #caseFrame > a:hover {
        transition: all 0.15s linear;
        color: rgb(80, 80, 109);
    }

    #projects {
        grid-area: p;
        background-size: cover;
    }

    #ptitle {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-family: 'Alice';
        font-size: 1.6rem;
    }

    #ptitletext {
        font-weight: bold;
    }

    #faceImage {
        grid-area: f;
        height: 100%;
        width: 100%;
    }

    #abouttext {
        grid-area: a;
        display: flex;
        justify-content: center;
        align-items: center;
        background: url('../assets/wah1.jpg');
        background-size: cover;
        background-position-y: 42%;
        font-size: 3rem;
        transition: all 0.4s linear;
    }

    #abouttext:hover {
        cursor: pointer;
        border-radius: 1.2rem;
        font-size: 3.1rem;
        transition: all 0.3s linear;
    }

    #image2 {
        background: url("../assets/pictures/woah.png");
        background-size: cover;
        grid-area: i;
        cursor: pointer;
        background-position-y: 35%;
        background-position-x: -20%;
        border-radius: 15px;
        font-size: 3rem;
        text-align: center;
        text-shadow: 1.8px -1.8px 0 #000, -1.8px 1.8px 0 #000, 1.8px 1.8px 0 #000, -1.8px -1.8px 0 #000;
        transition: all 0.6s;
    }

    #image2:hover {
        font-size: 3.1rem;
        border-radius: 1.2rem;
    }
    
    #others {
        position: relative;
        gap: 1em;
        margin-bottom: 0.4em;
        display: flex;
        align-items: center;
        justify-content: right;
    }

    @media screen and (max-width: 414px) {
        #title {
            font-size: 4rem;
        }

        #sub {
            font-size: 2.1rem;
            text-shadow: 0.2px -0.2px 1px #000, -0.5px 0.5px 1px #000, 0.5px 0.5px 1px #000, -0.5px -0.5px 1px #000;
            margin: 1rem 0;
            color: rgb(194, 103, 129);
        }

        #frame {
            grid-template-areas:
            "p"
            "t"
            "i";
            grid-template-columns: auto;
        }

        #projects {
            font-size: 3rem;
            padding-top: 0;
        }

        #abouttext {
            font-size: 2.75rem;
        }

        #image2 {
            font-size: 2.75rem;
        }

        #image2:hover {
            font-size: 2.8rem;
        }
    }
</style>