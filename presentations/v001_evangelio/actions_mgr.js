
import { gvar, init_obs_conf, init_sounds, send_space_key, obs_change_scene, init_cursor, stringify_no_cycles } from '../GLOBAL_CONFIG.js';

import { init_lang, } from '../SEBIBLIA/code/sf_lang_mgr.js';
import { init_biblang, eval_biblang_command, } from '../SEBIBLIA/code/sf_biblang_mgr.js'
import { fill_verses, } from '../SEBIBLIA/code/sf_search_mgr.js';

gsap.registerPlugin(SplitText);
gsap.registerPlugin(Flip);

function init_containers(){
	gvar.prompt = document.getElementById('id_prompt');
	//gvar.prompt.classList.add('hidden');

	gvar.stage = document.getElementById('id_stage');
	//gvar.stage.classList.add('hidden');

}

function hide_container(act) {
	if(act == null){ console.error(`act == null`); }
	gvar.current_action = act;
	if(act.dst == null){ console.error(`act.dst == null`); }

	let snd = gvar.sound.swoosh_09;
	if(snd != null){
		snd.currentTime = 0;
		snd.play().catch(error => {
			console.log("Audio failed:", error);
		});
	}

	act.dst.classList.add('hidden');
}

function show_container(act) {
	if(act == null){ console.error(`act == null`); }
	gvar.current_action = act;
	if(act.dst == null){ console.error(`act.dst == null`); }

	let snd = gvar.sound.swoosh_11;
	if(snd != null){
		snd.currentTime = 0;
		snd.play().catch(error => {
			console.log("Audio failed:", error);
		});
	}

	act.dst.classList.remove('hidden');
}

export async function start_actions(){
	document.addEventListener('keydown', async function(ev1) {
		const next = (current + 1) % cards.length;
		if(ev1.code === 'Space'){
			ev1.preventDefault();

			//do_next();
			await showCard(next);
			//await do_next_action();
		}
		if(ev1.key === 'ArrowLeft'){
			ev1.preventDefault();
			await showCard(next);
			//await do_next_action(true);
		}
		if(ev1.key === 'ArrowRight'){
			ev1.preventDefault();
			await showCard(next);
			//await do_next_action();
		}
	});

	console.log(window.location.href);
	console.log(window.location.pathname);

	init_cursor();
	init_containers();
	init_sounds();
	init_actions();
	init_obs_conf();

	init_lang('es');
	init_biblang('es', true);

	await obs_change_scene(gvar.actions.obs0);

	//set_prompt();
}

const topics = {
	t1: {
		img: './img/01_jesus.png',
	},
	t2: {
		img: './img/02_meren1.jpg',
	},
	t3: {
		img: './img/03_mueren2.jpg',
	},
	t4: {
		img: './img/04_mueren3.jpg',
	},
};

function init_actions(){
	const actions = {
		obs0: {
			sce: `EVERIO_2`,
			fnc: obs_change_scene,
		},
		obs1: {
			sce: `EVERIO_3`,
			fnc: obs_change_scene,
		},
		obs2: {
			sce: `EVERIO_4`,
			fnc: obs_change_scene,
		},
		a1: {
			tpc: topics.t1,
			dst: gvar.stage,
			fnc: change_topic,
		},
		a2: {
			tpc: topics.t2,
			dst: gvar.stage,
			fnc: change_topic,
		},
		a3: {
			tpc: topics.t3,
			dst: gvar.stage,
			fnc: change_topic,
		},
		a4: {
			tpc: topics.t4,
			dst: gvar.stage,
			fnc: change_topic,
		},
	};

	gvar.actions = actions;
	gvar.id_actions = Object.keys(actions);
}

async function change_topic(act){
	if(act == null){ console.error(`act == null`); }
	if(act.tpc == null){ console.error(`act.tpc == null`); }
	if(act.dst == null){ console.error(`act.dst == null`); }

	let itm = await get_topic(act);

	if(act.is_undo != null){
		console.log(`UNDO add_topic`);
		act.is_undo = null;
		act.tpc.tdv.remove();
		act.tpc.tdv = null;
		return;
	}

	act.dst.innerHTML = "";
	act.tpc.prv_divs = [];
	act.dst.appendChild(itm);

	let snd = null;
	if(snd != null){
		snd.currentTime = 0;
		snd.play().catch(error => {
			console.log("Audio failed:", error);
		});
	}

	// Animación de entrada estilo Animate.css (Zoom/Bounce in)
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

	let animation;
	animation && animation.revert();
	animation = gsap.from(split.words, {
		x: -200,
		y: -100,
		opacity: 0,
		rotation: 90,
		duration: 2.7,
		ease: "back",
		stagger: 0,
		onComplete: async function() {
			if(act.dtm != null){ await send_space_key(act.dtm); }
		},
	});

}

function set_prompt(){
	if(gvar.id_actions == null){ console.error(`gvar.id_actions == null`); }
	let nxt_idx = gvar.curr_idx;
	let msg = "INVALID_ACTION";
	if(nxt_idx == null){ nxt_idx = 0; }
	if(nxt_idx >= gvar.id_actions.length){ msg = "ENDED_ACTIONS"; }

	const id = gvar.id_actions[nxt_idx];
	const act = gvar.actions[id];
	if(act == null){ console.error(`act == null`); }

	msg = stringify_no_cycles(act);

	gvar.prompt.innerText = msg;
}

