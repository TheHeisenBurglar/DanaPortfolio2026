<script>
    import Carousel from '../../../components/Carousel.svelte';
    import spellbook1 from "$lib/imgs/spellbook.jpg"


    const spellbookimages = [
spellbook1
]

</script>

<main>
   <div class="title title-font">
    <h1>3D Assets</h1>

    <div class= "text-container m-auto text-font">
        <div class= "assetdescription">
            <p> Though I do not have many 3D assets/hero props to show at the moment. I do have a current 
                project that I am working on which you can see
                <a class="btncurrent" href="/comingsoon">HERE</a>
                that will be sure to fill this page out in the coming months/years. I believe props are a 
                large part of making an environment cohesive and realistic.</p>
            </div>
            </div>

        <div class = "descriptionspellbook text font">
<p>Spellbook - 2023 </p>

<Carousel
images={spellbookimages}
imageWidth={800}
/>

    <style>

    img {
     border-style: solid;
     border-radius: 4px;
     padding: 5px;
     width: 150px;

    }

    .descriptionspellbook {
        font-size: 2vw;
    }

    .title {
        text-align:center;
        font-size: 5vw;

    }

    .text-container{
        width: 50%;
        display: flex;
        justify-content: center;
        align-items: center;
        height: fit-content;
        padding-bottom:40px;

    }

    .assetdescription{
        font-size: 20pt;
    }

    .btncurrent{
        color: gray;
    }

    .btncurrent:hover{
        color: white;
    }

</style>

</main>