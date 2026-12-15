
const DEBUG_SCROLL = false;

const gvar = {};

gsap.registerPlugin(SplitText);
gsap.registerPlugin(Flip);

export async function send_space_key(delay_ms = 0, elemento = document) {
	if(delay_ms > 0){
		await new Promise(resolve => setTimeout(resolve, delay_ms));
	}

    const downEvent = new KeyboardEvent('keydown', {
        key: ' ', code: 'Space', keyCode: 32, which: 32, bubbles: true, cancelable: true
    });

    const upEvent = new KeyboardEvent('keyup', {
        key: ' ', code: 'Space', keyCode: 32, which: 32, bubbles: true, cancelable: true
    });

    elemento.dispatchEvent(downEvent);
    elemento.dispatchEvent(upEvent);
}

function init_containers(){
	gvar.starting = true;

	let txt_presents = "Presents";
	gvar.el_presents = document.getElementById('id_presents');

	const animate = true;
	if(animate){
		gvar.el_joseluisquiroga = document.getElementById('id_joseluisquiroga');
		gvar.el_todacarne = document.getElementById('id_todacarne');
		gvar.el_comabiblia = document.getElementById('id_comabiblia');
		gvar.el_sibiblia = document.getElementById('id_sibiblia');
		gvar.el_info = document.getElementById('id_info');

		gvar.lang = navigator.language.substring(0,2);
		console.log("IDIOMA");
		console.log(gvar.lang);

		if(gvar.lang == "es"){
			txt_presents = "Presenta";
		}
	}
	gvar.el_presents.innerHTML = txt_presents;
}

function stop_anima(){
	gvar.no_anima = true;

	if(gvar.gsap_tl != null){
		gvar.gsap_tl.totalProgress(1);
	}
	if(gvar.gsap_imt != null){
		gvar.gsap_imt.totalProgress(1);
	}

	gvar.el_todacarne.classList.remove('cl_hidden');
	gvar.el_comabiblia.classList.remove('cl_hidden');
	gvar.el_sibiblia.classList.remove('cl_hidden');
	gvar.el_info.classList.remove('cl_hidden');

	activate_timer();
}

function activate_timer(){
	const reloadTimer = setTimeout(() => {
		window.location.reload();
	}, 20000);
}

export async function start_actions(){
	document.addEventListener('click', async function(ev1) {
		if(gvar.starting){
			ev1.preventDefault();
			stop_anima();
		}
	});
	document.addEventListener('keydown', async function(ev1) {
		if(ev1.key === 'F5'){
			return;
		}

		if(ev1.code === 'Space'){
			ev1.preventDefault();

			//do_next();
			await do_next_action();
		}
		else if(ev1.key === 'ArrowLeft'){
			ev1.preventDefault();
			await do_next_action(true);
		}
		else if(ev1.key === 'ArrowRight'){
			ev1.preventDefault();
			await do_next_action();
		}
		else if(! ev1.ctrlKey) {
			ev1.preventDefault();
			stop_anima();
		}
	});

	console.log(window.location.href);
	console.log(window.location.pathname);

	init_containers();
	init_actions();

	await do_next_action();
	//init_lang('es');
}

function init_actions(){
	const actions = {
		a1: {
			dst: gvar.el_joseluisquiroga,
			fnc: anim_joseluisquiroga,
			dtm: 600,
		},
		a2: {
			dst: gvar.el_todacarne,
			fnc: anim_todacarne,
			dtm: 600,
		},
		a3: {
			dst: gvar.el_comabiblia,
			fnc: anim_comabiblia,
			dtm: 600,
		},
		a4: {
			dst: gvar.el_sibiblia,
			fnc: anim_sibiblia,
			dtm: 600,
		},
		a5: {
			dst: gvar.el_info,
			fnc: anim_info,
			dtm: 600,
		},
		a6: {
			dst: gvar.el_joseluisquiroga,
			fnc: anim_finish,
		},
	};

	gvar.actions = actions;
	gvar.id_actions = Object.keys(actions);
}

