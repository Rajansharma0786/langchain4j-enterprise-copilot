import type { Preview } from "@storybook/react";
import "../src/styles/globals.css";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i
      }
    },
    backgrounds: {
      default: "app",
      values: [
        { name: "app", value: "#f7f8fb" },
        { name: "dark", value: "#0f172a" }
      ]
    }
  }
};

export default preview;
