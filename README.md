# File Type Validation

A robust, user-friendly React component designed to handle client-side file selection and MIME-type validation. This component ensures that users only upload specific image formats while providing immediate visual feedback.

## Live Demo

**Check out the live version of this project here:** [avicious.github.io/file-type-validation/](https://avicious.github.io/file-type-validation/)

## Features

- **Filtered Selection**: Uses the HTML `accept` attribute to filter the user's file explorer by default.
- **MIME Type Validation**: Secondary validation logic to ensure file integrity beyond just the file extension.
- **Single Source of Truth**: Centralized state management to prevent conflicting "Success" and "Error" messages.
- **Automatic Reset**: Clears previous states immediately when a new file is chosen, preventing UI lag.

## Component Logic Flow

The component follows a strict validation pipeline to ensure data integrity before any "upload" occurs.

1.  **Selection**: User picks a file via the `<input>` field.
2.  **Clearance**: Previous `error` and `isSuccess` states are wiped to provide a clean slate.
3.  **Validation**: The component checks the `file.type` against the `ALLOWED_TYPES` array.
4.  **State Update**:
    - **Invalid**: `error` message is set; `file` state remains `null`.
    - **Valid**: `file` state is stored; `error` is cleared.
5.  **Submission**: Form submission is only permitted if a valid `file` exists and no `error` is present.

## Installation & Usage

1.  **Copy the component** into your `src/components` folder.
2.  **Ensure you have CSS** for the following classes used in the component:
    - `.container` & `.card`: For layout and centering.
    - `.error-text`: Style with `color: red;`.
    - `.success-text`: Style with `color: green;`.

### Basic Implementation:

```javascript
import FileValidationApp from "./FileValidationApp";

function App() {
  return (
    <div className="App">
      <FileValidationApp />
    </div>
  );
}
```
