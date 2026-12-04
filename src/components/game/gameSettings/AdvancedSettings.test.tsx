// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { useForm } from "react-hook-form";
import { type ICreateGameExtended } from "../../../models/interface/ICreateGame";
import { AdvancedSettings } from "./AdvancedSettings";
import { setupComponentTest } from "../../componentTestUtils";

describe("AdvancedSettings", () => {
  setupComponentTest();

  test("renders its numeric and switch settings", () => {
    const Harness = () => {
      const { register, control } = useForm<ICreateGameExtended>();
      return <AdvancedSettings register={register} control={control} />;
    };
    render(<Harness />);
    expect(screen.getAllByRole("switch")).toHaveLength(3);
  });
});
