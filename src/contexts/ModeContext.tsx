import React from "react";

type Device = "auto" | "desktop" | "mobile";
type Size = "compact" | "large";

type ModeState = {
  device: Device;
  size: Size;
  setDevice: (d: Device) => void;
  setSize: (s: Size) => void;
};

const defaultState: ModeState = {
  device: "auto",
  size: "large",
  setDevice: () => {},
  setSize: () => {},
};

export const ModeContext = React.createContext<ModeState>(defaultState);

export function ModeProvider({ children }: { children: React.ReactNode }) {
  // persist to localStorage so preview persists
  const [device, setDevice] = React.useState<Device>(() => {
    return (localStorage.getItem("ui:device") as Device) || "auto";
  });
  const [size, setSize] = React.useState<Size>(() => {
    return (localStorage.getItem("ui:size") as Size) || "large";
  });

  React.useEffect(() => {
    localStorage.setItem("ui:device", device);
  }, [device]);
  React.useEffect(() => {
    localStorage.setItem("ui:size", size);
  }, [size]);

  return (
    <ModeContext.Provider value={{ device, size, setDevice, setSize }}>
      {children}
    </ModeContext.Provider>
  );
}
