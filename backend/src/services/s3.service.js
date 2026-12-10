// Amazon S3 (course videos and slides, bucket AWS_S3_BUCKET, e.g. "ingage-lms" in ap-south-1).
// With AWS_ACCESS_KEY_ID + AWS_SECRET_ACCESS_KEY set, every file is opened through a short-lived signed link, so the
// bucket can be private. Without them the plain S3 address is used (the bucket must then allow public reads).
import { S3Client, GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

const S3_URL = /^https:\/\/([a-z0-9.-]+?)\.s3(?:[.-]([a-z0-9-]+))?\.amazonaws\.com\/(.+)$/i;

// key path as written in a link ("PCB+Design/Videos/1.+Intro.mp4") → the real object key ("PCB Design/Videos/1. Intro.mp4")
export const keyOf = (keyPath) => String(keyPath).split('?')[0].split('/').map((s) => decodeURIComponent(s.replace(/\+/g, '%20'))).join('/');

export function createS3Service(config) {
  const a = config.aws;
  const configured = !!(a.accessKeyId && a.secretAccessKey);
  const client = configured ? new S3Client({ region: a.region, credentials: { accessKeyId: a.accessKeyId, secretAccessKey: a.secretAccessKey } }) : null;

  return {
    configured,
    bucket: a.bucket,
    // { bucket, keyPath } for a link to an object in our bucket, else null
    parse(url) {
      const m = S3_URL.exec(String(url || ''));
      if (!m || m[1].toLowerCase() !== a.bucket.toLowerCase()) return null;
      return { bucket: m[1], keyPath: m[3] };
    },
    // where the browser should fetch the object now
    async openUrl(keyPath) {
      if (!client) return `https://${a.bucket}.s3.${a.region}.amazonaws.com/${keyPath}`;
      return getSignedUrl(client, new GetObjectCommand({ Bucket: a.bucket, Key: keyOf(keyPath) }), { expiresIn: a.signedUrlSeconds });
    },
  };
}