async function anim_joseluisquiroga(act){
	await anim_item_1(act);
}

async function anim_todacarne(act){
	gvar.starting = false;
	//await anim_item_4(act);
	await anim_item_6(act);
}

async function anim_comabiblia(act){
	await anim_item_2(act);
}

async function anim_sibiblia(act){
	await anim_item_3(act);
}

async function anim_info(act){
	await anim_item_5(act);
}

async function anim_finish(act){
	gvar.el_joseluisquiroga.scrollIntoView({ behavior: 'smooth', block: 'center'});
	activate_timer();
}

async function anim_item_1(act){
	if(gvar.no_anima){ return; }
	if(act == null){ console.error(`act == null`); }
	if(act.dst == null){ console.error(`act.dst == null`); }

	let itm = act.dst;

	itm.classList.remove('cl_hidden');
	itm.scrollIntoView({ behavior: 'smooth', block: 'center'});

	gsap.fromTo(itm,
		{
			x: -750,
			y: -650,
			scale: 0.5, opacity: 0,
			//scale: 1, opacity: 1,
		},
		{
			x: 0,
			y: 0,
			scale: 1, opacity: 1,
			duration: 1, ease: "back.out(1.7)"
		},
	);

	console.log(itm.id);

	let split = SplitText.create("#" + itm.id, {type:"chars,words,lines"});

	gvar.gsap_imt && gvar.gsap_imt.revert();
	gvar.gsap_imt = gsap.from(split.chars,
	{
		x: -200,
		y: 0,
		opacity: 0,
		rotation: 90,
		duration: 2.7,
		ease: "back",
		stagger: 0.2,
		onComplete: async function() {
			if(act.dtm != null){ await send_space_key(act.dtm); }
			gvar.gsap_tl = null;
			gvar.gsap_imt = null;
		},
	},
	);
}

async function anim_item_2(act){
	if(gvar.no_anima){ return; }
	if(act == null){ console.error(`act == null`); }
	if(act.dst == null){ console.error(`act.dst == null`); }

	gvar.gsap_tl = gsap.timeline();

	let itm = act.dst;

	itm.classList.remove('cl_hidden');
	itm.scrollIntoView({ behavior: 'smooth', block: 'center'});

	gvar.gsap_imt && gvar.gsap_imt.revert();
	gvar.gsap_imt = gsap.fromTo(itm,
		{
			x: -750,
			y: -650,
			scale: 0.5, opacity: 0,
			//scale: 1, opacity: 1,
		},
		{
			x: 0,
			y: 0,
			scale: 1, opacity: 1,
			duration: 1, ease: "back.out(1.7)"
		},
	);


	console.log(itm.id);

	let split = SplitText.create("#" + itm.id, {type:"chars,words,lines"});

	gsap.set("#" + itm.id, {
		perspective: 500,
		perspectiveOrigin: "50% 50%",
		transformStyle: "preserve-3d"
	});

	/*
	gvar.gsap_tl.from(
		split.chars,
		{
			y: "random(-75, 75)",
			x: "random(-150, 150)",
			rotation: "random(0, 720)",
			opacity: 0,
			ease: "back.out",
			duration: 1.8,
			stagger: 0,
		},
		"dropIn"
	);*/

	// Add a rotating effect after drop in
	gvar.gsap_tl.to(
		split.chars,
		{
			transformOrigin: "50% 50% -30px",
			rotationY: -360,
			rotationX: 360,
			rotation: 360,
			ease: "elastic.inOut",
			duration: 4,
			stagger: 0.02,
			onComplete: async function() {
				if(act.dtm != null){ await send_space_key(act.dtm); }
				gvar.gsap_tl = null;
				gvar.gsap_imt = null;
			},
		},
		0.2
	);

}

