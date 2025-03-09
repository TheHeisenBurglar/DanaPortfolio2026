<script>
    import Carousel from '../../../components/Carousel.svelte';
    import painting1 from "$lib/imgs/painting1.jpg"
    import painting2 from "$lib/imgs/painting2.jpg"
    import painting3 from "$lib/imgs/painting3.jpg"
    import painting4 from "$lib/imgs/painting4.jpg"
    import painting5 from "$lib/imgs/painting5.jpg"
    import painting6 from "$lib/imgs/painting6.jpg"
    import painting7 from "$lib/imgs/painting7.jpg"
    import painting8 from "$lib/imgs/painting8.jpg"
    import painting9 from "$lib/imgs/painting9.jpg"
    import painting10 from "$lib/imgs/painting10.jpg"
    import painting11 from "$lib/imgs/painting11.jpg"
    import sculpt1 from "$lib/imgs/sculpt1.jpg"
    import sculpt2 from "$lib/imgs/sculpt2.jpg"
    import sculpt3 from "$lib/imgs/sculpt3.jpg"
    import draw1 from "$lib/imgs/draw1.jpeg"  
    import draw2 from "$lib/imgs/draw2.jpg"

    const paintingsimages = [
painting1,painting2,painting3,painting4,painting5,painting6,painting7,painting8,painting9,painting10,painting11
]

const sculptimages = [
sculpt1,sculpt2,sculpt3
]

const drawimages = [
draw1,draw2
]

</script>

<main>
   <div class="title title-font">
    <h1>Paintings and Sculptures</h1>
    <div class= "text-container m-auto text-font">
<div class= "illustrationdescription">
    <p> Acrylic painting was my first love back in grade school and to this day I'm still creating and improving my painting skills when I can. 
        Puppetry and sculpture is a newer passion but I love the feeling of finding a new technique that works and will continue to create only the strangest of puppet creations. </p>
    </div>

</div>

<div class = "descriptionpainting text font">
    <p>Acrylic Painting - 2020-Present</p>

    </div>
    
    <Carousel
    images={paintingsimages}
    imageWidth={500}
    />

<div class = "descriptionsculpt text font">
    <p>Sculpture and Puppetry - 2023-Present</p>

    </div>
    
    <Carousel
    images={sculptimages}
    imageWidth={600}
    />

        <div class = "descriptiondraw text font">
            <p>Other Visual Arts - 2023</p>
        
            </div>
            
            <Carousel
            images={drawimages}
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

    .descriptionsculpt {
        font-size: 2vw;
        padding-top: 10px;
    }
    .title {
        text-align:center;
        font-size: 5vw;

    }
    .descriptionpainting {
        font-size: 2vw;
    }

    .descriptiondraw {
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