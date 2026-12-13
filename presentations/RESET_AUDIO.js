
import { spawn, execSync, exec } from 'node:child_process';
import { promisify } from 'node:util';

import os from 'node:os';

const execPromise = promisify(exec);

async function reset_audio(){
	await execPromise(`pactl set-default-sink alsa_output.pci-0000_69_00.6.analog-stereo`);
	await remove_sink_virtual();
}

async function remove_sink_virtual() {
    try {
        // Obtenemos la lista corta de sinks activos en PipeWire
        const { stdout: sinks } = await execPromise('pactl list short');

		const lineas = sinks.trim().split('\n');

		//console.log(`FULL list:`);
		//console.log(lineas);

		let ii = 0;
		for(ii = 0; ii < lineas.length; ii++){
			const lin = lineas[ii];
			if(lin.includes('module-null-sink') && lin.includes('Firefox_a_OBS')){
				console.log(`FOUND sink ${lin}`);
				const flds = lin.trim().split(/\s/);
				const id = flds[0];
				console.log(`FOUND id ${id}`);
				await execPromise(`pactl unload-module ${id}`);
				break;
			}
		}

    } catch (error) {
        console.error('Error al gestionar el sink:', error.message);
    }
}

await reset_audio();
