<script lang="ts">
    import {fly} from 'svelte/transition'
    import Sbtn from '../lib/Sbtn.svelte'
    import G from '../assets/github.png'
    import L from '../assets/in.png'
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
            <a href="/Projects">View All Projects</a>
        </div>
        <div id="abouttext" class="hometitle">
            <a href="/About">More About Me!</a>
        </div>
        <div id="image2" class="hometitle">
            <a href="/Pictures">Places I've Been</a>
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
        width: 89%;
        display: grid;
        grid-template-columns: 5fr 5fr;
        grid-template-rows: 3fr 3fr 5fr;
        grid-template-areas:
        "t i"
        "t i"
        "p p";
        height: 38rem;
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

    #projects {
        grid-area: p;
        background: url('../assets/projects.png');
        background-size: cover;
        font-size: 3.2rem;
        padding-top: 1rem;
        transition: all 0.3s linear;
    }

    #projects:hover {
        cursor: pointer;
        border-radius: 1.2rem;
        font-size: 3.25em;
        transition: all 0.3s linear;
    }

    #abouttext {
        grid-area: t;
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