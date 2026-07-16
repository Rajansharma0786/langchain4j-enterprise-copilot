import type { Meta, StoryObj } from "@storybook/react";
import { ChatMessage } from "@/components/chat/ChatMessage";

const meta = {
  title: "Chat/ChatMessage",
  component: ChatMessage,
  tags: ["autodocs"]
} satisfies Meta<typeof ChatMessage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Assistant: Story = {
  args: { role: "assistant", content: "Employees can carry forward earned leave based on the active HR policy." }
};

export const User: Story = {
  args: { role: "user", content: "What is the leave policy?" }
};
