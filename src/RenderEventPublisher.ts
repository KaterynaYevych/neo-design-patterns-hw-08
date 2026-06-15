import { RenderContext } from "./interfaces/RenderContext";
import { RenderEventSubscriber } from "./interfaces/RenderEventSubscriber";

export class RenderEventPublisher {
  private static subscribers = new Set<RenderEventSubscriber>();

  static subscribe(subscriber: RenderEventSubscriber): void {
    RenderEventPublisher.subscribers.add(subscriber);
  }

  static unsubscribe(subscriber: RenderEventSubscriber): void {
    RenderEventPublisher.subscribers.delete(subscriber);
  }

  static notify(context: RenderContext): void {
    for (const subscriber of RenderEventPublisher.subscribers) {
      subscriber.update(context);
    }
  }
}