async function do_next_action(do_und) {
	if(gvar.id_actions == null){ console.error(`gvar.id_actions == null`); }
	if(gvar.curr_idx == null){
		gvar.curr_idx = 0;
	}
	if(do_und != null){
		gvar.curr_idx--;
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
	if(do_und != null){
		nxt_act.is_undo = true;
	}

	try{
		await nxt_act.fnc(nxt_act);
	} catch(err) {
		console.error(`Action ${nxt_id} failed with\n ${err}`);
	}

	if(do_und == null){
		gvar.curr_idx++;
	}

	set_prompt();
}

async function get_topic(act){
	if(act == null){ console.error(`act == null`); }
	if(act.tpc == null){ console.error(`act.tpc == null`); }
	let dv_itm = act.tpc.tdv;
	if(dv_itm != null){
		return dv_itm;
	}

	const bib = act.tpc.bib;
	let vhtm = null;
	if(bib != null){
		const bl_obj = await eval_biblang_command(bib);
		bl_obj.fill_only_data = true;
		const all_bibobj = await fill_verses(bl_obj);
		vhtm = get_verses_html(all_bibobj);
		//console.log(vhtm);
	}

	const txt = act.tpc.txt;
	const img = act.tpc.img;
	if((txt == null) && (img == null)){ console.error(`((txt == null) && (img == null))`); }


	let txt_id = "topic_txt_" + gvar.curr_idx;
	let dv_txt = null;
	let dv_img = null;
	if(txt != null){
		dv_txt = document.createElement('div');
		dv_txt.id = txt_id;
		if(vhtm == null){
			dv_txt.className = 'point-item';
			dv_txt.innerText = txt;
		} else {
			dv_txt.innerHTML = vhtm;
		}
	}

	if(img != null){
		dv_img = document.createElement('div');
		dv_img.classList.add("image_container");
		dv_img.style.width = 'auto';
		dv_img.style.height = 'auto';

		const imagen = document.createElement('img');
		imagen.src = img;
		imagen.style.width = 'auto';
		imagen.style.height = '60vh';
		imagen.style.objectFit = 'contain';

		dv_img.appendChild(imagen);
	}

	const itm_id = "topic_" + gvar.curr_idx;
	if((dv_txt != null) && (dv_img == null)){
		dv_itm = dv_txt;
		txt_id = itm_id;
	}
	if((dv_txt == null) && (dv_img != null)){
		dv_itm = dv_img;
	}
	if((dv_txt != null) && (dv_img != null)){
		dv_itm = document.createElement('div');
		dv_itm.classList.add("mix_container");

		dv_img.classList.add("image_grid_pos");
		dv_txt.classList.add("text_grid_pos");

		dv_itm.appendChild(dv_img);
		dv_itm.appendChild(dv_txt);
	}
	dv_itm.id = itm_id;
	dv_itm.txt_id = txt_id;
	dv_itm.dv_img = dv_img;

	act.tpc.tdv = dv_itm;

	return dv_itm;
}

function get_verses_html(bib_arr){
	let htm = "";
	let ii = 0;
	for(ii = 0; ii < bib_arr.length; ii++){
		const bobj = bib_arr[ii];
		htm += `<span class="verse-title">${bobj.vcit}</span><br>\n`
		htm += `<span class="verse-text">${bobj.vtxt}</span><br>\n`
	}
	return htm;
}


const cards = gsap.utils.toArray(".deck .card");
let current = 0;
let zTop = 1;
let busy = false;

// Deja visible la primera tarjeta al inicio
gsap.set(cards, { autoAlpha: 0, zIndex: 0 });
gsap.set(cards[0], { autoAlpha: 1, zIndex: zTop });

async function showCard(nextIndex) {
	if (busy || nextIndex === current) return;
	busy = true;

	if(nextIndex == 2){
		await obs_change_scene(gvar.actions.obs1);
	}
	if(nextIndex == (cards.length - 1)){
		await obs_change_scene(gvar.actions.obs2);
	}

	const incoming = cards[nextIndex];
	zTop += 1;

	// La nueva tarjeta sube por encima de la anterior sin mover la que ya está visible
	gsap.fromTo(
		incoming,
		{
			yPercent: 100,
			scale: 0.96,
			autoAlpha: 1,
			zIndex: zTop
		},
		{
			yPercent: 0,
			scale: 1,
			duration: 0.65,
			ease: "power3.out",
			onComplete: () => {
				// Oculta las tarjetas que quedaron tapadas debajo para ahorrar compositing
				cards.forEach((el, idx) => {
				if (idx !== nextIndex) gsap.set(el, { autoAlpha: 0, zIndex: 0 });
				});
				current = nextIndex;
				busy = false;
			}
		}
	);
}

document.querySelector("#nextBtn").addEventListener("click", async () => {
  const next = (current + 1) % cards.length;
  await showCard(next);
});

