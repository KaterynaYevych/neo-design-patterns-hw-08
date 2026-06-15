import { RenderContext } from "../interfaces/RenderContext";
import { RenderEventSubscriber } from "../interfaces/RenderEventSubscriber";

export class SummaryCollector implements RenderEventSubscriber {
  private sections = 0;
  private paragraphs = 0;
  private lists = 0;

  update(context: RenderContext): void {
    if (context.type === "Section") {
      this.sections += 1;
      return;
    }

    if (context.type === "Paragraph") {
      this.paragraphs += 1;
      return;
    }

    this.lists += 1;
  }

  printSummary(): void {
    console.log(
      `[Summary] Rendered ${this.sections} sections, ${this.paragraphs} paragraphs, ${this.lists} lists`
    );
  }
}
