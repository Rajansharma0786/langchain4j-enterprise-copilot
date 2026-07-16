import type { Meta, StoryObj } from "@storybook/react";
import { AccessBadge, RoleBadge } from "@/components/ui/Badge";

const meta = {
  title: "UI/RoleBadge",
  component: RoleBadge,
  tags: ["autodocs"]
} satisfies Meta<typeof RoleBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Employee: Story = {
  args: { role: "EMPLOYEE" }
};

export const Privileged = {
  render: () => (
    <div className="flex gap-2">
      <RoleBadge role="FINANCE" />
      <AccessBadge role="FINANCE" />
    </div>
  )
};
