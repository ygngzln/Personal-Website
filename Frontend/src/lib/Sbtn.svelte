<script lang="ts">
    export let text: string;
    export let link: string;
    export let img: any;
</script>

<!-- svelte-ignore a11y-click-events-have-key-events -->
<!-- svelte-ignore a11y-no-static-element-interactions -->
<div id="sbtncover" on:click={function(){window.open(link, "_blank", "noopener,noreferrer")}}>
    <svg width="32" height="32" class="otherBtn">
        <image href={img} width="32" height="32"></image>
    </svg>
    {text}
</div>

<style>
    .otherBtn {
        margin-right: 0.22rem;
        filter: opacity(60%);
    }

    .otherBtn:hover {
        cursor: pointer;
        filter: none;
    }

    #sbtncover {
        position: relative;
        font-size: 1.4rem;
        font-family: 'Playfair';
        display: flex;
        align-items: center;
        justify-content: right;
        max-height: 32px;
    }

    #sbtncover:hover {
        cursor: pointer;
    }

    @media screen and (max-width: 414px) {
        svg {
            width: 16px;
            height: 16px;
        }
        image {
            width: 16px;
            height: 16px;
        }
        #sbtncover {
            max-height: 16px;
            font-size: 1.2em;
        }
    }
</style>