import {
	type IExecuteFunctions,
	type INodeExecutionData,
	type INodeProperties,
} from 'n8n-workflow';

export class ResettableTimerTrigger {
	description = {
		displayName: 'Resettable Timer',
		name: 'resettableTimer',
		icon: 'fa-clock',
		group: ['trigger'],
		version: 1,
		description: 'Timer that restarts when new input arrives',
		defaults: {
			name: 'Resettable Timer',
		},
		inputs: ['main'],
		outputs: ['main'],
		properties: [
			{
				displayName: 'Duration',
				name: 'duration',
				type: 'number',
				default: 60,
				description: 'Timer duration in seconds',
				required: true,
				typeOptions: {
					minValue: 0.1,
				},
			},
			{
				displayName: 'Duration Unit',
				name: 'durationUnit',
				type: 'options',
				default: 'seconds',
				description: 'Unit for the timer duration',
				options: [
					{
						name: 'Milliseconds',
						value: 'milliseconds',
					},
					{
						name: 'Seconds',
						value: 'seconds',
					},
					{
						name: 'Minutes',
						value: 'minutes',
					},
					{
						name: 'Hours',
						value: 'hours',
					},
				],
			},
			{
				displayName: 'Auto-Reset on New Input',
				name: 'autoReset',
				type: 'boolean',
				default: true,
				description: 'Automatically restart timer when new input arrives',
			},
			{
				displayName: 'Wait for First Input',
				name: 'waitForFirstInput',
				type: 'boolean',
				default: false,
				description: 'Don\'t start timer until first input arrives',
			},
			{
				displayName: 'Stop on Empty Input',
				name: 'stopOnEmptyInput',
				type: 'boolean',
				default: false,
				description: 'Only reset timer if input contains data',
				displayOptions: {
					show: {
						autoReset: [true],
					},
				},
			},
			{
				displayName: 'Maximum Restarts',
				name: 'maxRestarts',
				type: 'number',
				default: 0,
				description: 'Maximum number of resets allowed (0 = unlimited)',
				typeOptions: {
					minValue: 0,
				},
				displayOptions: {
					show: {
						autoReset: [true],
					},
				},
			},
			{
				displayName: 'Minimum Wait Between Restarts',
				name: 'minWaitBetweenRestarts',
				type: 'number',
				default: 0,
				description: 'Minimum milliseconds to wait between restarts (0 = no limit)',
				typeOptions: {
					minValue: 0,
				},
				displayOptions: {
					show: {
						autoReset: [true],
					},
				},
			},
			{
				displayName: 'Timer Mode',
				name: 'timerMode',
				type: 'options',
				default: 'oneshot',
				description: 'How timer behaves after completion',
				options: [
					{
						name: 'One-Shot',
						value: 'oneshot',
					},
					{
						name: 'Continuous',
						value: 'continuous',
					},
				],
			},
			{
				displayName: 'Output Options',
				name: 'outputOptions',
				type: 'collection',
				placeholder: 'Add Output Option',
				default: {
					onStart: false,
					onRestart: false,
					onComplete: true,
					includeCountdownInfo: true,
					preserveLastInput: true,
				},
				options: [
					{
						displayName: 'Output on Start',
						name: 'onStart',
						type: 'boolean',
						default: false,
						description: 'Output when timer starts',
					},
					{
						displayName: 'Output on Restart',
						name: 'onRestart',
						type: 'boolean',
						default: false,
						description: 'Output when timer restarts',
					},
					{
						displayName: 'Output on Complete',
						name: 'onComplete',
						type: 'boolean',
						default: true,
						description: 'Output when timer completes',
					},
					{
						displayName: 'Include Countdown Info',
						name: 'includeCountdownInfo',
						type: 'boolean',
						default: true,
						description: 'Include timer information in output (remaining time, restart count, etc.)',
					},
					{
						displayName: 'Preserve Last Input',
						name: 'preserveLastInput',
						type: 'boolean',
						default: true,
						description: 'Include data from last input in output',
					},
				],
			},
			{
				displayName: 'Input Data Field',
				name: 'inputDataField',
				type: 'string',
				default: 'data',
				description: 'Field name to store the input data',
				displayOptions: {
					show: {
						outputOptions: {
							preserveLastInput: [true],
						},
					},
				},
			},
		] as INodeProperties[],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const duration = this.getNodeParameter('duration', 0) as number;
		const durationUnit = this.getNodeParameter('durationUnit', 0) as string;
		const autoReset = this.getNodeParameter('autoReset', 0) as boolean;
		const waitForFirstInput = this.getNodeParameter('waitForFirstInput', 0) as boolean;
		const stopOnEmptyInput = this.getNodeParameter('stopOnEmptyInput', 0) as boolean;
		const maxRestarts = this.getNodeParameter('maxRestarts', 0) as number;
		const minWaitBetweenRestarts = this.getNodeParameter('minWaitBetweenRestarts', 0) as number;
		const timerMode = this.getNodeParameter('timerMode', 0) as string;
		const outputOptions = this.getNodeParameter('outputOptions', 0) as {
			onStart: boolean;
			onRestart: boolean;
			onComplete: boolean;
			includeCountdownInfo: boolean;
			preserveLastInput: boolean;
		};
		const inputDataField = this.getNodeParameter('inputDataField', 0) as string;

		let durationMs: number;
		switch (durationUnit) {
			case 'milliseconds':
				durationMs = duration;
				break;
			case 'seconds':
				durationMs = duration * 1000;
				break;
			case 'minutes':
				durationMs = duration * 60 * 1000;
				break;
			case 'hours':
				durationMs = duration * 60 * 60 * 1000;
				break;
			default:
				durationMs = duration * 1000;
		}

		const wf = this.getWorkflow();
		const staticData = this.getWorkflowStaticData('global') as any;

		if (!staticData.timerState) {
			staticData.timerState = {
				startTime: null,
				restartTime: null,
				restartCount: 0,
				lastInput: null,
				lastResetTime: null,
				isRunning: false,
				timerId: null,
			};
		}

		const timerState = staticData.timerState;

		const getRemainingTime = () => {
			if (!timerState.restartTime && !timerState.startTime) return 0;
			const elapsed = Date.now() - (timerState.restartTime || timerState.startTime);
			return Math.max(0, durationMs - elapsed);
		};

		const buildTimerInfo = (event: string) => {
			if (!outputOptions.includeCountdownInfo) {
				return {};
			}

			return {
				_timer: {
					event,
					startTime: timerState.startTime,
					restartTime: timerState.restartTime,
					restartCount: timerState.restartCount,
					remainingTime: getRemainingTime(),
					duration: durationMs,
					lastResetTime: timerState.lastResetTime,
					isRunning: timerState.isRunning,
				},
			};
		};

		const buildOutput = (item: INodeExecutionData, event: string) => {
			const output: INodeExecutionData = { json: {} };

			if (outputOptions.preserveLastInput && timerState.lastInput) {
				output.json = { ...timerState.lastInput.json };
				output.json[inputDataField] = timerState.lastInput.json;
			} else {
				output.json = item.json;
			}

			if (outputOptions.includeCountdownInfo) {
				output.json = { ...output.json, ...buildTimerInfo(event) };
			}

			return output;
		};

		if (waitForFirstInput && items.length === 0) {
			return [[]];
		}

		if (items.length === 0) {
			if (timerState.isRunning && timerState.startTime) {
				return [[buildOutput({ json: {} }, 'running')]];
			}
			return [[]];
		}

		const outputs: INodeExecutionData[] = [];

		for (const item of items) {
			const hasData = Object.keys(item.json).length > 0;

			if (stopOnEmptyInput && !hasData) {
				continue;
			}

			if (autoReset) {
				const now = Date.now();

				if (maxRestarts > 0 && timerState.restartCount >= maxRestarts) {
					continue;
				}

				if (minWaitBetweenRestarts > 0 && timerState.lastResetTime) {
					const timeSinceLastReset = now - timerState.lastResetTime;
					if (timeSinceLastReset < minWaitBetweenRestarts) {
						continue;
					}
				}

				if (timerState.timerId) {
					clearTimeout(timerState.timerId as unknown as NodeJS.Timeout);
				}

				timerState.lastInput = item;
				timerState.restartCount++;
				timerState.lastResetTime = now;
				timerState.restartTime = now;

				if (!timerState.startTime) {
					timerState.startTime = now;
					if (outputOptions.onStart) {
						outputs.push(buildOutput(item, 'start'));
					}
				} else if (outputOptions.onRestart) {
					outputs.push(buildOutput(item, 'restart'));
				}

				timerState.isRunning = true;

				timerState.timerId = setTimeout(() => {
					timerState.isRunning = false;
				}, durationMs) as unknown as string;
			} else {
				if (!timerState.isRunning) {
					if (!timerState.startTime) {
						timerState.startTime = Date.now();
						timerState.isRunning = true;
						timerState.lastInput = item;

						if (outputOptions.onStart) {
							outputs.push(buildOutput(item, 'start'));
						}

						timerState.timerId = setTimeout(() => {
							timerState.isRunning = false;
						}, durationMs) as unknown as string;
					}
				}
			}
		}

		return [outputs];
	}
}
