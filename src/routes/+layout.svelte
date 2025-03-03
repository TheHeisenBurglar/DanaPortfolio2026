<script>
	import '../app.css';
	let { children } = $props();
</script>
<div class="navbar bg-black shadow-sm w-full border-b-8 border-dashed h-fit align-center">
	<div class="flex w-full justify-between px-[2vw]">
	  <div class="dropdown">
		<div tabindex="0" role="button" class="btn bg-white btn-circle h-[3vw] w-[3vw]">
		  <svg xmlns="http://www.w3.org/2000/svg" class="h-[2vw] w-[2vw]" fill="none" viewBox="0 0 24 24" stroke="#000000"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7" /> </svg>
		</div>
		<ul class="menu bg-white w-56 dropdown-content m-2 rounded-[20px] text-font">
			<li><a class="bg-black m-1 rounded-full text-lg">3D Environments</a></li>
			<li><a class="bg-black m-1 rounded-full  text-lg">3D Assets</a></li>
			<li><a class="bg-black m-1 rounded-full text-lg">Graphic Design</a></li>
			<li><a class="bg-black m-1 rounded-full text-lg">Illustrations / Digital Art</a></li>
			<li><a class="bg-black m-1 rounded-full text-lg">Paintings / Sculptures</a></li>
			<li><a class="bg-black m-1 rounded-full text-lg">Concepts / Projects</a></li>
		</ul>
		<!-- <ul
		  tabindex="0"
		  class="menu menu-sm dropdown-content bg-white rounded-box z-1 mt-3 w-52 p-1 shadow">
		  <li class="circle"><button class="btn bg-black w-full btn-circle">Home</button></li>
		</ul> -->
	  </div>
	 	<button class="btn bg-white text-black btn-circle text-font text-[2.5vw] flex-grow mx-5 h-[3vw]">Home</button>
		<button class="btn bg-white text-black btn-circle text-font text-[2.5vw] flex-grow mx-5 h-[3vw]">About Me</button>
		<button class="btn bg-white text-black btn-circle text-font text-[2.5vw] flex-grow mx-5 h-[3vw]">Contact</button>
		<button class="btn bg-white text-black btn-circle text-font text-[2.5vw] flex-grow mx-5 h-[3vw]">Resume</button>
	</div>
		
  </div>
{@render children()}
