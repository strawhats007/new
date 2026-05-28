export type UploadBucket = "avatars" | "order-attachments"

export const BUCKET_CONFIG: Record<UploadBucket, { maxSize: number; mimeTypes: string[] }> = {
  avatars: {
    maxSize: 2 * 1024 * 1024,
    mimeTypes: ["image/jpeg", "image/png", "image/webp"],
  },
  "order-attachments": {
    maxSize: 5 * 1024 * 1024,
    mimeTypes: ["image/jpeg", "image/png", "image/webp", "application/pdf"],
  },
}

const BLOCKED_EXTENSIONS = [
  ".exe", ".bat", ".cmd", ".com", ".msi",
  ".sh", ".bash", ".zsh",
  ".php", ".phtml", ".php3", ".php4", ".php5", ".phps",
  ".py", ".pyc", ".pyo",
  ".pl", ".pm",
  ".rb",
  ".js", ".mjs", ".cjs", ".ts", ".tsx", ".jsx",
  ".html", ".htm", ".xhtml",
  ".svg",
  ".jar", ".war",
  ".dll", ".so", ".dylib",
  ".vbs", ".ps1",
]

const BLOCKED_MAGIC_BYTES: [number[], string][] = [
  [[0x4D, 0x5A], "Windows executable"],
  [[0x7F, 0x45, 0x4C, 0x46], "ELF binary"],
  [[0x23, 0x21], "Script (shebang)"],
  [[0x3C, 0x3F, 0x70, 0x68, 0x70], "PHP script"],
  [[0x3C, 0x53, 0x43, 0x52, 0x49, 0x50, 0x54], "VBScript"],
]

const ALLOWED_MAGIC_BYTES: Record<string, [number[], string]> = {
  "image/jpeg": [[0xFF, 0xD8, 0xFF], "JPEG"],
  "image/png": [[0x89, 0x50, 0x4E, 0x47], "PNG"],
  "image/webp": [[0x52, 0x49, 0x46, 0x46], "WebP"],
  "application/pdf": [[0x25, 0x50, 0x44, 0x46], "PDF"],
}

export interface ValidationResult {
  valid: boolean
  error?: string
}

export function validateClientSide(
  file: File,
  bucket: UploadBucket,
): ValidationResult {
  const config = BUCKET_CONFIG[bucket]

  if (file.size > config.maxSize) {
    const maxMB = config.maxSize / (1024 * 1024)
    return { valid: false, error: `File exceeds ${maxMB}MB limit` }
  }

  if (!config.mimeTypes.includes(file.type)) {
    return { valid: false, error: `File type ${file.type} is not allowed for ${bucket}` }
  }

  const ext = "." + file.name.split(".").pop()?.toLowerCase()
  if (BLOCKED_EXTENSIONS.includes(ext)) {
    return { valid: false, error: `File extension ${ext} is blocked` }
  }

  if (file.name.includes("..") || file.name.includes("/") || file.name.includes("\\")) {
    return { valid: false, error: "Invalid filename" }
  }

  return { valid: true }
}

export function sanitizeFilename(userId: string, originalName: string): string {
  const ext = originalName.split(".").pop()?.toLowerCase() ?? "bin"
  const timestamp = Date.now()
  const random = Math.random().toString(36).substring(2, 6)
  return `${userId}_${timestamp}_${random}.${ext}`
}

export function sanitizeStoragePath(userId: string, filename: string): string {
  const sanitized = sanitizeFilename(userId, filename)
  return `${userId}/${sanitized}`
}

export function validateServerSide(
  buffer: Uint8Array,
  mimeType: string,
  size: number,
  bucket: UploadBucket,
  originalName: string,
): ValidationResult {
  const config = BUCKET_CONFIG[bucket]

  if (size > config.maxSize) {
    const maxMB = config.maxSize / (1024 * 1024)
    return { valid: false, error: `File exceeds ${maxMB}MB limit` }
  }

  if (!config.mimeTypes.includes(mimeType)) {
    return { valid: false, error: `MIME type ${mimeType} not allowed` }
  }

  const ext = "." + originalName.split(".").pop()?.toLowerCase()
  if (BLOCKED_EXTENSIONS.includes(ext)) {
    return { valid: false, error: `File extension ${ext} is blocked` }
  }

  if (originalName.includes("..") || originalName.includes("/") || originalName.includes("\\")) {
    return { valid: false, error: "Path traversal detected in filename" }
  }

  for (const [magic, desc] of BLOCKED_MAGIC_BYTES) {
    if (buffer.length >= magic.length && magic.every((b, i) => buffer[i] === b)) {
      return { valid: false, error: `Blocked file type: ${desc}` }
    }
  }

  const allowed = ALLOWED_MAGIC_BYTES[mimeType]
  if (allowed) {
    const [magic] = allowed
    const match = magic.every((b, i) => buffer[i] === b)
    if (!match) {
      return { valid: false, error: `MIME type ${mimeType} does not match file content (magic bytes mismatch)` }
    }
  }

  return { valid: true }
}
