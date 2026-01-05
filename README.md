[![npm version](https://badge.fury.io/js/n8n-nodes-resettabletimer.svg)](https://www.npmjs.com/package/n8n-nodes-resettabletimer)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

# Resettable Timer Node for n8n

A powerful timer node for n8n that automatically restarts when new input arrives. Perfect for debouncing, user idle detection, batch processing, and notification delays.

## Features

### Core Features
- **Timer Duration**: Set duration in milliseconds, seconds, minutes, or hours
- **Auto-Reset on New Input**: Timer automatically restarts when new input arrives
- **Output on Start**: Emit output when timer starts
- **Output on Restart**: Emit output every time timer restarts
- **Output on Complete**: Emit output when timer completes

### Advanced Features
- **Wait for First Input**: Timer doesn't start until first input arrives (doesn't auto-start)
- **Max Restarts**: Limit maximum number of restarts, then let timer complete
- **Minimum Wait Between Restarts**: Minimum milliseconds to wait between restarts (anti-spam)
- **Preserve Last Input**: Include data from last input when timer completes
- **Timer Mode**: 
  - One-Shot (runs once)
  - Continuous (auto-restarts after completion)
- **Stop on Empty Input**: Only reset timer if input is not empty (valid data)
- **Countdown Info**: Include remaining time, start time, restart count in output

## Installation

### Method 1: Community Node (Recommended for production)

1. In n8n, go to **Settings > Community Nodes**
2. Click **Install**
3. Enter: `n8n-nodes-resettabletimer` (after publishing to npm)
4. Click **Install**

### Method 2: Local Development

1. Clone this repository:
   ```bash
   git clone https://github.com/ukkasyahahmad/n8n-nodes-resettabletimer.git
   cd n8n-nodes-resettabletimer
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Build the node:
   ```bash
   npm run build
   ```

4. Start n8n with custom nodes:
   ```bash
   N8N_CUSTOM_EXTENSIONS=/path/to/n8n-nodes-resettabletimer/dist n8n start
   ```

5. Open n8n at http://localhost:5678

### Method 3: Manual Installation

1. Build the node: `npm run build`
2. Copy the `dist` folder to your n8n custom nodes directory
3. Restart n8n

## Usage Examples

### 1. Basic Debounce

Prevent rapid execution by waiting for input to settle.

```
[Input Stream] -> [Resettable Timer (5s)] -> [Process Output]
```

**Configuration:**
- Duration: 5 seconds
- Auto-Reset: true
- Wait for First Input: false

**Behavior:** Timer restarts every time new data arrives. Only outputs when 5 seconds have passed without new data.

**Example:**
- T=0s: Input arrives, timer starts
- T=2s: Input arrives, timer restarts
- T=4s: Input arrives, timer restarts
- T=9s: Timer completes (5s since last input)

### 2. User Idle Detection

Detect when a user hasn't been active for a specific time.

```
[User Activity Stream] -> [Idle Timer (10s)] -> [Trigger Idle Action]
```

**Configuration:**
- Duration: 10 seconds
- Auto-Reset: true
- Wait for First Input: true
- Output on Complete: true

**Behavior:** Timer waits for first activity, then restarts on each activity. When 10 seconds pass without activity, timer completes and triggers idle action.

### 3. Batch Processing

Collect data over time, then process together.

```
[Continuous Data] -> [Batch Timer (30s)] -> [Process Batch]
```

**Configuration:**
- Duration: 30 seconds
- Auto-Reset: true
- Preserve Last Input: true

**Behavior:** All data arriving within 30 seconds is collected. When 30 seconds pass without new data, process the batch.

### 4. Notification Delay

Delay notifications to avoid spam.

```
[Notification Triggers] -> [Debounce Timer (15s)] -> [Send Notification]
```

**Configuration:**
- Duration: 15 seconds
- Auto-Reset: true
- Preserve Last Input: true

**Behavior:** Each new notification restarts the 15-second timer. Only send notification when 15 seconds pass without new notifications.

### 5. Rate Limiting

Control the frequency of operations.

```
[Fast Input] -> [Rate Limit Timer (1s)] -> [Throttled Output]
```

**Configuration:**
- Duration: 1 second
- Auto-Reset: true
- Minimum Wait Between Restarts: 1000ms

**Behavior:** Ensures at least 1 second between operations.

## Output Format

### Timer Information

When "Include Countdown Info" is enabled, each output includes a `_timer` object:

```json
{
  "_timer": {
    "event": "restart",
    "startTime": "2024-01-01T12:00:00.000Z",
    "restartTime": "2024-01-01T12:00:30.000Z",
    "restartCount": 5,
    "remainingTime": 30000,
    "duration": 60000,
    "lastResetTime": "2024-01-01T12:00:30.000Z",
    "isRunning": true
  }
}
```

### Events

- `start`: Timer has started (if "Output on Start" is enabled)
- `restart`: Timer has restarted (if "Output on Restart" is enabled)
- `complete`: Timer has completed (if "Output on Complete" is enabled)
- `running`: Timer is currently running (when checking status)

## Parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| **Core Settings** |
| Duration | Number | 60 | Timer duration |
| Duration Unit | Options | seconds | Unit for duration (milliseconds/seconds/minutes/hours) |
| Auto-Reset on New Input | Boolean | true | Auto-restart on new input |
| Timer Mode | Options | oneshot | One-shot or Continuous |
| **Input Control** |
| Wait for First Input | Boolean | false | Don't start until first input |
| Stop on Empty Input | Boolean | false | Only reset on non-empty input |
| **Reset Limits** |
| Maximum Restarts | Number | 0 | Max restarts (0 = unlimited) |
| Minimum Wait Between Restarts | Number | 0 | Min ms between restarts |
| **Output Options** |
| Output on Start | Boolean | false | Output when timer starts |
| Output on Restart | Boolean | false | Output when timer restarts |
| Output on Complete | Boolean | true | Output when timer completes |
| Include Countdown Info | Boolean | true | Include timer info in output |
| Preserve Last Input | Boolean | true | Include last input data |
| Input Data Field | String | data | Field name for input data |

## Use Cases

### Debouncing
Prevent multiple executions of the same action within a short time window.

**Example:** Search autocomplete - wait 300ms after user stops typing before searching.

### User Idle Detection
Trigger actions when user hasn't been active for a period.

**Example:** Save draft automatically after 5 minutes of inactivity.

### Batch Processing
Collect multiple items and process together for efficiency.

**Example:** Bulk API calls - collect 100 records over 30 seconds, then make one API call.

### Notification Delay
Delay notifications to avoid overwhelming users.

**Example:** Email notifications - wait 10 minutes after last notification before sending batch.

### Rate Limiting
Control the frequency of operations to avoid hitting API limits.

**Example:** Twitter API - ensure at least 1 second between tweets.

### Cool-down Periods
Wait between repeated actions.

**Example:** Retry logic - wait 5 seconds between retry attempts.

## Example Workflows

Example workflows are available in the `examples/` directory:

1. **basic-debounce.json** - Basic debounce example
2. **user-idle-detection.json** - User idle detection workflow
3. **batch-processing.json** - Batch processing workflow
4. **notification-delay.json** - Notification delay with aggregation

Import these workflows in n8n to see the node in action.

## Troubleshooting

### Timer not restarting
- Check if "Auto-Reset" is enabled
- Check if "Maximum Restarts" has been reached
- Check if "Minimum Wait Between Restarts" is blocking restart

### Timer not starting initially
- Check if "Wait for First Input" is enabled
- Ensure there's actually input being sent

### Empty inputs triggering restart
- Check "Stop on Empty Input" setting
- Ensure input data validation is working

### Build errors
- Ensure Node.js version is 18.17.0 or higher
- Run `npm install` to update dependencies
- Delete `dist` folder and rebuild with `npm run build`

## Development

### Build
```bash
npm run build
```

### Watch mode
```bash
npm run dev
```

### Lint
```bash
npm run lint
```

### Format code
```bash
npm run format
```

### Test locally
```bash
# Start n8n with custom nodes
N8N_CUSTOM_EXTENSIONS=$PWD/dist n8n start
```

## Testing

See [TESTING.md](TESTING.md) for detailed testing scenarios and guidelines.

## Architecture

The node uses workflow static data to maintain timer state across executions:
- `startTime`: When timer first started
- `restartTime`: When timer was last restarted
- `restartCount`: Number of times timer has been restarted
- `lastInput`: Last input data received
- `lastResetTime`: Timestamp of last reset
- `isRunning`: Whether timer is currently running
- `timerId`: Reference to active setTimeout

This state persists across workflow executions, allowing the timer to remember its state even when not actively executing.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT

## Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Check the [n8n community forum](https://community.n8n.io/)
- Review the [n8n documentation](https://docs.n8n.io/)

## Credits

Built with ❤️ for the n8n community
