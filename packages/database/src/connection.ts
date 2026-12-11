import mongoose from 'mongoose';

declare global {
  // eslint-disable-next-line no-var
  var mongooseCache: {
    conn: typeof mongoose | null;
    promise: Promise<typeof mongoose> | null;
  } | undefined;
}

let cached = global.mongooseCache;

if (!cached) {
  cached = global.mongooseCache = { conn: null, promise: null };
}

export async function connectToDatabase(customUri?: string): Promise<typeof mongoose> {
  const uri = customUri || process.env.MONGODB_URI;

  if (!uri) {
    throw new Error(
      'Database Error: MONGODB_URI is not defined in environment variables.'
    );
  }

  if (cached && cached.conn) {
    if (cached.conn.connection.readyState === 1) {
      return cached.conn;
    }
    // Stale or disconnected socket: reset cache to reconnect smoothly
    cached.conn = null;
    cached.promise = null;
  }

  if (!cached) {
    cached = global.mongooseCache = { conn: null, promise: null };
  }

  if (!cached.promise) {
    const opts: mongoose.ConnectOptions = {
      bufferCommands: false,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      dbName: process.env.MONGODB_DB_NAME || 'digitek_solutions',
    };

    cached.promise = mongoose.connect(uri, opts).then((m) => {
      return m;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}
