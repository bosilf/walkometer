# Walkometer

Walkometer is a one-page timer for dog walks. Pick a walking goal in hours and minutes, then select **Start Walkometer**. If both wheels are at zero, stay on the time picker.

- **Header** shows the Walkometer name and the [logo](public/logo.svg).
- **TimeWheel** is a scrollable picker with the accessible name Hours or Minutes. Hours go from 0 to 23 and minutes from 0 to 59. Arrow keys move one step, and Home and End go to the first and last values. (https://www.w3.org/WAI/ARIA/apg/practices/range-related-properties/)
- **CircularCountdown** switches from the time picker to the countdown. Refreshing the page returns to the picker.
- **TimerDisplay** shows the remaining time as `H:MM:SS` or `M:SS`. In the last 15 seconds it shows pulsing seconds only, then **Done** at zero.
- **TimerControls** shows Pause or Resume, plus Reset. Reset asks **Are you sure?** before returning to the picker. When the countdown finishes, show only **Start a new timer**.

Keep the wheels and buttons usable on a phone. No account or data file is needed.

## Run the tests

```sh
npm install
npm test
```

Run `npm run dev` to open the app at http://localhost:3000.

## Test feedback

The unit tests cover wheel limits, time formats and button callbacks. The integration tests cover starting, rejecting zero, confirming reset and switching between Pause and Resume. A useful next test would advance a fake clock through zero and check that **Done** and **Start a new timer** appear together. The tests don't check whether the scroll wheel lines up visually on a phone.
# walkometer
