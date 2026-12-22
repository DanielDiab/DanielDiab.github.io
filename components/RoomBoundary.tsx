"use client";

import { Component, type ReactNode } from "react";
import { reloadOnce } from "@/lib/reload";

// Keeps a failure of the 3D room (missing chunk, no WebGL) inside the room: the page reloads once if
// its files are out of date, and otherwise the room goes away and the project list stays.
export default class RoomBoundary extends Component<{ onFail: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error: Error) { if (!reloadOnce(error)) this.props.onFail(); }
  render() { return this.state.failed ? null : this.props.children; }
}
