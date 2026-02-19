# Test Verification Guide

## Manual Testing Steps

### Test 1: UI Elements Display
1. Open `index.html` in a web browser
2. ✅ Verify label "Enter Your Name" is displayed
3. ✅ Verify text input with placeholder "Type your name here" is visible
4. ✅ Verify "Greet" button is visible

### Test 2: Greeting Functionality
1. Enter a name (e.g., "Alice") in the text input
2. Click the "Greet" button
3. ✅ Verify "Hello Alice" appears below the button
4. ✅ Verify a random animation plays (confetti, party popper, or glow burst)

### Test 3: Empty Name Handling
1. Clear the input field
2. Click "Greet" button
3. ✅ Verify "Hello" appears (without a name)

### Test 4: Animation Randomness
1. Click "Greet" button multiple times (5-10 times)
2. ✅ Verify different animations appear randomly
3. ✅ Verify animations don't overlap (one clears before next starts)

### Test 5: Enter Key Support
1. Enter a name in the input field
2. Press Enter key
3. ✅ Verify greeting appears (same as clicking button)

### Test 6: UI Centering
1. ✅ Verify the greeting card is centered on the screen
2. ✅ Verify the UI is visually attractive with gradient background

### Test 7: Animation Types
Click "Greet" multiple times and verify all three animations appear:
- ✅ **Confetti**: Colorful particles falling from top
- ✅ **Party Popper**: Emoji poppers (🎉🎊✨) bursting across screen
- ✅ **Glow Burst**: Radiant glowing bursts emanating from center

## Expected Results

All tests should pass. The app should:
- Display all UI elements correctly
- Show personalized greetings
- Trigger random animations on each click
- Prevent animation overlap
- Work with both button click and Enter key
- Be visually centered and attractive