async function anim_item_3(act){
	if(gvar.no_anima){ return; }
	if(act == null){ console.error(`act == null`); }
	if(act.dst == null){ console.error(`act.dst == null`); }

	let itm = act.dst;

	itm.classList.remove('cl_hidden');
	itm.scrollIntoView({ behavior: 'smooth', block: 'center'});

	gvar.gsap_imt && gvar.gsap_imt.revert();
	gvar.gsap_imt = gsap.fromTo(itm,
		{
			x: -750,
			y: -650,
			scale: 0.5, opacity: 0,
			//scale: 1, opacity: 1,
		},
		{
			x: 0,
			y: 0,
			scale: 1, opacity: 1,
			duration: 1, ease: "back.out(1.7)"
		},
	);


	console.log(itm.id);

	let split = SplitText.create("#" + itm.id, {type:"chars,words,lines"});

	gvar.gsap_imt && gvar.gsap_imt.revert();
	gvar.gsap_imt = gsap.from(split.chars,
	{
		y: "random(-75, 75)",
		x: "random(-150, 150)",
		rotation: "random(0, 720)",
		opacity: 0,
		ease: "back.out",
		duration: 2.5,
		stagger: 0.02,
		onComplete: async function() {
			if(act.dtm != null){ await send_space_key(act.dtm); }
			gvar.gsap_tl = null;
			gvar.gsap_imt = null;
		},
    },
	);
}

async function anim_item_4(act){
	if(gvar.no_anima){ return; }
	if(act == null){ console.error(`act == null`); }
	if(act.dst == null){ console.error(`act.dst == null`); }

	gvar.gsap_tl = gsap.timeline();

	let itm = act.dst;

	itm.classList.remove('cl_hidden');
	itm.scrollIntoView({ behavior: 'smooth', block: 'center'});

	console.log(itm.id);

	const spl_sel = "#" + itm.id;
	let split = SplitText.create(spl_sel, {type:"chars,words,lines"});


	const rough = "rough({ strength: 2, clamp: true })";

	gvar.gsap_tl.set(spl_sel, { autoAlpha: 1 });

	split.chars.forEach((char, ii) => {
		// Drop in rotation
		gvar.gsap_tl.fromTo(
		char,
		{
			//transformOrigin: "center -96px",
			y: -96,
			z: 0.1,
			//rotation: Math.random() < 0.5 ? 90 : -90,
		},
		{
			y: 0,
			ease: "bounce.out",
			duration: 0.6,
		},
		0.2 + Math.random() * 0.6,
		);
	});

	gvar.gsap_tl.to(
	split.chars,
	{
		duration: 0,
		onComplete: async function() {
			if(act.dtm != null){ await send_space_key(act.dtm); }
			gvar.gsap_tl = null;
			gvar.gsap_imt = null;
		},
	},
	1.3,
	);
}

async function anim_item_5(act){
	if(gvar.no_anima){ return; }
	if(act == null){ console.error(`act == null`); }
	if(act.dst == null){ console.error(`act.dst == null`); }

	gvar.gsap_tl = gsap.timeline();

	let itm = act.dst;

	itm.classList.remove('cl_hidden');
	itm.scrollIntoView({ behavior: 'smooth', block: 'center'});

	console.log(itm.id);

	const spl_sel = "#" + itm.id;
	let split = SplitText.create(spl_sel, {type:"chars,words,lines"});

	const rough = "rough({ strength: 2, clamp: true })";

	gvar.gsap_tl.set(spl_sel, { autoAlpha: 1 });

	split.chars.forEach((char, ii) => {
		// Drop in rotation
		gvar.gsap_tl.fromTo(
		char,
		{
			autoAlpha: 0,
		},
		{
			autoAlpha: 1,
			ease: rough,
			duration: 3.6,
		},
		0.2 + Math.random() * 0.6,
		);

		/*
		gvar.gsap_tl.fromTo(
		char,
		{
			transformOrigin: "center -160px",
			z: 0.1,
			rotation: Math.random() < 0.5 ? 90 : -90,
		},
		{
			rotation: 0,
			ease: "elastic.out",
			duration: 2.4,
		},
		0.3 + ii * 0.06,
		);

		// Bounce down
		gvar.gsap_tl.to(
		char,
		{
			y: 96,
			ease: "bounce.out",
			duration: 0.6,
		},
		3.4 + Math.random() * 0.6,
		);

		// Fade away
		gvar.gsap_tl.to(
		char,
		{
			autoAlpha: 0,
			ease: rough,
			duration: 0.6,
		},
		4.5 + Math.random(),
		);
		*/
	});

	gvar.gsap_tl.to(
	split.chars,
	{
		duration: 0,
		onComplete: async function() {
			if(act.dtm != null){ await send_space_key(act.dtm); }
			gvar.gsap_tl = null;
			gvar.gsap_imt = null;
		},
	},
	1.3,
	);
}

