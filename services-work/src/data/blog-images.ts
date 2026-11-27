import type { BlogImage } from './blog-posts';

/**
 * Blog card images: every card box is 3:2 and every image is cropped to 3:2 (never stretched) with object-cover.
 * - Self-hosted images were produced by `npm run images:blog` (3:2, WebP, 1200x800 at most, never upscaled), so
 *   `width`/`height` are their real pixel size.
 * - Danika project photos still load from danikaplumbing.com (see images.json); next/image serves them as WebP/AVIF and the
 *   box crops them to 3:2 around `position`.
 * `alt` describes what the picture actually shows, not the article it sits on.
 */
export type BlogImageSpec = { src?: string; width?: number; height?: number; position: string; alt: string; illustrative: boolean };

const local = (key: string, width: number, height: number, alt: string, position = '50% 50%'): BlogImageSpec =>
  ({ src: `/images/blog/${key}.webp`, width, height, position, alt: `Illustrative image: ${alt}`, illustrative: true });

export const blogImageSpecs: Partial<Record<BlogImage, BlogImageSpec>> = {
  cameraInspection: local('cameraInspection', 1200, 800, 'a plumber inspecting a bathtub drain with a handheld camera monitor'),
  drainJetting: local('drainJetting', 1200, 800, 'a plumber feeding a jetting hose into a basement floor drain, with a hose reel behind him'),
  drainSnake: local('drainSnake', 1200, 800, 'a plumber running a drain-machine cable into the pipe under a bathroom sink'),
  faucetRepair: local('faucetRepair', 1200, 800, 'a plumber kneeling at an open kitchen sink cabinet repairing the water connections, tools laid out on a towel'),
  pipeRepair: local('pipeRepair', 1200, 800, 'a plumber tightening the P-trap under a sink with a screwdriver'),
  toiletRepair: local('toiletRepair', 1200, 800, 'a plumber adjusting the fill valve inside an open toilet tank with pliers'),
  underSinkRepair: local('underSinkRepair', 1200, 800, 'a plumber working on the drain pipes and garbage disposal under a kitchen sink'),
  waterHeaterTech: local('waterHeaterTech', 1200, 800, 'a plumber in a headlamp crouching beside a tank water heater and working at its drain valve'),
  // Portrait source, only 736px wide: exported at its native 736x491, not upscaled.
  plumberUnderSink: local('plumberUnderSink', 736, 491, 'a plumber crouched beside a wall-hung bathroom sink repairing the drain trap, with a toolbox open on the floor'),
  // Real Danika photos (remote): position is the crop anchor inside the 3:2 box. Alt text is in images.json.
  project1: { position: '50% 50%', alt: '', illustrative: false },
  project2: { position: '50% 50%', alt: '', illustrative: false },
  project3: { position: '50% 50%', alt: '', illustrative: false },
  project4: { position: '50% 50%', alt: '', illustrative: false },
  waterHeater: { position: '50% 50%', alt: '', illustrative: false },
  drain: { position: '50% 50%', alt: '', illustrative: false },
  waterLines: { position: '50% 50%', alt: '', illustrative: false },
};
