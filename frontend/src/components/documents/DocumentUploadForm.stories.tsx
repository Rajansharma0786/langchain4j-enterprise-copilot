import type { Meta, StoryObj } from "@storybook/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { DocumentUploadForm } from "@/components/documents/DocumentUploadForm";
import { ToasterProvider } from "@/components/ui/Toast";

const queryClient = new QueryClient();

const meta = {
  title: "Documents/DocumentUploadForm",
  component: DocumentUploadForm,
  decorators: [
    (Story) => (
      <QueryClientProvider client={queryClient}>
        <ToasterProvider>
          <Story />
        </ToasterProvider>
      </QueryClientProvider>
    )
  ],
  tags: ["autodocs"]
} satisfies Meta<typeof DocumentUploadForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
