import React from "react";
import { Meta, StoryObj } from "@storybook/react";
import ServiceCard from "../components/UI/serviceUI/ServiceCard/ServiceCard";
import { Service } from "../types/Service";
import { within } from "@storybook/testing-library";

// meta object
const meta: Meta<typeof ServiceCard> = {
  title: "Components/ServiceCard",
  component: ServiceCard,
  argTypes: {
    variant: { control: "select", options: ["default", "compact", "highlight"] },
  },
};

export default meta;

// sample data
const sample: Service = {
    id: 1,
    title: "Web Development",
    detail: "Professional web development services for your business.",
    excerpt: "test excerpt",
    icon: "/assets/service-web.png",
};

// StoryObj type
type Story = StoryObj<typeof ServiceCard>;

// stories
export const Default: Story = {
  args: { service: sample, variant: "default" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await canvas.findByText(/Web Development/i);
  },
};

export const Compact: Story = {
  args: { service: sample, variant: "compact" },
};

export const Highlight: Story = {
  args: { service: sample, variant: "highlight" },
};
