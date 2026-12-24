<script lang="ts">
    export let project: Project;
    import js from '../assets/icons/js.png'
    import cpp from '../assets/icons/cpp.png'
    import godot from '../assets/icons/godot.png'

    export let openModal: any;

    const icons: Record<string, string> = {
        js,
        cpp,
        godot
    };
</script>

<!-- {#await preload() then _} -->
<span id="case"> 
    <button id="clickable" type="button" on:click={openModal(project)}>
        <img src={project.src} loading="lazy" alt={`${project.name} cover`} id="img"/>
        <div id="title">
            <img src={icons[project.language.toLowerCase()]} alt="projlang" aria-hidden="true" id="icon" />
            {project.name}
        </div>
        <div id="dsc">{project.shortDesc}
            <!-- <br /><br /><a href="/Projects">FIX THISView project↗</a> -->
        </div>
    </button>
</span>
<!-- {/await} -->

<style>
    #case {
        /* --case-border: 0.08rem solid rgba(0, 0, 0, 1); */
        width: 100%;
        /* height: 100%; */
        /* align-self: grid; */
        flex: 4;
        position: relative;
        /* padding: 1rem; */
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
    }

    #clickable {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        background: none;
        border: none;
        border-radius: 0;
        position: relative;
    }

    #clickable:hover {
        cursor: pointer;
    }

    #img {
        width: 100%;
        height: 12rem;
        box-sizing: border-box;
        background: rgba(0, 0, 0, 0.795);
        /* border: var(--case-border); */
        margin: 0;
        display: block;
        border-radius: 10px 10px 0 0;
    }

    #icon {
        width: 1.75rem;
        height: 1.75rem;
        margin-right: 0.4rem;
    }

    #title {
        font-size: 1.5rem;
        width: 100%;
        letter-spacing: 0.12rem;
        font-weight: bold;
        color: white;
        text-shadow: 0px 0px 8px rgb(14, 31, 88);
        font-family: 'Nostalgia';
        background: rgba(0,0,0,1);
        box-sizing: border-box;
        text-align: left;
        padding: 0.4rem 0 0.4rem 0.5rem;
        display: flex;
        flex-direction: row;
        justify-content: left;
        align-items: center;
    }

    #dsc {
        /* width: 85%; */
        font-size: 1.2rem;
        background-color: rgb(255, 255, 255);
        padding: 0.3rem 0.5rem 0.45rem 0.5rem;
        max-height: 12.5rem;
        overflow-y: auto;
        font-family: 'Alice';
        box-sizing: border-box;
        text-align: left;
        border-radius: 0 0 10px 10px;
    }

    #dsc::-webkit-scrollbar {
        width: 0.75px;
    }

    @media screen and (max-width: 414px) {
        #title {
            font-size: 1.1rem;
            flex: 2;
            padding: 0.3rem 0 0.3rem 0.4rem;
        }

        #icon {
            margin-right: 0.6rem;
            width: 1.4rem;
            height: 1.42rem;
        }

        #case {
            padding: 0.15rem;
            height: 100%;
        }

        #img {
            height: 6rem;
        }

        #dsc {
            font-size: 1rem;
            overflow-y: scroll;
        }
    }
</style>