import React from "react";
import { Meta, StoryObj } from "@storybook/react";
import BlogCard from "../components/UI/blog/BlogCard/BlogCard";
import { Blog } from "../types/Blog";
import { within } from "@storybook/testing-library";

// meta object
const meta: Meta<typeof BlogCard> = {
  title: "Components/BlogCard",
  component: BlogCard,
  argTypes: {
    variant: { control: "select", options: ["default", "compact", "highlight"] },
  },
};

export default meta;

// sample data
const sample: Blog = {
    id: 1,
    title: "10 Tips for Healthy Living",
    excerpt: "Learn how to stay fit and healthy with these 10 easy tips.",
    image: "/assets/blog1.jpg",
};

// StoryObj type
type Story = StoryObj<typeof BlogCard>;

// stories
export const Default: Story = {
  args: { blog: sample, variant: "default" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await canvas.findByText(/How to Boost Your Energy/i);
  },
};

export const Compact: Story = {
  args: { blog: sample, variant: "compact" },
};

export const Highlight: Story = {
  args: { blog: sample, variant: "highlight" },
};
