import path from "node:path";

// The harness may run with a custom OUT directory. Tests must use the same
// root as the host process instead of assuming the default /tmp path.
export const e2eRoot = process.env.E2E_ROOT ?? "/tmp/gocordis-industrial-browser-e2e";
export const e2eSource = path.join(e2eRoot, "source");

export const userFlowRoot =
  process.env.E2E_USER_FLOW_ROOT ?? "/tmp/gocordis-industrial-user-flow";
