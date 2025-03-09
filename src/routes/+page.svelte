<script>
    import logoSvg from '$lib/svg/logo.svg'
    import tableSvg from '$lib/svg/table-02.svg'
    import headshot from '$lib/imgs/headshot.jpg'
    
    import ball1 from '$lib/svg/balls-04.svg'
    import ball2 from '$lib/svg/balls-05.svg'
    import ball3 from '$lib/svg/balls-06.svg'
    import ball4 from '$lib/svg/balls-07.svg'
    import ball5 from '$lib/svg/balls-08.svg'
    import ball6 from '$lib/svg/balls-09.svg'

    import maya from '$lib/svg/maya.svg'
    import illustrator from '$lib/svg/illustrator.svg'
    import designer from '$lib/svg/designer.svg'
    import davinci from '$lib/svg/davinci.svg'
    import unreal from '$lib/svg/unreal.svg'
    import texture from '$lib/svg/texture.svg'
    import indesign from '$lib/svg/texture.svg'
    import blender from '$lib/svg/blender.svg'
	import { goto } from '$app/navigation';

</script>
<div class="content-grid">
    <div class="logo">
        <img src={logoSvg} class="logoImg"/> <h1 class="logo-font">Dana St.Hill</h1>
    </div>
    <div class="table-grid" >
        <img src={tableSvg} class="table-img"/>
        <img src={ball1} class="table-ball ball1" onclick={()=>{goto("/portfolio/3denv")}}/>
        <img src={ball2} class="table-ball ball2" onclick={()=>{goto("/portfolio/graphicdesign")}}/>
        <img src={ball3} class="table-ball ball3" onclick={()=>{goto("/comingsoon")}}/>
        <img src={ball4} class="table-ball ball4" onclick={()=>{goto("/portfolio/3dassets")}}/>
        <img src={ball5} class="table-ball ball5" onclick={()=>{goto("/portfolio/illustrations&digitalart")}}/>
        <img src={ball6} class="table-ball ball6" onclick={()=>{goto("/portfolio/paintings&sculptures")}}/>
    </div>

    <div class="hero">
        <div class="about-me">
            <h1 class="about-h1 title-font">About Me</h1>
            <img src={headshot} class="about-img"/>
            <p class="about-p text-font">As a lifelong artist, hobbyist, and designer, 
                I've cultivated a diverse skill set and a wealth of experience across a wide range of mediums.  
                My artistic journey began as most do, with a childhood fascination for art, and I've since 
                explored primarily 3d asset creation, graphic design, painting, sculpture and set design.  
                However, I do not limit myself to just these as I also hold a strong fascination for everything 
                from puppetry to woodworking. Throughout my artistic career I have had the privilege of working 
                as an art teacher for ceramics, owning my own creative business and working with a mentor to create a 
                demo reel for 3d art that I am incredibly proud of. I'm passionate about exploring the many faces of 
                the artistic field and I'm eager to collaborate with fellow creatives and contribute my skills to 
                projects that inspire and continue my pursuit of learning.</p>
        </div>
    </div>
    <h1 class="title-font ml-10">Knowledge of Software Including:</h1>
    <div class="knowledge">
        <img src={maya} class="knowledge-ball"/>
        <img src={illustrator} class="knowledge-ball"/>
        <img src={designer} class="knowledge-ball"/>
        <img src={davinci} class="knowledge-ball"/>
        <img src={unreal} class="knowledge-ball"/>
        <img src={texture} class="knowledge-ball"/>
        <img src={indesign} class="knowledge-ball"/>
        <img src={blender} class="knowledge-ball"/>
    </div>
    <div class="contact">
        <h1 class="title-font text-black contact-header">Contact</h1>
        <h1 class="title-font text-black contact-label">Name:</h1>
        <h1 class="title-font text-black contact-label">Email:</h1>
        <h1 class="title-font text-black contact-label">Message:</h1>
        <input type="text" placeholder="Enter your name..." class="contact-name text-black title-font"/>
        <input type="email" placeholder="Enter your email..." class="contact-email text-black title-font"/>
        <textarea type="text" placeholder="Write me a message!" class="contact-msg text-black title-font"/>
        <button class="btn bg-white text-black contact-btn title-font">Send</button>
    </div>
    <h1 class="link-header-font m-auto">Links</h1>
    <a class="link-font m-auto" href="dmbsth99.artstation.com">dmbsth99.artstation.com</a>
    <a class="link-font m-auto" href="https://www.linkedin.com/in/dana-st-hill-7907032b9/">https://www.linkedin.com/in/dana-st-hill-7907032b9/</a>
    <a class="link-font m-auto" href="https://www.instagram.com/danast.h">https://www.instagram.com/danast.h</a>
</div>