async function anim_item_6(act){
	if(gvar.no_anima){ return; }
	if(act == null){ console.error(`act == null`); }
	if(act.dst == null){ console.error(`act.dst == null`); }

	gvar.gsap_tl = gsap.timeline();

	let itm = act.dst;

	itm.classList.remove('cl_hidden');
	itm.scrollIntoView({ behavior: 'smooth', block: 'center'});

	console.log(itm.id);

	const spl_sel = "#" + itm.id;
	let split = SplitText.create(spl_sel, {type:"chars,words,lines"});

	const rough = "rough({ strength: 2, clamp: true })";

	gvar.gsap_tl.set(spl_sel, { autoAlpha: 1 });

	split.chars.forEach((char, ii) => {
		gvar.gsap_tl.fromTo(
		char,
		{
			transformOrigin: "center -160px",
			z: 0.1,
			rotation: Math.random() < 0.5 ? 90 : -90,
		},
		{
			rotation: 0,
			ease: "elastic.out",
			duration: 2.4,
		},
		0.3 + ii * 0.06,
		);
	});

	gvar.gsap_tl.to(
	split.chars,
	{
		duration: 0,
		onComplete: async function() {
			if(act.dtm != null){ await send_space_key(act.dtm); }
			gvar.gsap_tl = null;
			gvar.gsap_imt = null;
		},
	},
	1.3,
	);
}


async function do_next_action() {
	if(gvar.id_actions == null){ console.error(`gvar.id_actions == null`); }
	if(gvar.curr_idx == null){
		gvar.curr_idx = 0;
	}
	if(gvar.curr_idx < 0){
		gvar.curr_idx = null;
		return;
	}
	if(gvar.curr_idx >= gvar.id_actions.length){
		return;
	}

	const nxt_id = gvar.id_actions[gvar.curr_idx];
	const nxt_act = gvar.actions[nxt_id];

	if(nxt_act.fnc == null){ console.error(`nxt_act.fnc == null`); }

	try{
		await nxt_act.fnc(nxt_act);
	} catch(err) {
		console.error(`Action ${nxt_id} failed with\n ${err}`);
	}

	gvar.curr_idx++;
}

function scroll_to_top(dv_elem, dv_ref) {
	if(DEBUG_SCROLL){ console.log("scroll_to_top " + dv_elem.id); }
	if(dv_elem == null){ return; }
	const rect = dv_elem.getBoundingClientRect();
	let dv_content = dv_ref;
	if(dv_content == null){
		dv_content = document.getElementById("id_joseluisquiroga");
	}
	if(dv_content == null){
		console.error("dv_content == null");
		return;
	}
	const rect2 = dv_content.getBoundingClientRect();

	const dist = (rect.top - rect2.top);
	//dv_content.scrollBy(0, dist);
	dv_content.scrollBy({
		top: dist,
		left: 0,
		behavior: "smooth",
	});
}

