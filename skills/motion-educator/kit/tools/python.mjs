// Use the same Python environment for the optional narrator, diagnostics and mixing.
export const python = process.env.PYTHON || (process.platform === "win32" ? "python" : "python3");
