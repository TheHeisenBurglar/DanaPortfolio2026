<script>
	import { goto } from '$app/navigation';
	import '../app.css';
	let { children } = $props();
	import resume from '$lib/Assets/Resume_Dana St. Hill Art.pdf'



</script>
<div class="navbar bg-black shadow-sm w-full border-b-8 border-dashed h-fit align-center">
	<div class="flex w-full justify-between px-[2vw]">
	  <div class="dropdown">
		<div tabindex="0" role="button" class="btn bg-white btn-circle h-[3vw] w-[3vw]">
		  <svg xmlns="http://www.w3.org/2000/svg" class="h-[2vw] w-[2vw]" fill="none" viewBox="0 0 24 24" stroke="#000000"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7" /> </svg>
		</div>
		<ul class="menu bg-white w-56 dropdown-content m-2 rounded-[20px] text-font">
			<li><a class="bg-black m-1 rounded-full text-lg" href="/portfolio/gamedev">Game Development</a></li>
			<li><a class="bg-black m-1 rounded-full text-lg" href="/portfolio/3denv">3D Environments</a></li>
			<li><a class="bg-black m-1 rounded-full  text-lg" href="/portfolio/3dassets">3D Assets</a></li>
			<li><a class="bg-black m-1 rounded-full text-lg" href="/portfolio/graphicdesign">Graphic Design</a></li>
			<li><a class="bg-black m-1 rounded-full text-lg" href="/portfolio/illustrations&digitalart">Illustrations / Digital Art</a></li>
			<li><a class="bg-black m-1 rounded-full text-lg" href="/portfolio/paintings&sculptures">Paintings / Sculptures</a></li>
			
		</ul>
		<!-- <ul
		  tabindex="0"
		  class="menu menu-sm dropdown-content bg-white rounded-box z-1 mt-3 w-52 p-1 shadow">
		  <li class="circle"><button class="btn bg-black w-full btn-circle">Home</button></li>
		</ul> -->
	  </div>
	 	<button class="btn bg-white text-black btn-circle text-font text-[2.5vw] flex-grow mx-5 h-[3vw]" onclick={()=>(goto("/"))}>Home</button>
		<button class="btn bg-white text-black btn-circle text-font text-[2.5vw] flex-grow mx-5 h-[3vw]" onclick={()=>(goto("/about"))}>About Me</button>
		<button class="btn bg-white text-black btn-circle text-font text-[2.5vw] flex-grow mx-5 h-[3vw]" onclick={()=>(goto("/contact"))}>Contact</button>
		<button class="btn bg-white text-black btn-circle text-font text-[2.5vw] flex-grow mx-5 h-[3vw]" ><a download  href={resume} class="w-full">Resume</a></button>
	</div>
		
  </div>

{@render children()}
