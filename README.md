# Домашнє завдання до Теми Поведінковий патерн Спостерігач

## Опис

Проєкт розширює генератор документів з попередньої домашньої роботи і додає реактивний шар рендерингу через патерн Observer.

`RenderEventPublisher` зберігає підписників і надсилає їм події після рендерингу кожного елемента документа. Подія описується через `RenderContext`, а кожен підписник реалізує `RenderEventSubscriber`.

## Структура проєкту

```text
src/
  main.ts
  RenderEventPublisher.ts
  interfaces/
    DocNode.ts
    DocRenderer.ts
    RenderContext.ts
    RenderEventSubscriber.ts
  subscribers/
    RenderLoggerSubscriber.ts
    SummaryCollector.ts
    PerformanceSubscriber.ts
  nodes/
    List.ts
    Paragraph.ts
    Section.ts
  factories/
    RendererFactory.ts
  renderers/
    BaseRenderer.ts
    HTMLRenderer.ts
    MarkdownRenderer.ts
    PlainTextRenderer.ts
```

## Запуск

```bash
npm install
npx ts-node src/main.ts markdown output.md
npx ts-node src/main.ts html output.html
npx ts-node src/main.ts plain
```

## Приклад виводу

```text
[Log] Rendered Paragraph (44 chars)
[Log] Rendered Paragraph (53 chars)
[Log] Rendered List (3 items)
[Log] Rendered Section ("Composite", level 2)
[Log] Rendered Paragraph (34 chars)
[Log] Rendered List (2 items)
[Log] Rendered Section ("Bridge", level 2)
[Log] Rendered Section ("Основні патерни", level 2)
[Log] Rendered Section ("Структурні патерни", level 1)
[Summary] Rendered 4 sections, 3 paragraphs, 2 lists
[Performance] Total render time: 5ms
```

## Додавання нового підписника

Щоб додати нового підписника, потрібно створити клас, який реалізує `RenderEventSubscriber`, і підписати його через `RenderEventPublisher.subscribe()`.

```ts
import { RenderContext } from "./interfaces/RenderContext";
import { RenderEventSubscriber } from "./interfaces/RenderEventSubscriber";

class CustomSubscriber implements RenderEventSubscriber {
  update(context: RenderContext): void {
    console.log(context.type);
  }
}
```
