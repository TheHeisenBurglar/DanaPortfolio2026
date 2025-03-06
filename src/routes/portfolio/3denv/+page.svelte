<script>
    import Carousel from '../../../components/Carousel.svelte';
    import arcade1 from "$lib/imgs/arcade1.jpg"
    import arcade2 from "$lib/imgs/arcade2.jpg"
    import arcade3 from "$lib/imgs/arcade3.jpg"
    import arcade4 from "$lib/imgs/arcade4.jpg"
    import bathroom1 from "$lib/imgs/bathroom1.jpg"
    import bathroom2 from "$lib/imgs/bathroom2.jpg"
    import lighthouse1 from "$lib/imgs/lighthouse1.png"

    const arcadeimages = [
arcade1,arcade2,arcade3,arcade4
]

const bathroomimages = [
bathroom1,bathroom2
]

const lighthouseimages = [
lighthouse1
]

</script>

<main>

<style>
img {
  border-style: solid;
  border-radius: 4px;
  padding: 5px;
  width: 150px;

}

</style>


   <div class="title title-font">
    <h1>3D Environments</h1>
        <div class = "descriptionarcade text font">
<p>Apocalypse Arcade - 2024 </p>
<div class = "demoreel">
<iframe  width="100%" height="800"
src="https://www.youtube.com/embed/saGJjMNwsk4">
</iframe>
</div>


<Carousel
images={arcadeimages}
imageWidth={800}
/>

    <style>
.title {
text-align:center;
font-size: 5vw;

}
.descriptionarcade {
    font-size: 2vw;
}
    </style>

<div class = "descriptionbathroom text font">
    <p>Beautiful Bathroom - 2023</p>

    </div>
    
    <Carousel
    images={bathroomimages}
    imageWidth={800}
    />
    
        <style>
    .descriptionbathroom {
        font-size: 2vw;
        padding-top: 10px;
    }

.demoreel{
    justify-content: center;
    align-items: center;
    padding-left: 100px;
    padding-right: 100px;
    padding-bottom: 20px;
    padding-top: 20px;

}
       
        </style>

<div class = "descriptionlighthouse text font">
    <p>Cozy Lighthouse - 2023</p>

    </div>
    
    <Carousel
    images={lighthouseimages}
    imageWidth={800}
    />
    
    <style>
    .descriptionlighthouse {
        font-size: 2vw;
        padding-top: 10px;
    }
</style>

</main>


