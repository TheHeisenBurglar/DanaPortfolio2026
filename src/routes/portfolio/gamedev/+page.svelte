<script>
    import Carousel from '../../../components/Carousel.svelte';
    import obsidian1 from "$lib/imgs/obsidianmain.png"
    import obsidian2 from "$lib/imgs/obsidian01.png"
    import obsidian3 from "$lib/imgs/obsidian02.png"
    import obsidian4 from "$lib/imgs/obsidian03.png"

    import obsidian5 from "$lib/imgs/obsidian04.png"
    import witch1 from "$lib/imgs/witchmain.png"

        import coginit1 from "$lib/imgs/coginit1.png"
    import coginit2 from "$lib/imgs/coginit2.png"
    import coginit3 from "$lib/imgs/coginit3.png"
    import coginit4 from "$lib/imgs/coginit4.png"
    import coginit5 from "$lib/imgs/coginit5.png"

    const obsidianimages = [
obsidian1, obsidian2, obsidian3, obsidian4, obsidian5
]

const witchimages = [
witch1
]

    const coginitimages = [
coginit1, coginit2, coginit3, coginit4,coginit5
]

</script>

<main>
   <div class="title title-font">
    <h1>Game Development/Design</h1>
    <div class= "text-container m-auto text-font">
<div class= "gamedevdescription">
    <p> While new to game developement, I pride myself on being a fast learner, it is through
        my ability to learn quickly that I have been able to work on somee great games that I am very passionate about,
        Obsidian Hypothesis and Witchy Woods as well as <a class = gamejamslink href = https://danananananana.itch.io/ > Game Jam Submissions</a>. I hope to continue to grow as a developer and learn all I can from
        the making of these games. Reach out if you would like to see more from these projects as I am continually
        working on them.
    </p>
    </div>

</div>
        <div class = "descriptionobsidian text font">
<p>Obsidian Hypothesis - 2025-Present </p>
 <p class = "about">A stylized 3D roguelike made in Unreal Engine: You play your way through a cave system with only a limited amount of rope for each run, solve puzzles and uncover secrets as you explore deeper.
    </p>


<Carousel
images={obsidianimages}
imageWidth={800}
/>

<div class = "descriptionwitch text font">
    <p>Witchy Woods - 2025-Present</p>
    <p class = "about">A RPG 2D Pixel art game made in Unity: You play as a witch and must fight to get back into your coven.
        This game is in very early development, more images coming soon...
    </p>

    </div>
    
    <Carousel
    images={witchimages}
    imageWidth={900}
    />
    

    </div>
    <h2 class = "gamejams">GAME JAME SUBMISSIONS 2025</h2>
    <hr>
        <div class = "descriptioncoginit text font">
<p>Coginit - June 2025</p>
 <p class = "about">You play as Hannah, your average 9-5 corporate slave. Between her barren cubicle, her terrifying boss and mindless work, its hard for Hannah to keep her sanity...
    </p>
    <p class = "about" >Submitted for The Bad Game Jam - Part Deux, I created this game alongside my partner who did all the art. I did all the programming for this game as a challenge to myself and believe I was very successful despite this being for a "Bad" game jam.</p>
<a class="gamejamslink" href="https://danananananana.itch.io/coginit">Download Coginit Here</a>

<Carousel
images={coginitimages}
imageWidth={900}
/>
    <style>
        

 

    img {
    height: auto;
     border-style: solid;
     border-radius: 4px;
     padding: 5px;
     max-width: none;
    object-fit:scale-down;

    }



    .descriptionwitch {
        font-size: 2vw;
        padding-top: 10px;
    }
    .title {
        text-align:center;
        font-size: 5vw;

    }

      .gamejams {
        text-align:center;
        font-size: 3vw;

    }
    .descriptionobsidian {
        font-size: 2vw;
    }
       .descriptioncoginit{
        font-size: 2vw;
    }

          .gamejamslink{
        font-size: 1.5vw;
        text-decoration: underline;
    }

    .text-container{
        width: 50%;
        display: flex;
        justify-content: center;
        align-items: center;
        height: fit-content;
        padding-bottom:40px;

    }

    .gamedevdescription{
        font-size: 20pt;
    }
        .about {
    font-size: 18pt;
    padding: 15px;
    }

</style>

</main>