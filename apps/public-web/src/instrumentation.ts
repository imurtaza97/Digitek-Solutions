export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    try {
      const { ensureFirstAdmin } = await import('@digitek/database');
      const result = await ensureFirstAdmin();
      if (!result.skipped) {
        console.log(
          `[First Run] First admin seeded successfully from .env: ${result.fullName || result.username} (@${result.username}, ${result.email})`
        );
      }
    } catch (error) {
      // In offline sandboxes or dev without network, defer quietly
      console.warn(
        '[First Run] Initial admin check deferred:',
        error instanceof Error ? error.message : error
      );
    }
  }
}

