<script lang="ts">
import axios from "axios";
import {onMount} from 'svelte'
import DataLoading from "../../lib/DataLoading.svelte";
import sanitize from 'mongo-sanitize';

let msg:HTMLTextAreaElement;
let err:HTMLDivElement;
let stringstart:string;
if(import.meta.env.VITE_NODE_ENV === "development") {
    stringstart = "http://localhost:4000/"
} else {
    stringstart = import.meta.env.VITE_BACKEND;
}
const rekey = import.meta.env.VITE_RECAPTCHA;
let uri2:string = stringstart + 'api/v1/qna/'
let uri:string = stringstart + 'api/v1/suggestions/'

function buttonLocal() {
    let before = localStorage.getItem("time");
    if(!before) {
        localStorage.setItem("time", `${Date.now()}`)
        return 1;
    }

    let now = Date.now();
    if(Math.abs(now - parseInt(before)) > 75000) {
        localStorage.setItem("time", `${now}`);
        return 1;
    } else {
        return 0;
    }
}

function repeatedLetter(str:String) {
    str = str.toLowerCase();
    let cnt = 0;
    for(let i = 0; i < str.length; i++) {
        if(str[i] == str[i-1]) cnt++;
        else cnt = 0;
        if(cnt == 5) return true;
    }
    return false;
}

function checkIssue(str:String):number {
    if(str.trim() === ""){ return 1; }
    if(str.replaceAll(' ', '').length < 6){ return 2; }
    if(repeatedLetter(msg.value)){ return 3; }
    if(!buttonLocal()) { return 4; }
    return 0;
}

const errorMsgs = ['Empty message!', 'Message too short!', 'Too many repeated letters!', 'You just sent a message recently!']

async function send(){
    let num:number = checkIssue(msg.value)
    if(num) {
        err.innerHTML = "Failure to send: " + errorMsgs[num-1];
        err.style.padding = "0.2rem 0"
        return;
    }else{
        err.innerHTML = '';
        err.style.padding = "0";
    }

    msg.value = sanitize(msg.value);
    await new Promise<void>((resolve) => {
        grecaptcha.ready(() => resolve());
    });

    let curDate:Date = new Date();
    let token;
    try{
        await new Promise<void>((resolve) => {
            grecaptcha.ready(resolve);
        });
        token = await grecaptcha.execute(rekey, {action: 'submit'});
    }catch(err){
        console.log(err);
    }
    let dateString:String = (curDate.getMonth()+1).toString() + "/" + (curDate.getDate()).toString();
    
    axios.post(uri, {
        message: msg.value,
        date: dateString,
        checked: false,
        token: token,
        ttokem: "69"
    })
    .catch(function(err){
        console.log(err)
    })
    msg.value = ""
}

function copyEmail() {
    navigator.clipboard.writeText("ygngzln@gmail.com")
}

let qna:any;
let loaded:boolean = false;

onMount(async() => {
    window.scrollTo(0,0);
    qna = await axios.get(uri2);
    qna = qna.data;
    loaded = true;
    if (window.grecaptcha) {
        grecaptcha.ready(() => {
            //gg
        });
    }
})
</script>

<svlte:head>
    <script src={"https://www.google.com/recaptcha/api.js?render=" + rekey}></script>
</svlte:head>

