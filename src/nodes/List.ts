import { DocNode } from "../interfaces/DocNode";
import { DocRenderer } from "../interfaces/DocRenderer";
import { RenderEventPublisher } from "../RenderEventPublisher";

export class List implements DocNode {
  constructor(private items: string[], private renderer: DocRenderer) {}

  render(): string {
    const startTime = Date.now();
    const result = this.renderer.renderList(this.items);

    RenderEventPublisher.notify({
      type: "List",
      content: this.items.join(", "),
      items: this.items,
      renderTime: Date.now() - startTime,
    });

    return result;
  }
}
