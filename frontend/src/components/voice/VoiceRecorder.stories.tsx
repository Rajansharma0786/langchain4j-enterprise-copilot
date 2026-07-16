import type { Meta, StoryObj } from "@storybook/react";
import { VoiceRecorder } from "@/components/voice/VoiceRecorder";

const meta = {
  title: "Voice/VoiceRecorder",
  component: VoiceRecorder,
  tags: ["autodocs"]
} satisfies Meta<typeof VoiceRecorder>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Idle: Story = {
  args: { isRecording: false, onToggle: () => undefined }
};

export const Recording: Story = {
  args: { isRecording: true, onToggle: () => undefined }
};