<div id="background">
    <div id="title">QNA</div>
    {#if loaded}
    <grid id="gridbox">
        <div id="textcont">
            <div id="text">
                <div id="subtitle">Suggestions are welcome here too!</div>
                <!-- svelte-ignore a11y-click-events-have-key-events -->
                <!-- svelte-ignore a11y-no-static-element-interactions -->
                <div id="subsubtitle">Please email me at <span title="Copy Email" on:click={copyEmail}>ygngzln@gmail.com</span> for direct questions! <br />I don't check my Discord bot for QNA updates that often.</div>
            </div>
        </div>
        <div id="inputs">
            <textarea bind:this={msg} placeholder="Type your anonymous QNA here!"></textarea>
            <div id="error" bind:this={err}></div>
            <div id="buttoncont"><button on:click={send}>Send</button></div>
        </div>
    </grid>
    <div id="qnabox">
        {#each qna as entry, x}
            <div class="qnaentry">
                <div class="q">
                    {entry.question}
                </div>
                <div class="a">
                    {entry.answer}
                </div>
            </div>
        {/each}
    </div>
    {:else}
    <div id="prot">
        <DataLoading />
    </div>    
    {/if}
</div>

<style>
    #background {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        background: url('../../assets/pondsky.jpg');
        background-size: cover;
    }

    #title {
        font-size: 5rem;
        font-family: 'Quat';
        padding: 1rem 0 0.5rem 0;
        letter-spacing:1rem;
        font-weight: bold;
        color: white;
        text-shadow: 0 0 10px rgb(50, 50, 50);
        text-align: center;
        text-indent: 1rem;
    }

    #gridbox {
        display: grid;
        grid-template-columns: repeat(2, 2fr);
        grid-template-areas:
        "a b"
    }

    #textcont {
        grid-area: a;
        padding: 1rem 1.8rem;
        display: flex;
        flex-direction: column;
        align-items: end;
    }

    #text {
        text-align: left;
        background: rgba(255, 255, 255, 0.95);
        padding: 0.6rem;
    }

    #subtitle {
        font-size: 1.5rem;
        font-family: 'Sunflower';
        grid-area: a;
    }

    #subsubtitle {
        font-size: 1rem;
        font-family: 'Nostalgia';
    }

    #subsubtitle > span {
        font-weight: bold;
        white-space: pre-line;
        text-decoration: underline;
    }

    #subsubtitle > span:hover {
        cursor:pointer;
    }

    #inputs {
        grid-area: b;
        display: flex;
        flex-direction: column;
        padding: 1rem 0 1rem 0.5rem;
    }

    textarea {
        width: 35vw;
        height: 12vh;
        font-family: 'NK57';
        letter-spacing: 1px;
        resize: none;
        scrollbar-width: thin;
        box-sizing: border-box;
        position: relative;
    }

    textarea::placeholder {
        font-size: 1rem;
    }

    textarea:focus {
        outline: 4px double black;
    }

    #error {
        color: rgb(207, 5, 5);
        background: rgba(0,0,0,0.4);
        letter-spacing: 0.1rem;
        font-family: 'NK57';
        font-size: 0.8rem;
        width: 35vw;
        text-align: center;
    }

    #buttoncont {
        width: 35vw;
        box-sizing: border-box;
        text-align: center;
    }

    button {
        padding: 0.2rem 0.5rem;
        font-family: 'NK57';
        border: 2px groove black;
        transition: all 0.7s;
        font-size: 1rem;
    }

    button:hover {
        cursor:pointer;
        padding: 0.2rem 12vw;
        transition: all 0.7s;
    }

    #qnabox {
        margin: 1.2rem 0;
        gap: 1.2rem;
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        grid-auto-flow: row dense;
        position: relative;
        width: 90%;
    }
    
    .qnaentry {
        display: flex;
        flex-direction: column;
        opacity: 1;
    }

    .qnaentry:hover {
        opacity: 0.901;
    }

    .q {
        font-size: 1.75rem;
        font-family: 'Quat';
        color: rgb(211, 221, 229);
        background-color: rgb(0, 0, 0);
        padding: 0.6rem;
        width: 100%;
        text-align: left;
        box-sizing: border-box;
        border-radius: 0.2rem 0.2rem 0 0;
    }

    .a {
        font-size: 1.25rem;
        font-family: 'Quatsan';
        padding: 0.4rem 0.5rem;
        background-color: rgba(255, 255, 255, 0.85);
        width: 100%;
        text-align: left;
        box-sizing: border-box;
        margin-bottom: 10px;
        min-height: 18vh;
        border-radius: 0 0 0.2rem 0.2rem;
    }

    #prot {
        margin: 1.5rem 0;
    }

    @media screen and (max-width: 414px) {
        textarea {
            height: 10vh;
        }

        .q {
            font-size: 1.5em;
        }

        .a {
            font-size: 1em;
            min-height: 9vh;
        }

        #qnabox {
            margin: 0.8rem 0;
            gap: 0.6rem;
            grid-template-columns: repeat(2, 1fr);
            width: 95%;
        }
    }
</style>