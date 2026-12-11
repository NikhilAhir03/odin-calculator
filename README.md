# Calculator

An on-screen calculator built with HTML, CSS and JavaScript as the final project of [The Odin Project](https://www.theodinproject.com/lessons/foundations-calculator) Foundations course.

## Features

- Add, subtract, multiply and divide
- Evaluates one pair of numbers at a time, so `12 + 7 - 1 =` shows `19` after the `-` and `18` at the end
- Pressing two operators in a row just switches the operator instead of calculating
- Pressing a digit after a result starts a new calculation
- Long decimals are rounded so they fit on the display
- Pressing `=` before entering a full operation does nothing
- **AC** clears everything
- A snarky message if you try to divide by 0 (and the calculator keeps working)

### Extra credit

- Decimal point button, with only one decimal allowed per number
- Backspace button to undo the last digit
- Keyboard support:

| Key | Action |
| --- | --- |
| `0`-`9` | Digits |
| `.` | Decimal point |
| `+` `-` `*` `/` | Operators |
| `Enter` or `=` | Calculate |
| `Backspace` | Delete the last digit |
| `Esc`, `Delete` or `C` | Clear |

## How it works

- `add`, `subtract`, `multiply` and `divide` do the math.
- `operate(operator, a, b)` calls the right one. It does not use `eval()`.
- `firstNumber`, `operator` and `secondNumber` store the current operation.

## Skills demonstrated

- Functions and the `switch` statement
- Keeping track of state with variables
- DOM manipulation and event listeners (`click`, `keydown`)
- Data attributes (`data-digit`, `data-operator`)
- Flexbox layout
- Handling edge cases and invalid input
