// src/stories/ProductCard.stories.tsx
import React from "react";
import { Meta, StoryObj } from "@storybook/react";
import ProductCard from "../components/UI/product/ProductCard/ProductCard";
import { Product } from "../types/Product";
import { within } from "@storybook/testing-library";

const meta: Meta<typeof ProductCard> = {
  title: "Components/ProductCard",
  component: ProductCard,
  argTypes: {
    variant: { control: "select", options: ["default", "compact", "highlight", "list"] },
  },
};

export default meta;

const sample: Product = {
  id: 1,
  name: "NutraBoost",
  summary: "Energy & Performance",
  description: "High-quality nutraceutical ingredient for energy and recovery.",
  image: "/assets/prod1.jpg",
  price: 1290,
};

type Story = StoryObj<typeof ProductCard>;

export const Default: Story = {
  args: { product: sample, variant: "default" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // ตรวจว่าชื่อสินค้าขึ้นจริงบน canvas
    await canvas.findByRole("heading", { name: /NutraBoost/i });
  },
};

export const Compact: Story = {
  args: { product: sample, variant: "compact" },
};

export const Highlight: Story = {
  args: { product: sample, variant: "highlight" },
};

export const List: Story = {
  args: { product: sample, variant: "list" },
};
