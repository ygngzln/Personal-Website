<script lang="ts">
    import Carousel from 'svelte-carousel';
    import mont from '../../assets/pictures/woah.png'
    import piney from '../../assets/pictures/woah2.png'
    import pineydawn from '../../assets/pictures/pc.png'
    import cows from '../../assets/pictures/cows.png'
    import sands from '../../assets/pictures/sands.png'
    import tokyo from '../../assets/pictures/tokyo.png'
    import xihu from '../../assets/pictures/xihu.png'
    import campus from '../../assets/pictures/campuspoint.png'
    import penghu from '../../assets/pictures/penghu.png'
    import cats from '../../assets/pictures/cats.png'

    const imgList = [
        [mont, "Monterey - 2023"],
        [piney, "Piney Creek - 2023"],
        [cats, "Cats"],
        [pineydawn, "Piney Creek #2 - 2023"],
        [penghu, "Penghu, Taiwan - 2024"],
        [cows, "Cows Peak (in Piney Creek) - 2025"],
        [tokyo, "Tokyo, Japan - 2025"],
        [xihu, "Hangzhou, China - 2026"],
        [sands, "Sands Beach, Santa Barbara - 2026"],
        [campus, "Campus Point Beach, Santa Barbara - 2026"],
    ]

    let carousel:Carousel;
    function click() {
        carousel.goToNext();
    }
</script>
<div id="background">
    <div id="title"> Pictures </div>
    <div id="disc">Places & things... not a great photographer tho lol</div>
    <Carousel bind:this={carousel} autoplay=true autoplayDuration={9000} pauseOnFocus={true} duration={600} on:click={click}>
        {#each imgList as imgData}
            <div class="cover">
                <div class="imgText">{imgData[1]}</div>
                <img src={imgData[0]} class="slideImage" alt={imgData[1]} />
            </div>
        {/each}
    </Carousel>
</div>

<style>
    #background {
        width: 100%;
        height: 100%;
        background-color: #dce7ec;
        background-size: cover;
        display: flex;
        align-items: center;
        flex-direction: column;
        padding-bottom: 0.4rem;
    }

    #title {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        letter-spacing: 0.075em;
        font-family: 'Nostalgia';
        font-size: 8vw;
        margin-top: 1.2rem;
        font-weight: bold;
        color: black;
        /* text-shadow: 0.1rem 0.1rem 8px rgba(83, 83, 83, 0.7), -0.1rem -0.1rem 5px rgba(83, 83, 83, 0.7); */
    }

    #disc {
        /* color: rgb(215, 215, 215); */
        color: black;
        /* text-shadow: 0.1rem 0.1rem 8px rgba(83, 83, 83, 0.7), -0.1rem -0.1rem 5px rgba(83, 83, 83, 0.7); */
        font-size: 2vw;
        padding-top: 0.2rem;
        padding-bottom: 2rem;
        font-family: 'Nostalgia'
    }

    .slideImage {
        height: 30rem;
        width: 100%;
    }

    .cover {
        width: 100%;
    }

    .imgText {
        font-size: 1.75vw;
        padding: 0.25rem;
        text-align: center;
        width: 100%;
        color: black;
        font-family: 'Nostalgia'
    }

    #background > :global(div:last-child)  {
        width: 75%;
    }

    @media screen and (max-width: 414px) {
        #title {
            font-size: 14vw;
        }

        #disc {
            font-size: 3vw
        }

        .slideImage {
            height: 20rem;
        }

        #background > :global(div:last-child)  {
            width: 90%;
        }
        .imgText {
            font-size: 1rem;
        }
    }
</style>