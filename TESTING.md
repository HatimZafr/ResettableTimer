# Testing Guide

## Local Installation

1. Build the node:
   ```bash
   npm install
   npm run build
   ```

2. Install n8n globally (if not already installed):
   ```bash
   npm install n8n -g
   ```

3. Start n8n with custom nodes:
   ```bash
   N8N_CUSTOM_EXTENSIONS=/path/to/custom-nodes/ResettableTimer/dist n8n start
   ```

4. Open n8n at http://localhost:5678

## Test Scenarios

### 1. Basic Debounce Test

**Setup:**
- Duration: 5 seconds
- Duration Unit: seconds
- Auto-Reset: true
- Other options: defaults

**Test:**
1. Send input to the node
2. Wait 2 seconds, send another input
3. Wait 3 seconds, send another input
4. Wait 6 seconds

**Expected:** Timer completes 6 seconds after the last input (not the first)

### 2. Max Restarts Test

**Setup:**
- Duration: 5 seconds
- Duration Unit: seconds
- Auto-Reset: true
- Maximum Restarts: 3
- Other options: defaults

**Test:**
1. Send input (restart count: 0 -> 1)
2. Wait 1 second, send input (restart count: 1 -> 2)
3. Wait 1 second, send input (restart count: 2 -> 3)
4. Wait 1 second, send input (restart count: 3 -> 4, but should be ignored)
5. Wait 5 seconds

**Expected:** Timer completes after 5 seconds from the 3rd restart. 4th input is ignored.

### 3. Minimum Wait Test

**Setup:**
- Duration: 5 seconds
- Duration Unit: seconds
- Auto-Reset: true
- Minimum Wait Between Restarts: 2000 (2 seconds)
- Other options: defaults

**Test:**
1. Send input at T=0
2. Send input at T=0.5s (should be ignored)
3. Send input at T=1.5s (should be ignored)
4. Send input at T=2.5s (should trigger restart)
5. Send input at T=3s (should be ignored)
6. Wait 5 seconds

**Expected:** Timer restarts at T=2.5s, completes at T=7.5s. Inputs at T=0.5s, 1.5s, and 3s are ignored.

### 4. Wait for First Input Test

**Setup:**
- Duration: 5 seconds
- Duration Unit: seconds
- Auto-Reset: true
- Wait for First Input: true
- Other options: defaults

**Test:**
1. Start workflow (timer should NOT start)
2. Wait 2 seconds
3. Send first input (timer should start)
4. Wait 3 seconds
5. Send second input (timer should restart)
6. Wait 5 seconds

**Expected:** Timer doesn't start until first input, then restarts on subsequent inputs.

### 5. Continuous Mode Test

**Setup:**
- Duration: 3 seconds
- Duration Unit: seconds
- Timer Mode: continuous
- Auto-Reset: false
- Other options: defaults

**Test:**
1. Send input (timer starts)
2. Wait 3 seconds (timer completes and auto-restarts)
3. Wait 3 seconds (timer completes and auto-restarts)
4. Wait 3 seconds (timer completes and auto-restarts)
5. ...and so on

**Expected:** Timer runs continuously every 3 seconds.

### 6. Stop on Empty Input Test

**Setup:**
- Duration: 5 seconds
- Duration Unit: seconds
- Auto-Reset: true
- Stop on Empty Input: true
- Other options: defaults

**Test:**
1. Send input with data: `{ "message": "hello" }`
2. Wait 1 second, send empty object: `{}`
3. Wait 1 second, send empty object: `{}`
4. Wait 1 second, send data: `{ "message": "world" }`
5. Wait 5 seconds

**Expected:** Timer restarts on first and fourth inputs. Empty inputs are ignored.

### 7. Output Options Test

**Setup:**
- Duration: 5 seconds
- Duration Unit: seconds
- Output Options:
  - Output on Start: true
  - Output on Restart: true
  - Output on Complete: true
  - Include Countdown Info: true
  - Preserve Last Input: true

**Test:**
1. Send input with data: `{ "id": 1 }`
2. Wait 1 second, send input: `{ "id": 2 }`
3. Wait 1 second, send input: `{ "id": 3 }`
4. Wait 5 seconds

**Expected Outputs:**
- First input: Output on Start with event='start', includes { id: 1 }
- Second input: Output on Restart with event='restart', includes { id: 2 }
- Third input: Output on Restart with event='restart', includes { id: 3 }
- Timer complete: Output on Complete with event='complete', includes { id: 3 }

## Common Issues

### Issue: Timer not restarting
- Check if "Auto-Reset" is enabled
- Check if "Maximum Restarts" has been reached
- Check if "Minimum Wait Between Restarts" is blocking the restart

### Issue: Timer not starting initially
- Check if "Wait for First Input" is enabled
- Ensure there's actually input being sent

### Issue: Empty inputs triggering restart
- Check "Stop on Empty Input" setting
- Ensure input data validation is working

## Debug Mode

Enable debug output in n8n:
1. Go to Settings
2. Enable "Debug mode"
3. Check console for timer state information

The timer state includes:
- `startTime`: When the timer first started
- `restartTime`: When the timer was last restarted
- `restartCount`: Number of times timer has been restarted
- `lastResetTime`: Timestamp of last reset
- `isRunning`: Whether timer is currently running
- `remainingTime`: Time remaining until completion
