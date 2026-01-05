# Quick Start Guide

Get started with Resettable Timer in 5 minutes!

## Installation

### Option 1: Local Development (Fastest)

1. Navigate to the node directory:
   ```bash
   cd custom-nodes/ResettableTimer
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
   N8N_CUSTOM_EXTENSIONS=$PWD/dist n8n start
   ```

5. Open n8n at http://localhost:5678

### Option 2: Install as Community Node

1. In n8n, go to **Settings** > **Community Nodes**
2. Click **Install**
3. Enter: `n8n-nodes-resettabletimer`
4. Click **Install**

## Your First Workflow

### Step 1: Create a basic workflow

1. Add a **Manual Trigger** node
2. Add a **Resettable Timer** node
3. Connect: Manual Trigger → Resettable Timer

### Step 2: Configure the timer

Open the Resettable Timer node and set:
- **Duration**: `5`
- **Duration Unit**: `seconds`
- **Auto-Reset on New Input**: `true`
- **Output Options**:
  - Output on Complete: `true`
  - Include Countdown Info: `true`

### Step 3: Test it

1. Click **Execute Workflow**
2. Wait 5 seconds - the timer will complete
3. Click **Execute Workflow** again immediately
4. Wait 1 second, click **Execute Workflow** again
5. Wait 5 more seconds - timer will complete

**Observation:** The timer restarts each time you click "Execute Workflow"!

## Common Patterns

### Debounce Example

```
[Fast Input] → [Resettable Timer (5s)] → [Output]
```

**Result:** Only output 5 seconds after last input stops.

### Idle Detection Example

```
[User Activity] → [Resettable Timer (10s)] → [Trigger]
```

**Result:** Trigger when user is idle for 10 seconds.

### Batch Example

```
[Continuous Data] → [Resettable Timer (30s)] → [Process]
```

**Result:** Collect all data for 30 seconds, then process together.

## Next Steps

1. **Read the full README** - All features and parameters explained
2. **Try example workflows** - Import from `examples/` directory
3. **Test scenarios** - Follow TESTING.md for comprehensive testing
4. **Explore features** - Try different combinations of options

## Tips

- Start with default settings, then adjust as needed
- Use "Include Countdown Info" to understand timer behavior
- Test with manual trigger first, then connect to real data
- Check timer info in output to debug issues
- Use "Wait for First Input" to control when timer starts

## Troubleshooting

### Node not appearing
- Make sure you built the node: `npm run build`
- Check N8N_CUSTOM_EXTENSIONS path is correct
- Restart n8n after changing custom nodes

### Timer not working
- Check input data is arriving
- Verify "Auto-Reset" is enabled
- Check "Maximum Restarts" limit
- Look at timer info in output

### Need help?
- Check README.md for detailed information
- Review TESTING.md for test scenarios
- Open an issue on GitHub

Happy automating! 🚀
