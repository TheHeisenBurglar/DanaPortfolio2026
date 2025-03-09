<script>
    import Carousel from '../../../components/Carousel.svelte';
    import boardgame1 from "$lib/imgs/boardg1.jpg"
    import boardgame2 from "$lib/imgs/boardg2.jpg"
    import boardgame3 from "$lib/imgs/boardg3.jpg"
    import boardgame4 from "$lib/imgs/boardg4.jpg"
    import coupon1 from "$lib/imgs/couples.jpg"
    import bar from "$lib/imgs/bar.png"
    import logo1 from "$lib/imgs/logo1.jpg"
    import logo2 from "$lib/imgs/logo6.png"
    import logo3 from "$lib/imgs/logo3.jpg"
    import logo4 from "$lib/imgs/logo2.jpg"
    import logo5 from "$lib/imgs/logo9.jpg"
    import logo6 from "$lib/imgs/logo4.jpg"
    import logo7 from "$lib/imgs/logo7.jpg"
    import logo8 from "$lib/imgs/logo8.jpg"
    import logo9 from "$lib/imgs/logo5.jpg"

    const boardgame1images = [
boardgame1,boardgame2,boardgame3,boardgame4
]

const logoimages = [
logo1,logo2,logo3,logo4,logo5,logo6,logo7,logo8,logo9
]

const forfunimages = [
coupon1, bar
]

</script>

<main>
   <div class="title title-font">
    <h1>Graphic Design</h1>
    <div class= "text-container m-auto text-font">
<div class= "graphicdesigndescription">
    <p> With an expert knowledge of Adobe Illustrator, 
        I have had the opportunity to work on a wide range of graphic design projects. 
        From board games to logos. My style is quite illustrative and I use that 
        to my advantage when designing to create dynamic designs that are fun, vibrant 
        and catch peoples attention.</p>
    </div>

</div>
        <div class = "descriptionboardgame text font">
<p>Sequence Drinking Game - 2024 </p>


<Carousel
images={boardgame1images}
imageWidth={800}
/>

<div class = "descriptionlogos text font">
    <p>Logos and Promotional Printed Products - 2017-Present</p>

    </div>
    
    <Carousel
    images={logoimages}
    imageWidth={500}
    />
    

<div class = "descriptionforfun text font">
    <p>Just for Fun Projects - 2017-Present</p>

    </div>
    
    <Carousel
    images={forfunimages}
    imageWidth={800}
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

    .descriptionforfun {
        font-size: 2vw;
        padding-top: 10px;
    }

    .descriptionlogos {
        font-size: 2vw;
        padding-top: 10px;
    }
    .title {
        text-align:center;
        font-size: 5vw;

    }
    .descriptionboardgame {
        font-size: 2vw;
    }

    .text-container{
        width: 50%;
        display: flex;
        justify-content: center;
        align-items: center;
        height: fit-content;
        padding-bottom:40px;

    }

    .graphicdesigndescription{
        font-size: 20pt;
    }

</style>

</main>