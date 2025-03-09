<script>
    import Carousel from '../../../components/Carousel.svelte';
    import bookmark1 from "$lib/imgs/bookmark1.jpg"
    import bookmark2 from "$lib/imgs/bookmark2.jpg"
    import bookmark3 from "$lib/imgs/bookmark3.jpg"
    import bookmark4 from "$lib/imgs/bookmark9.jpeg"
    import bookmark5 from "$lib/imgs/bookmark5.jpeg"
    import bookmark6 from "$lib/imgs/bookmark6.jpeg"
    import bookmark7 from "$lib/imgs/bookmark7.jpeg"
    import bookmark8 from "$lib/imgs/bookmark8.jpeg"
    import bookmark9 from "$lib/imgs/bookmark10.jpeg"
    import sticker1 from "$lib/imgs/sticker1.png"
    import sticker2 from "$lib/imgs/sticker2.png"
    import sticker3 from "$lib/imgs/sticker3.png"
    import cards1 from "$lib/imgs/cards1.jpg"
    import cards2 from "$lib/imgs/cards2.jpg"
    import cards3 from "$lib/imgs/cards3.jpg"
    import cards4 from "$lib/imgs/cards4.jpg"
    import cards5 from "$lib/imgs/cards5.jpg"  
    import illust1 from "$lib/imgs/illust1.jpeg"
    import illust2 from "$lib/imgs/illust2.jpeg"
    import illust3 from "$lib/imgs/illust3.jpeg"  

    const bookmarks1images = [
bookmark1,bookmark2,bookmark3,bookmark4,bookmark5,bookmark6,bookmark7,bookmark8,bookmark9
]

const cardsimages = [
cards1,cards2,cards3,cards4,cards5
]

const stickersimages = [
sticker1,sticker2,sticker3
]

const illustimages = [
illust1,illust2,illust3
]

</script>

<main>
   <div class="title title-font">
    <h1>Illustrations and Digital Art</h1>
    <div class= "text-container m-auto text-font">
<div class= "illustrationdescription">
    <p> From working on my own business to designing fun digital creations for friends and family, 
        I have a large range of illustrations and digital art. </p>
    </div>

</div>

<div class = "descriptionbookmarks text font">
    <p>Bookmarks for MoonRisingMarks Business - 2020-2023</p>

    </div>
    
    <Carousel
    images={bookmarks1images}
    imageWidth={500}
    />

<div class = "descriptioncards text font">
    <p>Custom Oracle Decks and Pokemon Card Deck - 2024</p>

    </div>
    
    <Carousel
    images={cardsimages}
    imageWidth={600}
    />

    <div class = "descriptionstickers text font">
        <p>Stickers - 2023</p>
    
        </div>
        
        <Carousel
        images={stickersimages}
        imageWidth={500}
        />
        <div class = "descriptionillust text font">
            <p>Other Illustrations - 2023</p>
        
            </div>
            
            <Carousel
            images={illustimages}
            imageWidth={500}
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

    .descriptioncards {
        font-size: 2vw;
        padding-top: 10px;
    }
    .title {
        text-align:center;
        font-size: 5vw;

    }
    .descriptionbookmarks {
        font-size: 2vw;
    }

    .descriptionstickers {
        font-size: 2vw;
    }

    .descriptionillust {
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

    .illustrationdescription{
        font-size: 20pt;
    }

</style>

</main>