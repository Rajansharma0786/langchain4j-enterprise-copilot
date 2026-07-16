import type { Meta, StoryObj } from "@storybook/react";
import { SendHorizontal } from "lucide-react";
import { Button } from "@/components/ui/Button";

const meta = {
  title: "UI/Button",
  component: Button,
  tags: ["autodocs"]
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { children: "Ask Altruist" }
};

export const WithIcon: Story = {
  args: { children: <><SendHorizontal className="h-4 w-4" /> Send</> }
};

export const Loading: Story = {
  args: { children: "Uploading", isLoading: true }
};
