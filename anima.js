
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
	const animate = true;
	if(animate){
		gvar.el_joseluisquiroga = document.getElementById('id_joseluisquiroga');
		gvar.el_presents = document.getElementById('id_presents');
		gvar.el_todacarne = document.getElementById('id_todacarne');
		gvar.el_comabiblia = document.getElementById('id_comabiblia');
		gvar.el_sibiblia = document.getElementById('id_sibiblia');
		gvar.el_info = document.getElementById('id_info');

		gvar.el_todacarne.classList.add('cl_hidden');
		gvar.el_comabiblia.classList.add('cl_hidden');
		gvar.el_sibiblia.classList.add('cl_hidden');
		gvar.el_info.classList.add('cl_hidden');

		gvar.lang = navigator.language.substring(0,2);
		console.log("IDIOMA");
		console.log(gvar.lang);

		let txt_presents = "Presents";
		if(gvar.lang == "es"){
			txt_presents = "Presenta";
		}
		gvar.el_presents.innerHTML = txt_presents;
	}
}

export async function start_actions(){
	document.addEventListener('keydown', async function(ev1) {
		if(ev1.code === 'Space'){
			ev1.preventDefault();

			//do_next();
			await do_next_action();
		}
		if(ev1.key === 'ArrowLeft'){
			ev1.preventDefault();
			await do_next_action(true);
		}
		if(ev1.key === 'ArrowRight'){
			ev1.preventDefault();
			await do_next_action();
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
		},
	};

	gvar.actions = actions;
	gvar.id_actions = Object.keys(actions);
}

async function anim_joseluisquiroga(act){
	await anim_item(act);
}

async function anim_todacarne(act){
	await anim_item(act);
}

async function anim_comabiblia(act){
	await anim_item(act);
}

async function anim_sibiblia(act){
	await anim_item(act);
}

async function anim_info(act){
	await anim_item(act);
}

async function anim_item(act){
	if(act == null){ console.error(`act == null`); }
	if(act.dst == null){ console.error(`act.dst == null`); }

	let itm = act.dst;

	itm.classList.remove('cl_hidden');
	itm.scrollIntoView({ behavior: 'smooth', block: 'center'});
	//act.dst.appendChild(itm);

	/*let snd = gvar.sound.swoosh_01;
	if(snd != null){
		snd.currentTime = 0;
		snd.play().catch(error => {
			console.log("Audio failed:", error);
		});
	}*/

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
	animation = gsap.from(split.chars, {
		x: -200,
		y: 0,
		opacity: 0,
		rotation: 90,
		duration: 2.7,
		ease: "back",
		stagger: 0.2,
		onComplete: async function() {
			if(act.dtm != null){ await send_space_key(act.dtm); }
		},
	});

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

