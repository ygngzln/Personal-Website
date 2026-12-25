<script lang="ts">
    import axios from 'axios'
    import {fade} from 'svelte/transition'
    import {quintOut} from 'svelte/easing'
    import DataLoading from '../../lib/DataLoading.svelte'

    let stringstart:string;
    if(import.meta.env.VITE_NODE_ENV === "development") {
        stringstart = "http://localhost:4000/"
    } else {
        stringstart = import.meta.env.VITE_BACKEND
    }
    const uri:string = stringstart + 'api/v1/blogs/'
    let list:any;
    let loaded:boolean = false
    async function get(){
        window.scrollTo(0,0);
        list = await axios.get(uri)
        loaded = true;
    }
    get()
</script>
<div id="background">
    <span id="updateTitle"> 📌 Detailed patch notes can be found on {' '}<a href="https://github.com/ygngzln/Personal-Website" target="_blank">GitHub&nearr;</a></span>

    {#if loaded}
        <div id="entries">
        {#each list.data as entry}
            <div class="blogCase" in:fade="{{easing: quintOut, duration: (Object.keys(list.data).length - entry.entry + 1)*700}}">
                <div class="date">{entry.date}</div>
                <div class="message"><span class="arrow">&#9654;</span> {entry.message}</div>
            </div>
        {/each}
        </div>
    {:else}
        <DataLoading />
    {/if}
</div>

<style>
    #background {
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        background: #dce7ec;
        padding-bottom: 1rem;
    }

    #updateTitle {
        position: relative;
        display: inline;
        align-items: center;
        justify-content: center;
        font-family: 'Playfair';
        background: #becdd6;
        margin: 1.8rem 0 0.5rem 0;
        padding: 0 0.525rem 0 0.48rem;
        border-radius: 4px;
        /* color: rgb(26, 33, 35); */
        color: black;
        font-size: 2.2vw;
    }

    #updateTitle > a {
        font-family: 'Alice';
        text-decoration: underline;
        color: black;
    }
    

    #entries {
        position: relative;
        display: flex;
        width: 85%;
        text-align: center;
        flex-direction: column;
    }

    .blogCase {
        width: 100%;
        display: flex;
        flex-direction: column;
        margin: .5em 0 .5em 0;
    }

    .date {
        /* width: 15%; */
        /* background-color: #95b0bb;
        border: 0.2rem solid #53768c;
        border-right: none; */
        font-size: 2rem;
        font-weight: bold;
        padding: 0.4rem 0;
        box-sizing: border-box;
        border-radius: 5% 0 0 5%; 
        font-family: 'Playfair';
        display: flex;
        justify-content: left;
        align-items: center;
    }

    .arrow {
        font-size: 1rem;
    }

    .message {
        /* width: 80%; */
        /* background: rgba(0, 0, 0, 0.98); */
        font-size: 1.2rem;
        /* padding: 0.75rem; */
        font-family: 'Quatsan';
        color: black;
        text-align: left;
    }

    @media screen and (max-width: 414px) {
        #updateTitle {
            font-size: 3vw;
        }

        .message {
            font-size: 1rem;
        }

        .date {
            font-size: 1.2rem;
        }

        #entries {
            width: 95%;
        }
    }
</style>