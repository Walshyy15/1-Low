export async function safeInvoke<T>(command: string, args?: Record<string, unknown>, fallback?: T): Promise<T> {
  try {
    const mod = await import('@tauri-apps/api/core');
    return await mod.invoke<T>(command, args);
  } catch (error) {
    if (fallback !== undefined) return fallback;
    throw error;
  }
}
