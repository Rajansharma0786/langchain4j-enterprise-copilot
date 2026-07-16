import type { Meta, StoryObj } from "@storybook/react";
import { ChatInput } from "@/components/chat/ChatInput";

const meta = {
  title: "Chat/ChatInput",
  component: ChatInput,
  tags: ["autodocs"]
} satisfies Meta<typeof ChatInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { onSend: () => undefined }
};
