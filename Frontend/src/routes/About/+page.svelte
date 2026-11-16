<script lang="ts">
import linked from '../../assets/icons/linkedin.png';
import github from '../../assets/icons/github.png';
import gmail from '../../assets/icons/gmail.png';
import pinksky from '../../assets/pinksky.jpg'
import {fly} from 'svelte/transition'

let icons:string[] = [linked, github, gmail];
let names:string[] = ["LinkedIn", "GitHub", "Gmail"];
let links:string[] = [
    "https://www.linkedin.com/in/yigeng-lin-b12268295/",
    "https://github.com/ygngzln",
    "mailto:ygngzln@gmail.com"
];

const basictext:string = "My name is Yigeng Lin and I'm an undergrad Computer Science student. I've made a variety of projects mostly in Javascript and Godot. Avid Minecraft and Tetris player. I enjoy outdoorsy stuff camping/biking/hiking/jogging/etc. Currently looking for any opportunities: projects, internships, research, or the sort.";
const basictext2:string = "Based in Bay Area, California but currently studying in Santa Barbara @ UC Santa Barbara. Organizations I'm affiliated with: SSBU weeklies, TASA. I used to be a youth leader at White Stag Leadership Development Monterey for four years and gained massive leadership and management abilities, especially serving as the assistant senior patrol counselor in 2025-26.";
const goalstext:string = "I have aspirations to help make a larger-scale project one day and I'd like to make a project that has a tangible impact on others. Other than programming stuff, I always want to be better skilled at all my hobbies.";
const progtext:string = "I have considerable experience in Godot, JS/TS, C++, Svelte, React, APIs, and databases. Using AI to help me code, debug, and polish has made coding much easier and I believe it's a very convenient modern development. Visit my projects tab for a collection of some work I've done over the years. For general software development, I'm most proud of this website!";
</script>

<div id="background">
    <img src={pinksky} alt='pink sky bg' class="bg-img" loading='lazy'/>
    <div id="gridwrapper">
        <div id="title" in:fly={{y:-200, duration: 500}}>ABOUT ME</div>
        <div class="basictext aboutText" id="basic1">{basictext}</div>
        <div id="basics" class="aboutTitle">Basic Info</div>
        <div class="basictext aboutText" id="basic2">{basictext2}</div>
        <div id="goalstext" class="aboutText">{goalstext}</div>
        <div id="goals" class="aboutTitle">Goals</div>
        <div id="prog" class="aboutTitle">CS</div>
        <div id="progtext" class="aboutText">{progtext}</div>
    </div>
    <div id="contactwrapper">
        <div id="contacts">Contact Info</div>
        {#each names as x, i}
            <a href={links[i]} target="_blank"><img class="linkimg" src={icons[i]} alt={names[i]}/></a>
        {/each}
    </div>
</div>

<style>
    #background {
        position: relative;
        display: flex;
        align-items: center;
        flex-direction: column;
    }

    .bg-img {
        position: absolute;
        left: 0;
        width: 100%;
        height: 100%;
        top: 0;
        z-index: -1;
        object-fit: cover;
    }

    #gridwrapper {
        width: 100%;
        display: grid;
        grid-template-columns: 3fr 3fr 3fr 3.5fr;
        grid-template-rows: 2fr 1.2fr 1fr 1.75fr;
        grid-template-areas:
        "t t t t"
        "p p pi pi"
        "p p pii pii"
        "g gi h ht";
        justify-items: center;
        gap: 0.4rem;
    }

    #title {
        font-size: 8.2vw;
        letter-spacing: 0.6rem;
        grid-area: t;
        color: black;
        font-family:'Chicken';
        text-shadow: 0.15rem 0.15rem 8px white, 0.15rem -0.15rem 4px white, -0.1rem -0.1rem 8px white, -0.2rem 0.2rem 4px white;
        display: flex;
        justify-content: center;
        align-items: center;
    }

    #basic1 {
        grid-area: pi;
    }

    #basic2 { 
        grid-area: pii;
    }

    .aboutTitle {
        width: 100%;
        letter-spacing: 4px;
        box-sizing: border-box;
        display: flex;
        font-family: 'Quat';
        justify-content: center;
        align-items: center;
        color: white;
        opacity: 0.95;
    }

    .aboutTitle:hover {
        opacity: 1;
    }

    .aboutText {
        color: rgb(244, 241, 241);
        width: 100%;
        font-size: 1.2rem;
        letter-spacing: 0.04em;
        box-sizing: border-box;
        display: flex;
        justify-content: center;
        font-family: 'Quatsan';
        opacity: 0.96;
        padding: 0.8rem 1rem 0.9rem 1rem;
        background: rgba(17, 0, 54, 0.95);
    }

    .aboutText:hover {
        opacity: 1;
    }

    #basics {
        font-size: 7vw;
        background: rgba(30, 24, 42, 0.95);
        grid-area: p;
        font-weight: bold;
        height: 100%;
    }

    #goals {
        background-color: rgba(74, 3, 74, 0.95);
        grid-area: g;
        font-size: 7vw;
    }

    #goalstext {
        grid-area: gi;
    }

    #prog {
        font-size: 7vw;
        grid-area: h;
        background-color: rgba(59, 4, 14, 0.95);
    }

    #progtext {
        grid-area: ht;
    }

    #contacts {
        font-family: 'Cool';
        font-size: 6vw;
        letter-spacing: 3px;
        position: relative;
        height: 100%;
        box-sizing: border-box;
        text-align: center;
        display: flex;
        align-items: center;
        color: white;
        opacity: 0.95;
        padding: 0 0.75rem;
        background-color: rgba(2, 123, 83, 0.67);
    }

    #contactwrapper {
        margin-top: 0.75rem;
        display: flex;
        width: 100%;
        height: 7rem;
        gap: 0.75rem;
        flex-direction: row;
        flex-wrap: wrap;
        justify-content: left;
        align-items: center;
        background-color: rgba(2, 123, 83, 0.2);
    }

    .linkimg {
        font-size: 1vw;
        width: 6rem;
        display: block;
        box-sizing: border-box;
    }

    @media screen and (max-width: 414px) {
        #gridwrapper {
            gap: 0.25rem;
            grid-template-rows: 1.5fr 1.5fr 3fr 1.5fr 2.8fr;
            grid-template-areas:
            "t t t t"
            "p p p p"
            "pi pi pii pii"
            "g g h h"
            "gi gi ht ht"
        }

        .aboutText {
            font-size: 1rem;
        }

        #title {
            font-size: 14vw;
        }

        .linkimg {
            font-size: 1vw;
            width: 3.2rem;
            display: block;
            box-sizing: border-box;
        }
        
        #contactwrapper {
            margin-top: 0.2rem;
            height: 4rem;
        }
    }
</style>