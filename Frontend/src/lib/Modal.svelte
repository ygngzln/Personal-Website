<script lang="ts">
    import { tick } from "svelte";

    let dialog: HTMLDialogElement;
    let project:Project | null = null;

    export async function open(p: any) {
        project = p;
        console.log(p);
        await tick();
        dialog.showModal();
    }

    function openLink() {
        if(project?.project != null){
            let tab = window.open(project.project, '_blank')
            tab?.focus();
        }
    }
</script>

<dialog bind:this={dialog}
        aria-labelledby="projectTitle"
        on:close={() => project = null}>

    {#if project}
        <div class="header">
            <div id="projectTitle">{project.name}</div>
            <button id="exit" on:click={() => dialog.close()}>✕</button>
        </div>

        <div id="allContent">
            <img src={project.src} alt={project.name + ".png"} />
            <div id="textContent">
                <div id="mainDesc" class="textSection">
                    <h3>Project Description</h3>
                    {project.longDesc}
                </div>
                <div id="techDesc" class="textSection">
                    <h3>What I Used</h3>
                    {project.techDesc}
                </div>
                <a href={project.project} target="_blank">Link to project↗</a>
            </div>
        </div>
    {/if}

</dialog>

<style>
    dialog {
        width: min(1000px, 100vw);
        max-height: 100vh;
        box-sizing: border-box;
        margin: auto;
        padding: 0.75rem 1.5rem 1rem 1.5rem;
        border: none;
        border-radius: 12px;
        overflow-y: auto;
    }

    dialog::backdrop {
        background: rgba(0, 0, 0, 0.65);
        backdrop-filter: blur(3px);
    }

    .header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0.4em 0;
        border-bottom: 1px solid black;
        margin-bottom: 0.8rem;
    }
    
    #projectTitle {
        font-size: 1.6rem;
        font-weight: bold;
    }

    #exit {
        font-size: 1.2rem;
    }
    
    #allContent {
        display: grid;
        grid-template-areas:
        "i t"
    }

    img {
        grid-area: i;
        width: 75%;
        height: 75%;
        border-radius: 8px;
    }

    #textContent {
        display: flex;
        flex-direction: column;
        align-items: start;
        justify-content: space-between;
        gap: 1rem;
    }

    .textSection > h3 {
        margin: 0.2rem 0;
    }
    
    #textContent > a {
        text-decoration: underline;
        color: black;
    }

    #textContent > a:hover {
        color: rgb(80, 80, 80);
    }

    @media screen and (max-width: 414px) {
        #allContent {
            display: grid;
            grid-template-areas:
            "i"
            "t";
            gap: 1rem;
        }
        img {
            width: 100%;
            height: 100%;
        }
    }
</style>