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
                <div id="cases">
                {#each projects as x}
                    <Case project={x} openModal={() => {
                        window.open(`/Projects?project=${x.name}`, '_self');
                    }}/>
                {/each}
                </div>
                <a href="/Projects">View all projects &rarr; </a>
            </div>
            
            {:else}
                <div id="protection"><DataLoading /></div>
            {/if}
        </div>
        <!-- <img src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvW2jXorDcuGUNTFpAegqf0X6FfCi7FLF4WpZ4oyrwqA&s=10"} id="faceImage" alt="Face placeholder"/> -->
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
        /* grid-template-columns: 6fr 5fr 5fr; */
        grid-template-rows: 6fr 6fr;
        grid-template-areas:
        "p p"
        "a i";
        height: 50rem;
        gap: 1%;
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
    }

    #caseFrame > a:hover {
        transition: all 0.15s linear;
        color: rgb(80, 80, 109);
    }

    #cases {
        display: flex;
        flex-direction: row;
        width: 82%;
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
            font-size: 3.5rem;
        }

        #sub {
            font-size: 1.2rem;
            /* margin: 1rem 0; */
        }

        #subsub {
            margin-top: 0.4rem;
        }

        #frame {
            width: 95%;
            grid-template-columns: auto;
            grid-template-rows: 3fr 2fr 2fr;
            grid-template-areas:
            "p"
            "a"
            "i";
            gap: 0.5%;
        }

        #abouttext {
            font-size: 1.4rem;
        }

        #abouttext:hover {
            font-size: 1.4rem;
        }

        #ptitle {
            text-align: center;
            width: 100%;
            display: block;
        }

        #caseFrame {
            display: grid;
            grid-template-areas:
            "c"
            "a";
        }

        #cases {
            grid-area: c;
            width: 100%;
            margin-bottom: 0.2rem;
        }

        #caseFrame > a {
            grid-area: a;
            font-size: 1rem;
        }
    }
</style>