<style>
    .content-grid {
        display: grid;
        /* grid-template-rows: ; */
    }
    .logo {
        width: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        height: fit-content;
    }
    .logoImg {
        width: 10vw;
        padding: 1vw;
    }
    .logo-font {
        font-size: 8vw;
    }
    .table-grid{
        height: 50vw;
        display:grid;
        grid-template-columns: 10% 10% 10% 10% 10% 10% 10% 10% 10% 10%;
        grid-template-rows: 10% 10% 10% 10% 10% 10% 10% 10% 10% 10%;
        margin: auto;
    }
    .table-img {
        grid-column: 1/11;
        width: 100vw;
        z-index: 0;
    }
    .table-ball {
        /* width: 13vw; */
        padding: 1vw;
        z-index: 1;
        border-radius: 100%;
    }
    .table-ball:hover {
        cursor: pointer;
        padding: 0;
        /* box-shadow: rgba(0, 0, 0, 0.56) 0px 22px 70px 4px; */
        box-shadow: rgba(0, 0, 0, 0.17) 0px -23px 25px 0px inset, rgba(0, 0, 0, 0.15) 0px -36px 30px 0px inset, rgba(0, 0, 0, 0.1) 0px -79px 40px 0px inset, rgba(0, 0, 0, 0.06) 0px 2px 1px, rgba(0, 0, 0, 0.09) 0px 4px 2px, rgba(0, 0, 0, 0.09) 0px 8px 4px, rgba(0, 0, 0, 0.09) 0px 16px 8px, rgba(0, 0, 0, 0.09) 0px 32px 16px;
    }
    .ball1{
        grid-column: 3;
        grid-row: 3;
    }
    .ball2 {
        grid-column: 7;
        grid-row: 8;
    }
    .ball3 {
        grid-column: 4;
        grid-row: 7;
    }
    .ball4 {
        grid-column: 2;
        grid-row: 6;
    }
    .ball5 {
        grid-column: 7;
        grid-row: 5;
    }
    .ball6 {
        grid-column: 5;
        grid-row: 4;
    }
    .hero {
        z-index: 1;
        display: grid;
        /* grid-template-rows: 60% 40%; */
        width: 90vw;
        margin: auto;
        background-color: white;
        text-align: center;
        /* height: fit-content;
        height: 35vh; */
        padding: 20px;
        border-radius: 100px;
    }
    .about-me {
        
        grid-row: 2;
        display: grid;
        grid-template-columns: 20% 70%;
        padding: 40px;
        padding-top: 0;
        justify-content: center;
        align-items: center;
        column-gap: 40px;
        
    }
    .about-h1 {
        /* width: 100%; */
        color: black;
        grid-column: 2;
    }
    .about-img {
        grid-column: 1;
        /* height: 30%; */
        aspect-ratio: 1/1.5;
        object-fit: cover;
        margin: auto;
    }
    .about-p{
        grid-column: 2;
        /* width: 65%; */
        color: black;
        font-size: 1.9vw;
        line-height: 1.2;
    }
    .knowledge {
        display: grid;
        grid-template-columns: 25% 25% 25% 25%;
        grid-template-rows: 50% 50%;
        width: 80vw;
        margin: auto;
    }
    .knowledge-ball {
        border-radius: 100%;
        /* background-color: rgb(255, 255, 255); */
        padding: 1vw;
    }
    .knowledge-ball:hover {
        cursor: pointer;
        padding: 0;
        /* box-shadow: rgba(0, 0, 0, 0.56) 0px 22px 70px 4px; */
        -webkit-box-shadow: 0px 0px 20px 8px rgba(51,51,51,1);
        -moz-box-shadow: 0px 0px 20px 8px rgba(51,51,51,1);
        box-shadow: 0px 0px 20px 8px rgba(51,51,51,1);
    }
    .contact {
        background-color: white;
        display: grid;
        grid-template-columns: 20% 80%;
        grid-template-rows: auto auto auto auto auto;
        padding-bottom: 2vw;
        /* padding-left: 3vw; */
        margin: 5vw;
        border-radius: 100px;
        row-gap: 10px;
    }
    .contact-header {
        grid-column: 1 / 4;
        text-align: center;
        width: 50%;
        margin: auto;
    }
    .contact-label {
        grid-column: 1;
        width: 100%;
        text-align: end;
    }
    .contact-name{
        grid-column: 2;
        grid-row: 2;
        border-radius: 20px;
        border: 3px solid black;
        width: 90%;
    }
    .contact-email{
        grid-column: 2;
        grid-row: 3;
        border-radius: 20px;
        border: 3px solid black;
        width: 90%;
    }
    .contact-msg{
        grid-column: 2;
        grid-row: 4;
        border-radius: 20px;
        border: 3px solid black;
        width: 90%;
        height: 20vw;
    }
    .contact-btn {
        grid-column: 1 / 4;
        text-align: center;
        width: 50%;
        margin: auto;
        border: 3px solid black;
        border-radius: 100px;
    }
    .contact-btn:hover{
        color: white;
        background-color: black;
    }
    .link-header-font {
        font-family: "Gaegu", serif;
        font-weight: 400;
        font-style: normal;
        font-size: 6vw;
    }
    .link-font{
        font-family: "Gaegu", serif;
        font-weight: 400;
        font-style: normal;
        font-size: 3vw;
    }
</style>
