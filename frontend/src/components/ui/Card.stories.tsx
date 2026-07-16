import type { Meta, StoryObj } from "@storybook/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";

const meta = {
  title: "UI/Card",
  component: Card,
  tags: ["autodocs"]
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Card className="max-w-md">
      <CardHeader>
        <CardTitle>Assistant Status</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">Altruist AI is ready to answer enterprise questions.</p>
      </CardContent>
    </Card>
  )
};
