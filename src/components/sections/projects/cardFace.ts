import type { Project } from "@/data/projects";

// Same ratio as the Lanyard's portrait card (1.6 : 2.25).
const W = 1024;
const H = 1440;
const PAD = 90;

function wrap(ctx: CanvasRenderingContext2D, text: string, max: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    const next = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(next).width > max) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  return [...lines, line];
}

/** Paints the back of the hanging card with the project's real information. */
export async function drawCardBack(project: Project): Promise<string> {
  await Promise.all([document.fonts.load("700 64px Montserrat"), document.fonts.load("500 40px Montserrat")]);
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#f7f4ef";
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#7a1a15";
  ctx.fillRect(0, 0, W, 360);

  ctx.textBaseline = "top";
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 76px Montserrat";
  let y = 190;
  for (const line of wrap(ctx, project.name, W - PAD * 2)) {
    ctx.fillText(line, PAD, y);
    y += 90;
  }

  ctx.fillStyle = "#2f3338";
  ctx.font = "500 40px Montserrat";
  y = 450;
  for (const fact of [project.location, project.highlight, project.size]) {
    ctx.fillStyle = "#7a1a15";
    ctx.beginPath();
    ctx.arc(PAD + 12, y + 24, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#2f3338";
    for (const line of wrap(ctx, fact, W - PAD * 2 - 60)) {
      ctx.fillText(line, PAD + 52, y);
      y += 58;
    }
    y += 50;
  }

  ctx.fillStyle = "#7a1a15";
  ctx.font = "700 34px Montserrat";
  ctx.fillText("HAPPY HOMES", PAD, H - 130);
  return canvas.toDataURL("image/png");
}
