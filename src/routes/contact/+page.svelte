<div class="contact">
        <h1 class="title-font text-black contact-header">Contact</h1>
        <h1 class="title-font text-black contact-label">Name:</h1>
        <h1 class="title-font text-black contact-label">Email:</h1>
        <h1 class="title-font text-black contact-label">Message:</h1>
        <input type="text" placeholder=" Enter your name..." class="contact-name text-black title-font"/>
        <input type="email" placeholder=" Enter your email..." class="contact-email text-black title-font"/>
        <textarea placeholder=" Write me a message!" class="contact-msg text-black title-font"/>
        <button class="btn bg-white text-black contact-btn title-font">Send</button>
    </div>

    <style>
            .contact {
        background-color: white;
        display: grid;
        grid-template-columns: 20% 80%;
        grid-template-rows: auto auto auto auto auto;
        padding-bottom: 2vw;
        /* padding-left: 3vw; */
        /* margin: 5vw; */
        border-radius: 100px;
        row-gap: 10px;
        margin-bottom: 25px;
        margin-top: 50px;
        margin-left: 90px;
        margin-right: 90px;
    }
    .contact-header {
        grid-column: 1 / 4;
        text-align: center;
        width: 50%;
        margin: auto;
        font-size: 3vw;
    
    }
    .contact-label {
        grid-column: 1;
        width: 100%;
        text-align: end;
        font-size: 3vw;
    }
    .contact-name{
        grid-column: 2;
        grid-row: 2;
        border-radius: 20px;
        border: 3px solid black;
        width: 90%;
        font-size: 3vw;
    }
    .contact-email{
        grid-column: 2;
        grid-row: 3;
        border-radius: 20px;
        border: 3px solid black;
        width: 90%;
        font-size: 3vw;
    }
    .contact-msg{
        grid-column: 2;
        grid-row: 4;
        border-radius: 20px;
        border: 3px solid black;
        width: 90%;
        height: 15vw;
        font-size: 3vw;
    }
    .contact-btn {
        grid-column: 1 / 4;
        text-align: center;
        width: 50%;
        height: auto;
        margin: auto;
        border: 3px solid black;
        border-radius: 100px;
        font-size: 3vw;
    }
    .contact-btn:hover{
        color: white;
        background-color: black;
    }
    </style>