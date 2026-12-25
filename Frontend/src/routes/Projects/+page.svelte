<script lang="ts">
    import Case from '../../lib/Case.svelte'
    import Modal from '$lib/Modal.svelte';
    import { getProjects } from "../../lib/projects";
    import { onMount } from 'svelte';
    import DataLoading from '../../lib/DataLoading.svelte'

    let projects:Project[];
    let modal:Modal;
    let loaded:boolean = false;
    onMount(async () => {
        window.scrollTo(0,0);
        projects = await getProjects();
        await preload(projects.slice(0, 2));
        loaded = true;
        preload(projects.slice(2));
        const params = new URLSearchParams(window.location.search);
        const id = params.get("project");

        if (id) {
            const project = projects.find(p => p.name === id);

            if (project) {
                openModal(project);
            }
        }
    })

    async function preload(arr: any[]) {
        await Promise.all(
            arr.map(prj => new Promise<void>((resolve) => {
                const img = new Image();

                img.onload = () => resolve();
                img.onerror = () => resolve();

                img.src = prj.src;
            }))
        );
    }

    async function openModal(x:any) {
        await modal.open(x);
    }
</script>

<div class="bg-wrapper">
    <div id="projTitle">PROJECTS</div>
    {#if loaded}
    <div id="caseFrame">
        {#each projects as x}
            <Case project={x} openModal={openModal}/>
        {/each}
    </div>
    {:else}
        <div id="protection"><DataLoading /></div>
    {/if}
</div>

<Modal bind:this={modal} />

<style>
    .bg-wrapper {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        background-color: #dce7ec;
    }

    #projTitle {
        position: relative;
        font-size: 7vw;
        padding-top: 0.9rem;
        padding-left: 1rem;
        box-sizing: border-box;
        color: black;
        text-align: center;
        font-family: "Playfair";
        letter-spacing: 0.02em;
    }

    #caseFrame {
        position: relative;
        box-sizing: border-box;
        margin-top: 1.5rem;
        display: grid;
        width: 95%;
        align-content: start;
        align-items: start;
        grid-template-columns: repeat(3, 1fr);
        grid-auto-flow: row dense;
        row-gap: 0.4rem;
        text-align: center;
        margin-bottom: 0.5em;
    }

    #protection {
        background: rgba(0,0,0,0.7);
        padding: 1em 0;
    }

    @media screen and (max-width: 414px) {
        #projTitle {
            font-size: 10vw;
            margin-top: 1rem;
        }

        #caseFrame {
            grid-template-columns: repeat(2, 1fr);
            margin-bottom: 0.35rem;
        }
    }
</style>